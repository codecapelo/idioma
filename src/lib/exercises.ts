import { listSources, type Source } from "../courses/index.ts";
import type {
  Course,
  Lesson,
  Line,
  Question,
  Scene,
  Sentence,
  Topic,
  Word,
} from "../courses/types.ts";
import { compareSpoken } from "./spoken.ts";
import { compare, normalize, splitAtWord, stripAccents, toTiles, type Verdict } from "./text.ts";

/**
 * build: do português para as peças. listen: ouvir e montar. type: escrever, com as peças de
 * reserva. dictation: ouvir e escrever. read: ler e ouvir no idioma estudado e montar em português.
 */
type Pieces = Written | "read";
type Written = "build" | "listen" | "type" | "dictation";

export type Exercise = { id: string } & (
  | {
      kind: "choice";
      itemId: string;
      /** Idioma da palavra mostrada; as opções ficam no outro. */
      from: "pt" | "target";
      word: Word;
      options: string[];
      answer: string;
      /** Uma frase em que a palavra aparece, para ela não vir solta. */
      context?: Word;
    }
  | { kind: "match"; pairs: { itemId: string; word: Word }[]; left: number[]; right: number[] }
  | {
      kind: "gap";
      itemId: string;
      sentence: Sentence;
      before: string;
      after: string;
      capitalized: boolean;
      options: string[];
    }
  | { [K in Pieces]: { kind: K; itemId: string; sentence: Sentence; tiles: string[] } }[Pieces]
  /** Ler e ouvir a cena, uma fala de cada vez. Não tem resposta. */
  | { kind: "scene"; scene: Scene }
  /** Completar uma fala da cena. */
  | {
      kind: "reply";
      scene: Scene;
      line: Line;
      /** A fala anterior dá o contexto; na primeira fala, quem dá é a seguinte. */
      previous?: Line;
      next?: Line;
      before: string;
      after: string;
      capitalized: boolean;
      options: string[];
      answer: string;
    }
  /** Uma pergunta sobre a cena. */
  | { kind: "question"; scene: Scene; question: Question; options: string[]; answer: string }
  /** Repetir em voz alta. `hidden` esconde o texto até a pessoa pedir. */
  | { kind: "speak"; itemId: string; sentence: Sentence; hidden: boolean }
);

type Rng = () => number;

export function shuffle<T>(items: readonly T[], rng: Rng = Math.random): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

const wordId = (lesson: Source, i: number) => `${lesson.id}:w${i}`;
const sentenceId = (lesson: Source, i: number) => `${lesson.id}:s${i}`;

const hasWord = (text: string, word: string) =>
  ` ${normalize(text)} `.includes(` ${normalize(word)} `);

/** A frase da lição em que a palavra aparece; o artigo não precisa vir junto. */
function contextOf(source: Source, word: Word): Word | undefined {
  const bare = word.target.replace(/^(el|la|los|las) /, "");
  return [...source.sentences, ...(source.scene?.lines ?? [])].find((s) => hasWord(s.target, bare));
}

function choice(lesson: Source, i: number, from: "pt" | "target", rng: Rng): Exercise {
  const word = lesson.words[i];
  const side = from === "pt" ? "target" : "pt";
  const wrong = shuffle(
    lesson.words.filter((other) => other !== word),
    rng,
  ).slice(0, 3);
  return {
    id: `${wordId(lesson, i)}:${from}`,
    kind: "choice",
    itemId: wordId(lesson, i),
    from,
    word,
    options: shuffle([word, ...wrong], rng).map((w) => w[side]),
    answer: word[side],
    context: contextOf(lesson, word),
  };
}

function reply(lesson: Lesson, scene: Scene, line: Line, rng: Rng): Exercise {
  const parts = line.gap && splitAtWord(line.target, line.gap);
  if (!line.gap || !parts) throw new Error(`Lacuna "${line.gap}" não está em "${line.target}"`);
  const index = scene.lines.indexOf(line);
  return {
    id: `${lesson.id}:reply${index}`,
    kind: "reply",
    scene,
    line,
    previous: scene.lines[index - 1],
    next: index === 0 ? scene.lines[1] : undefined,
    before: parts.before,
    after: parts.after,
    capitalized: parts.word[0] !== parts.word[0].toLowerCase(),
    options: shuffle([line.gap, ...(line.gapWrong ?? [])], rng),
    answer: line.gap,
  };
}

function ask(lesson: Lesson, scene: Scene, index: number, rng: Rng): Exercise {
  const question = scene.questions[index];
  return {
    id: `${lesson.id}:question${index}`,
    kind: "question",
    scene,
    question,
    options: shuffle([question.right, ...question.wrong], rng),
    answer: question.right,
  };
}

