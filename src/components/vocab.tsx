"use client";

import { activeCourse } from "@/courses";
import type { Word } from "@/courses/types";
import { speak, useHasVoice } from "@/lib/speech";
import { SpeakerIcon } from "./icons";

/** Some quando o aparelho não tem voz no idioma. */
export function ListenButton({ text }: { text: string }) {
  if (!useHasVoice()) return null;
  return (
    <button
      type="button"
      className="icon-button"
      onClick={() => speak(text)}
      aria-label={`Ouvir “${text}”`}
    >
      <SpeakerIcon />
    </button>
  );
}

export function Vocab({ words }: { words: Word[] }) {
  return (
    <ul className="vocab">
      {words.map((word) => (
        <li key={word.target}>
          <span>
            <b lang={activeCourse.id}>{word.target}</b>
            <span>{word.pt}</span>
          </span>
          <ListenButton text={word.target} />
        </li>
      ))}
    </ul>
  );
}
