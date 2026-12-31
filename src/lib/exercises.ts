import { listLessons } from "../courses/index.ts";
import type { Course, Lesson, Sentence, Word } from "../courses/types.ts";
import { compare, splitAtWord, toTiles, type Verdict } from "./text.ts";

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
  | { kind: "build" | "listen"; itemId: string; sentence: Sentence; tiles: string[] }
  | { kind: "type"; itemId: string; sentence: Sentence }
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

const wordId = (lesson: Lesson, i: number) => `${lesson.id}:w${i}`;
const sentenceId = (lesson: Lesson, i: number) => `${lesson.id}:s${i}`;

function choice(lesson: Lesson, i: number, from: "pt" | "target", rng: Rng): Exercise {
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

function gap(lesson: Lesson, i: number, rng: Rng): Exercise {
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

function bank(lesson: Lesson, i: number, kind: "build" | "listen", rng: Rng): Exercise {
  const sentence = lesson.sentences[i];
  return {
    id: `${sentenceId(lesson, i)}:${kind}`,
    kind,
    itemId: sentenceId(lesson, i),
    sentence,
    tiles: shuffle([...toTiles(sentence.target), ...sentence.decoys], rng),
  };
}

function typed(lesson: Lesson, i: number): Exercise {
  return {
    id: `${sentenceId(lesson, i)}:type`,
    kind: "type",
    itemId: sentenceId(lesson, i),
    sentence: lesson.sentences[i],
  };
}

/** Do reconhecimento à produção: cada frase volta num formato mais difícil. */
export function buildLesson(lesson: Lesson, rng: Rng = Math.random): Exercise[] {
  return [
    choice(lesson, 0, "pt", rng),
    choice(lesson, 1, "target", rng),
    choice(lesson, 2, "pt", rng),
    match(lesson, 5, rng),
    bank(lesson, 0, "build", rng),
    choice(lesson, 3, "target", rng),
    choice(lesson, 4, "pt", rng),
    gap(lesson, 1, rng),
    bank(lesson, 0, "listen", rng),
    choice(lesson, 5, "pt", rng),
    bank(lesson, 2, "build", rng),
    gap(lesson, 3, rng),
    bank(lesson, 3, "listen", rng),
    typed(lesson, 1),
  ];
}

/** Monta uma prática a partir dos itens pedidos pela repetição espaçada. */
export function buildPractice(
  course: Course,
  itemIds: string[],
  rng: Rng = Math.random,
): Exercise[] {
  const lessons = new Map(listLessons(course).map((ref) => [ref.lesson.id, ref.lesson]));
  return itemIds.flatMap((itemId) => {
    const [lessonId, ref = ""] = itemId.split(":");
    const lesson = lessons.get(lessonId);
    const index = Number(ref.slice(1));
    if (!lesson) return [];
    if (ref[0] === "w" && lesson.words[index]) {
      return [choice(lesson, index, rng() < 0.5 ? "pt" : "target", rng)];
    }
    if (ref[0] === "s" && lesson.sentences[index]) {
      const roll = rng();
      if (roll < 0.35) return [gap(lesson, index, rng)];
      if (roll < 0.7) return [bank(lesson, index, "build", rng)];
      return [typed(lesson, index)];
    }
    return [];
  });
}

/** Resposta certa por extenso, para mostrar depois da correção. */
export function solutionOf(exercise: Exercise): string {
  if (exercise.kind === "choice") return exercise.answer;
  if (exercise.kind === "match") return "";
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
      return compare(response, [exercise.sentence.target]);
    case "build":
    case "type":
      return compare(response, [exercise.sentence.target, ...(exercise.sentence.alt ?? [])]);
  }
}
