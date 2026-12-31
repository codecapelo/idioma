"use client";

import Link from "next/link";
import { useState } from "react";
import { activeCourse, findLesson, listLessons, type LessonRef } from "@/courses";
import { buildLesson } from "@/lib/exercises";
import { finishLesson, hearts, isUnlocked, lessonXp, streak } from "@/lib/progress";
import { speak, useHasVoice } from "@/lib/speech";
import { updateProgress, useProgress } from "@/lib/store";
import { plural } from "./home";
import { BoltIcon, CloseIcon, FlameIcon, SpeakerIcon } from "./icons";
import { Mascot } from "./mascot";
import { OutOfHearts, Player } from "./player";
import { Tile } from "./tile";

const orderedIds = listLessons(activeCourse).map((ref) => ref.lesson.id);

export function LessonScreen({ lessonId }: { lessonId: string }) {
  const progress = useProgress();
  const ref = findLesson(activeCourse, lessonId);
  if (!progress || !ref) return <div className="loading" aria-busy="true" />;

  if (!isUnlocked(progress, orderedIds, lessonId)) {
    return (
      <main className="notice">
        <Mascot size={150} />
        <h1>“{ref.lesson.title}” ainda está fechada</h1>
        <p>As lições abrem em ordem. Termine a anterior para chegar aqui.</p>
        <Link className="button" href="/">
          Ver as lições
        </Link>
      </main>
    );
  }
  return <Lesson lessonRef={ref} />;
}

type Phase =
  { name: "tip" | "play" | "broke" } | { name: "result"; mistakes: number; firstTime: boolean };

function Lesson({ lessonRef }: { lessonRef: LessonRef }) {
  const { lesson } = lessonRef;
  const [phase, setPhase] = useState<Phase>({ name: "tip" });
  const [exercises] = useState(() => buildLesson(lesson));
  const progress = useProgress();

  if (phase.name === "broke") return <OutOfHearts />;

  if (phase.name === "result") {
    return (
      <LessonResult lessonRef={lessonRef} mistakes={phase.mistakes} firstTime={phase.firstTime} />
    );
  }

  if (phase.name === "play") {
    return (
      <Player
        exercises={exercises}
        usesHearts
        onOutOfHearts={() => setPhase({ name: "broke" })}
        onFinish={(mistakes) => {
          const firstTime = !progress?.done.includes(lesson.id);
          updateProgress((p) => finishLesson(p, lesson.id, mistakes, Date.now()));
          setPhase({ name: "result", mistakes, firstTime });
        }}
      />
    );
  }

  return (
    <LessonTip
      lessonRef={lessonRef}
      onStart={() => {
        const alive = progress !== null && hearts(progress, Date.now()) > 0;
        setPhase({ name: alive ? "play" : "broke" });
      }}
    />
  );
}

function LessonTip({ lessonRef, onStart }: { lessonRef: LessonRef; onStart: () => void }) {
  const { lesson } = lessonRef;
  const hasVoice = useHasVoice();
  return (
    <div className="stage">
      <header className="stage-top">
        <Link className="icon-button" href="/" aria-label="Voltar para as lições">
          <CloseIcon />
        </Link>
      </header>
      <main className="stage-main tip">
        <h1>{lesson.title}</h1>
        <div className="speech">
          <Mascot size={108} />
          <div className="bubble tip-note">
            <h2>{lesson.tip.title}</h2>
            <p>{lesson.tip.body}</p>
          </div>
        </div>
        <h2>Palavras desta lição</h2>
        <ul className="vocab">
          {lesson.words.map((word) => (
            <li key={word.target}>
              <span>
                <b lang={activeCourse.id}>{word.target}</b>
                <span>{word.pt}</span>
              </span>
              {hasVoice && (
                <button
                  type="button"
                  className="icon-button"
                  onClick={() => speak(word.target)}
                  aria-label={`Ouvir “${word.target}”`}
                >
                  <SpeakerIcon />
                </button>
              )}
            </li>
          ))}
        </ul>
      </main>
      <footer className="stage-foot">
        <div className="stage-foot-inner">
          <button type="button" className="button" onClick={onStart}>
            Começar lição
          </button>
        </div>
      </footer>
    </div>
  );
}

function LessonResult({
  lessonRef,
  mistakes,
  firstTime,
}: {
  lessonRef: LessonRef;
  mistakes: number;
  firstTime: boolean;
}) {
  const { unit, lesson, indexInUnit } = lessonRef;
  const progress = useProgress();
  const [now] = useState(() => Date.now());
  const done = progress?.done ?? [];
  const complete = unit.lessons.every((l) => done.includes(l.id));
  const motif = activeCourse.units.indexOf(unit);
  const days = progress ? streak(progress, now) : 0;

  const title = !firstTime ? "Lição refeita" : complete ? "Mural completo" : "Azulejo pintado";

  return (
    <div className="stage">
      <main className="stage-main result">
        <div className="prize-scene">
          <Mascot mood="cheer" size={150} />
          <div className="mural" data-complete="true">
            {unit.lessons.map((l, i) => (
              <Tile
                key={l.id}
                motif={motif}
                position={i}
                state={
                  i === indexInUnit && firstTime
                    ? "painting"
                    : done.includes(l.id)
                      ? "painted"
                      : "locked"
                }
              />
            ))}
          </div>
        </div>
        <h1>{title}</h1>
        <p>
          {complete && firstTime
            ? `Você terminou “${unit.title}”.`
            : `Você terminou “${lesson.title}”.`}{" "}
          {mistakes === 0
            ? "Nenhum erro."
            : `${plural(mistakes, "erro", "erros")}, e tudo o que você errou volta na revisão.`}
        </p>
        <dl className="score">
          <div data-tint="bolt">
            <dt>XP ganho</dt>
            <dd>
              <BoltIcon size={26} />
              {lessonXp(mistakes)}
            </dd>
          </div>
          <div data-tint="flame">
            <dt>{days === 1 ? "Dia seguido" : "Dias seguidos"}</dt>
            <dd>
              <FlameIcon size={28} />
              {days}
            </dd>
          </div>
        </dl>
      </main>
      <footer className="stage-foot">
        <div className="stage-foot-inner">
          <Link className="button" href="/">
            Voltar às lições
          </Link>
        </div>
      </footer>
    </div>
  );
}
