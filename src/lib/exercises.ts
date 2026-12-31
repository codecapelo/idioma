import { listSources, type Source } from "../courses/index.ts";
import type { Course, Lesson, Sentence, Topic, Word } from "../courses/types.ts";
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

/** Do reconhecimento à produção: cada frase volta num formato mais difícil. */
export function buildLesson(
  lesson: Lesson,
  { speech = false, rng = Math.random }: Options = {},
): Exercise[] {
  return [
    choice(lesson, 0, "pt", rng),
    choice(lesson, 1, "target", rng),
    choice(lesson, 2, "pt", rng),
    match(lesson, 5, rng),
    read(lesson, 0, rng),
    bank(lesson, 0, "build", rng),
    choice(lesson, 3, "target", rng),
    gap(lesson, 1, rng),
    ...(speech ? [speakAloud(lesson, 0, true)] : [bank(lesson, 0, "listen", rng)]),
    choice(lesson, 5, "pt", rng),
    read(lesson, 2, rng),
    bank(lesson, 2, "build", rng),
    gap(lesson, 3, rng),
    bank(lesson, 3, "listen", rng),
    ...(speech ? [speakAloud(lesson, 2, false)] : []),
    bank(lesson, 1, "type", rng),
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
    source.sentences.map((_, i) => ({ source, i })),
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
  if (exercise.kind === "choice") return exercise.answer;
  if (exercise.kind === "match") return "";
  if (exercise.kind === "read") return exercise.sentence.pt;
  return exercise.sentence.target;
}

export function grade(exercise: Exercise, response: string): Verdict {
  switch (exercise.kind) {
    case "choice":
      return response === exercise.answer ? "right" : "wrong";
    case "match":
      return "right";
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
