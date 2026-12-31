"use client";

import { activeCourse } from "@/courses";
import type { Word } from "@/courses/types";
import { speak } from "@/lib/speech";
import { SpeakerIcon } from "./icons";

export function ListenButton({ text }: { text: string }) {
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
