import type { Course } from "../courses/types.ts";
import { toTiles } from "./text.ts";

const MARKS: Record<string, string> = { "\u0301": "1", "\u0303": "2", "\u0308": "3" };

/** Nome do arquivo de um texto: sem maiúsculas nem pontuação, mas "el" e "él" não se confundem. */
export function audioKey(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, (mark) => MARKS[mark] ?? "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export const audioPath = (courseId: string, text: string) =>
  `/audio/${courseId}/${audioKey(text)}.mp3`;

/**
 * Tudo o que o app fala num curso. As peças erradas entram também: se só as certas tivessem
 * som, o som entregaria a resposta.
 */
export function spokenTexts(course: Course): Map<string, string> {
  const texts = new Map<string, string>();
  const add = (text: string) => {
    const key = audioKey(text);
    if (!texts.has(key)) texts.set(key, text);
  };
  for (const unit of course.units) {
    for (const lesson of unit.lessons) {
      lesson.words.forEach((word) => add(word.target));
      lesson.sentences.forEach((sentence) => add(sentence.target));
    }
    for (const { sentences } of unit.lessons) {
      for (const { target, decoys, gap, gapWrong } of sentences) {
        [...toTiles(target), ...decoys, gap, ...gapWrong].forEach(add);
      }
    }
  }
  return texts;
}