function match(lesson: Lesson, count: number, rng: Rng): Exercise {
  const order = lesson.words.slice(0, count).map((_, i) => i);
  return {
    id: `${lesson.id}:match`,
    kind: "match",
    pairs: order.map((i) => ({ itemId: wordId(lesson, i), word: lesson.words[i] })),
    left: shuffle(order, rng),
    right: shuffle(order, rng),
  };
}

function gap(lesson: Source, i: number, rng: Rng): Exercise {
  const sentence = lesson.sentences[i];
  const parts = splitAtWord(sentence.target, sentence.gap);
  if (!parts) throw new Error(`Lacuna "${sentence.gap}" não está em "${sentence.target}"`);
  return {
    id: `${sentenceId(lesson, i)}:gap`,
    kind: "gap",
    itemId: sentenceId(lesson, i),
    sentence,
    before: parts.before,
    after: parts.after,
    capitalized: parts.word[0] !== parts.word[0].toLowerCase(),
    options: shuffle([sentence.gap, ...sentence.gapWrong], rng),
  };
}

function bank(source: Source, i: number, kind: Written, rng: Rng): Exercise {
  const sentence = source.sentences[i];
  return {
    id: `${sentenceId(source, i)}:${kind}`,
    kind,
    itemId: sentenceId(source, i),
    sentence,
    tiles: shuffle([...toTiles(sentence.target), ...sentence.decoys], rng),
  };
}

const plain = (word: string) => stripAccents(normalize(word));

/** As peças erradas em português vêm das outras frases da mesma lição. */
function read(source: Source, i: number, rng: Rng): Exercise {
  const sentence = source.sentences[i];
  const right = toTiles(sentence.pt);
  const used = new Set(right.map(plain));
  const wrong: string[] = [];
  for (const word of shuffle(
    source.sentences.filter((other) => other !== sentence).flatMap((other) => toTiles(other.pt)),
    rng,
  )) {
    if (wrong.length === 3) break;
    if (used.has(plain(word))) continue;
    used.add(plain(word));
    wrong.push(word.toLowerCase());
  }
  return {
    id: `${sentenceId(source, i)}:read`,
    kind: "read",
    itemId: sentenceId(source, i),
    sentence,
    tiles: shuffle([...right, ...wrong], rng),
  };
}

function speakAloud(source: Source, i: number, hidden: boolean): Exercise {
  return {
    id: `${sentenceId(source, i)}:speak`,
    kind: "speak",
    itemId: sentenceId(source, i),
    sentence: source.sentences[i],
    hidden,
  };
}

type Options = { speech?: boolean; rng?: Rng };

const length = (sentence: Sentence) => sentence.target.split(" ").length;

/** Para falar valem as frases mais curtas da lição: ali o que se treina é a pronúncia. */
const easyToSay = (source: Source, count = 2) =>
  source.sentences
    .map((sentence, i) => ({ i, size: length(sentence) }))
    .sort((a, b) => a.size - b.size || a.i - b.i)
    .slice(0, count)
    .map(({ i }) => i);

/**
 * A cena abre a lição, e as perguntas e falas dela se intercalam com as frases, que voltam num
 * formato cada vez mais difícil. Nos níveis A ainda há palavras avulsas e peças; depois, a pessoa
 * trabalha direto com o texto e escreve mais.
 */
export function buildLesson(
  lesson: Lesson,
  { speech = false, rng = Math.random }: Options = {},
): Exercise[] {
  const { scene } = lesson;
  const easy = scene?.asked !== "target";
  const replies = scene
    ? scene.lines.filter((line) => line.gap).map((line) => reply(lesson, scene, line, rng))
    : [];
  const [say, sayLater] = easyToSay(lesson);
  const aloud = (i: number, hidden: boolean) => (speech ? [speakAloud(lesson, i, hidden)] : []);
  const opening: Exercise[] = scene
    ? [{ id: `${lesson.id}:scene`, kind: "scene", scene }, ask(lesson, scene, 0, rng)]
    : [];
  const closing = scene ? [ask(lesson, scene, 1, rng)] : [];

  if (easy) {
    return [
      ...opening,
      choice(lesson, 0, "pt", rng),
      choice(lesson, 1, "target", rng),
      ...replies.slice(0, 1),
      match(lesson, 5, rng),
      read(lesson, 0, rng),
      bank(lesson, 0, "build", rng),
      gap(lesson, 1, rng),
      ...(speech ? aloud(say, true) : [bank(lesson, 0, "listen", rng)]),
      choice(lesson, 5, "pt", rng),
      ...replies.slice(1),
      bank(lesson, 2, "build", rng),
      gap(lesson, 3, rng),
      bank(lesson, 3, "listen", rng),
      ...aloud(sayLater, false),
      bank(lesson, 1, "type", rng),
      ...closing,
    ];
  }
  return [
    ...opening,
    ...replies.slice(0, 1),
    match(lesson, 6, rng),
    gap(lesson, 0, rng),
    bank(lesson, 1, "build", rng),
    ...(speech ? aloud(say, true) : [bank(lesson, 0, "listen", rng)]),
    ...replies.slice(1),
    gap(lesson, 2, rng),
    read(lesson, 3, rng),
    bank(lesson, 0, "type", rng),
    bank(lesson, 2, "dictation", rng),
    ...aloud(sayLater, false),
    ...closing,
    bank(lesson, 3, "type", rng),
  ];
}

