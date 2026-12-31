import type { Lesson, Line, Question, Scene, Section, Sentence, Word } from "./types.ts";

/**
 * Forma curta de escrever lições. Em `gap`, a primeira opção é a certa: "son|es|están".
 * Em `decoys`, as peças erradas vêm separadas por espaço.
 */
export function s(
  target: string,
  pt: string,
  gap: string,
  decoys: string,
  why?: string,
  alt?: string[],
): Sentence {
  const [right, ...wrong] = gap.split("|");
  return { target, pt, alt, decoys: decoys.split(" "), gap: right, gapWrong: wrong, why };
}

/** "el vuelo = o voo; la maleta = a mala" */
export function words(list: string): Word[] {
  return list.split(";").map((pair) => {
    const [target, pt] = pair.split("=").map((side) => side.trim());
    return { target, pt };
  });
}

export function lesson(
  id: string,
  title: string,
  [tipTitle, tipBody]: [string, string],
  list: string,
  sentences: Sentence[],
): Lesson {
  return { id, title, tip: { title: tipTitle, body: tipBody }, words: words(list), sentences };
}

/** Fala de uma cena. Em `gap`, como em `s`, a primeira opção é a certa. */
export function line(who: string, target: string, pt: string, gap?: string): Line {
  if (!gap) return { who, target, pt };
  const [right, ...wrong] = gap.split("|");
  return { who, target, pt, gap: right, gapWrong: wrong };
}

export const question = (ask: string, right: string, ...wrong: string[]): Question => ({
  ask,
  right,
  wrong,
});

export const scene = (
  setting: string,
  asked: Scene["asked"],
  lines: Line[],
  questions: Question[],
): Scene => ({ setting, asked, lines, questions });

/** Cenas de uma seção, pela lição a que pertencem. */
export type Scenes = Record<string, Scene>;

export const withScenes = (section: Section, scenes: Scenes): Section => ({
  ...section,
  units: section.units.map((unit) => ({
    ...unit,
    lessons: unit.lessons.map((item) => ({
      ...item,
      scene: scenes[item.id],
    })) as typeof unit.lessons,
  })),
});
