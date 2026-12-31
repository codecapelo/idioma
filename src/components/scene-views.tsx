"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { activeCourse } from "@/courses";
import type { Line, Scene } from "@/courses/types";
import type { Exercise } from "@/lib/exercises";
import { TINTS } from "@/lib/people";
import { speak } from "@/lib/speech";
import type { Verdict } from "@/lib/text";
import { Avatar } from "./avatar";
import { Options, SpeakButton } from "./exercise-views";

type Of<K extends Exercise["kind"]> = Extract<Exercise, { kind: K }>;

const target = activeCourse.id;

/** Cartas, textos e narração ocupam a largura toda; quem conversa ganha um rosto e um lado. */
const isNarration = (who: string) => ["Carta", "Narrador", "Texto"].includes(who);

const speakers = (scene: Scene) => [
  ...new Set(scene.lines.map((line) => line.who).filter((who) => !isNarration(who))),
];

function Bubble({
  scene,
  line,
  translated,
  silent = false,
  children,
}: {
  scene: Scene;
  line: Line;
  translated: boolean;
  /** Enquanto há lacuna, ouvir a fala daria a resposta. */
  silent?: boolean;
  children?: ReactNode;
}) {
  const place = speakers(scene).indexOf(line.who);
  const body = (
    <div className="chat-bubble">
      {place >= 0 && <b>{line.who}</b>}
      <p lang={target}>
        {!silent && <SpeakButton text={line.target} />}
        {children ?? line.target}
      </p>
      {translated && <p className="translation">{line.pt}</p>}
    </div>
  );
  if (place < 0) return <li data-side="wide">{body}</li>;
  return (
    <li data-side={place % 2 === 0 ? "left" : "right"}>
      <Avatar tint={TINTS[place % TINTS.length]} size={44} />
      {body}
    </li>
  );
}

function TranslationToggle({ on, onChange }: { on: boolean; onChange: (on: boolean) => void }) {
  return (
    <button
      type="button"
      className="text-button"
      data-own-enter
      aria-pressed={on}
      onClick={() => onChange(!on)}
    >
      {on ? "Esconder o português" : "Mostrar em português"}
    </button>
  );
}

/** A cena aparece uma fala por vez, com voz. `shown` é quantas já apareceram. */
export function SceneView({ exercise, shown }: { exercise: Of<"scene">; shown: number }) {
  const { scene } = exercise;
  const [translated, setTranslated] = useState(scene.asked === "pt");
  const last = useRef<HTMLDivElement>(null);
  const line = scene.lines[shown - 1];

  useEffect(() => {
    speak(line.target);
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (shown > 1) {
      last.current?.scrollIntoView({ block: "end", behavior: still ? "auto" : "smooth" });
    }
  }, [line, shown]);

  return (
    <>
      <h1 className="ask">{scene.setting}</h1>
      <TranslationToggle on={translated} onChange={setTranslated} />
      <ol className="chat" aria-live="polite">
        {scene.lines.slice(0, shown).map((item, i) => (
          <Bubble key={i} scene={scene} line={item} translated={translated} />
        ))}
      </ol>
      <div ref={last} />
    </>
  );
}

export function Reply({
  exercise,
  value,
  verdict,
  onChange,
}: {
  exercise: Of<"reply">;
  value: string;
  verdict: Verdict | null;
  onChange: (value: string) => void;
}) {
  const { scene, line, previous, next } = exercise;
  const filled = exercise.capitalized ? value.charAt(0).toUpperCase() + value.slice(1) : value;
  return (
    <>
      <h1 className="ask">Complete a fala</h1>
      <ol className="chat">
        {previous && <Bubble scene={scene} line={previous} translated={false} />}
        <Bubble scene={scene} line={line} translated silent={verdict === null}>
          {exercise.before}
          <span className="blank" data-filled={value !== ""}>
            {filled || <span className="sr-only">lacuna</span>}
          </span>
          {exercise.after}
        </Bubble>
        {next && <Bubble scene={scene} line={next} translated={false} />}
      </ol>
      <Options
        options={exercise.options}
        answer={exercise.answer}
        value={value}
        verdict={verdict}
        lang={target}
        onChange={onChange}
      />
    </>
  );
}

export function QuestionView({
  exercise,
  value,
  verdict,
  onChange,
}: {
  exercise: Of<"question">;
  value: string;
  verdict: Verdict | null;
  onChange: (value: string) => void;
}) {
  const { scene, question } = exercise;
  const [translated, setTranslated] = useState(false);
  const lang = scene.asked === "target" ? target : "pt-BR";
  return (
    <>
      <h1 className="ask" lang={lang}>
        {question.ask}
      </h1>
      <Options
        options={exercise.options}
        answer={exercise.answer}
        value={value}
        verdict={verdict}
        lang={lang}
        silent
        onChange={onChange}
      />
      <details className="reread" data-own-enter>
        <summary>Reler a cena</summary>
        <p>{scene.setting}</p>
        <TranslationToggle on={translated} onChange={setTranslated} />
        <ol className="chat">
          {scene.lines.map((line, i) => (
            <Bubble key={i} scene={scene} line={line} translated={translated} />
          ))}
        </ol>
      </details>
    </>
  );
}
