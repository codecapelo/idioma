import type { Lesson, Sentence, Word } from "./types.ts";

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