const topicSource = ({ id, sentences }: Topic): Source => ({ id, words: [], sentences });

/** Treino de um assunto: reconhecer a forma, montar e escrever. Em escrita, há ditado. */
export function buildTopic(topic: Topic, rng: Rng = Math.random): Exercise[] {
  const source = topicSource(topic);
  const writing = topic.kind === "writing";
  return [
    gap(source, 0, rng),
    gap(source, 1, rng),
    gap(source, 2, rng),
    bank(source, 0, writing ? "dictation" : "build", rng),
    gap(source, 3, rng),
    bank(source, 1, "build", rng),
    gap(source, 4, rng),
    bank(source, 2, writing ? "dictation" : "type", rng),
    gap(source, 5, rng),
    bank(source, 3, "type", rng),
    bank(source, 4, writing ? "dictation" : "build", rng),
    bank(source, 5, "type", rng),
  ];
}

export type Skill = "speak" | "listen" | "write";

/**
 * Sessão de um tipo só, com frases do que a pessoa já fez. Quem ainda não fez nada treina com a
 * primeira lição do curso.
 */
export function buildSkill(
  course: Course,
  skill: Skill,
  done: string[],
  count = 8,
  rng: Rng = Math.random,
): Exercise[] {
  const sources = listSources(course);
  const known = sources.filter((source) => done.includes(source.id));
  const pool = (known.length > 0 ? known : sources.slice(0, 1)).flatMap((source) =>
    (skill === "speak"
      ? easyToSay(source, known.length > 3 ? 2 : 4)
      : source.sentences.map((_, i) => i)
    ).map((i) => ({
      source,
      i,
    })),
  );
  return shuffle(pool, rng)
    .slice(0, count)
    .map(({ source, i }, n) => {
      if (skill === "speak") return speakAloud(source, i, n % 2 === 1);
      if (skill === "write") return bank(source, i, "type", rng);
      return n % 2 === 0 ? bank(source, i, "listen", rng) : bank(source, i, "dictation", rng);
    });
}

/** Monta uma prática a partir dos itens pedidos pela repetição espaçada. */
export function buildPractice(
  course: Course,
  itemIds: string[],
  rng: Rng = Math.random,
): Exercise[] {
  const sources = new Map(listSources(course).map((source) => [source.id, source]));
  return itemIds.flatMap((itemId) => {
    const [sourceId, ref = ""] = itemId.split(":");
    const source = sources.get(sourceId);
    const index = Number(ref.slice(1));
    if (!source) return [];
    if (ref[0] === "w" && source.words[index]) {
      return [choice(source, index, rng() < 0.5 ? "pt" : "target", rng)];
    }
    if (ref[0] === "s" && source.sentences[index]) {
      const roll = rng();
      if (roll < 0.3) return [gap(source, index, rng)];
      if (roll < 0.5) return [read(source, index, rng)];
      if (roll < 0.75) return [bank(source, index, "build", rng)];
      return [bank(source, index, "type", rng)];
    }
    return [];
  });
}

/** Resposta certa por extenso, para mostrar depois da correção. */
export function solutionOf(exercise: Exercise): string {
  if ("answer" in exercise) return exercise.answer;
  if (exercise.kind === "match" || exercise.kind === "scene") return "";
  if (exercise.kind === "read") return exercise.sentence.pt;
  return exercise.sentence.target;
}

export function grade(exercise: Exercise, response: string): Verdict {
  switch (exercise.kind) {
    case "choice":
      return response === exercise.answer ? "right" : "wrong";
    case "match":
    case "scene":
      return "right";
    case "reply":
    case "question":
      return response === exercise.answer ? "right" : "wrong";
    case "gap":
      return response === exercise.sentence.gap ? "right" : "wrong";
    case "listen":
    case "dictation":
      return compare(response, [exercise.sentence.target]);
    case "read": {
      // Aqui o que se treina é entender. Em português a ordem varia ("hoje faz frio", "faz frio
      // hoje"), então valem as palavras certas em qualquer ordem.
      const bag = (text: string) => normalize(text).split(" ").sort().join(" ");
      return bag(response) === bag(exercise.sentence.pt) ? "right" : "wrong";
    }
    case "speak":
      return compareSpoken(exercise.sentence.target, response).passed ? "right" : "wrong";
    case "build":
    case "type":
      return compare(response, [exercise.sentence.target, ...(exercise.sentence.alt ?? [])]);
  }
}
