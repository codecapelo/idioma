"use client";

import Link from "next/link";
import { activeCourse, listLessons } from "@/courses";
import type { Unit } from "@/courses/types";
import {
  currentLessonId,
  DAILY_GOAL,
  dueCount,
  hearts,
  MAX_HEARTS,
  nextHeartIn,
  streak,
  totalXp,
  xpToday,
  type Progress,
} from "@/lib/progress";
import { useProgress } from "@/lib/store";
import { useNow } from "@/lib/use-now";
import { FlameIcon, HeartIcon } from "./icons";
import { Tile } from "./tile";

const orderedIds = listLessons(activeCourse).map((ref) => ref.lesson.id);

export const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

export function Home() {
  const progress = useProgress();
  const now = useNow();
  if (!progress) return <div className="loading" aria-busy="true" />;

  const current = currentLessonId(progress, orderedIds);
  return (
    <>
      <Header progress={progress} now={now} />
      <main className="units">
        {activeCourse.units.map((unit, i) => (
          <UnitSection
            key={unit.id}
            unit={unit}
            motif={i}
            done={progress.done}
            current={current}
          />
        ))}
      </main>
    </>
  );
}

function Header({ progress, now }: { progress: Progress; now: number }) {
  const days = streak(progress, now);
  const lives = hearts(progress, now);
  const wait = nextHeartIn(progress, now);
  const today = xpToday(progress, now);
  const due = dueCount(progress, now);
  const hasItems = Object.keys(progress.items).length > 0;

  return (
    <header className="masthead">
      <div className="masthead-inner">
        <div className="masthead-top">
          <h1 className="brand">
            Dale <span>{activeCourse.name.toLowerCase()}</span>
          </h1>
          <ul className="stats">
            <li>
              <FlameIcon />
              <span>
                {days}
                <span className="sr-only"> {days === 1 ? "dia seguido" : "dias seguidos"}</span>
              </span>
            </li>
            <li>
              <HeartIcon />
              <span>
                {lives}
                <span className="sr-only"> de {MAX_HEARTS} vidas</span>
              </span>
            </li>
          </ul>
        </div>
        <div className="masthead-bottom">
          <div className="goal">
            <label htmlFor="goal">
              {today >= DAILY_GOAL
                ? `Meta de hoje cumprida, com ${today} XP`
                : `Meta de hoje: ${today} de ${DAILY_GOAL} XP`}
            </label>
            <progress id="goal" max={DAILY_GOAL} value={Math.min(today, DAILY_GOAL)} />
            <p>
              {totalXp(progress)} XP no total
              {wait !== null && `. Próxima vida em ${Math.ceil(wait / 60000)} min`}
            </p>
          </div>
          {hasItems && (
            <Link className="button button-yolk" href="/praticar">
              {due > 0 ? `Revisar ${plural(due, "item", "itens")}` : "Praticar"}
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}

function UnitSection({
  unit,
  motif,
  done,
  current,
}: {
  unit: Unit;
  motif: number;
  done: string[];
  current: string | undefined;
}) {
  const painted = unit.lessons.filter((lesson) => done.includes(lesson.id)).length;
  const next = unit.lessons.find((lesson) => lesson.id === current);

  return (
    <section className="unit" aria-labelledby={`unit-${unit.id}`}>
      <div className="unit-text">
        <h2 id={`unit-${unit.id}`}>{unit.title}</h2>
        <p>{unit.description}</p>
        {painted > 0 && (
          <p className="unit-count">
            {painted === 4
              ? "Medalhão completo"
              : `${painted} de 4 azulejos pintados`}
          </p>
        )}
        {next && (
          <Link className="button" href={`/licao/${next.id}`}>
            Começar “{next.title}”
          </Link>
        )}
      </div>
      <ol className="mural">
        {unit.lessons.map((lesson, i) => {
          const state = done.includes(lesson.id)
            ? "painted"
            : lesson.id === current
              ? "current"
              : "locked";
          const content = (
            <>
              <span className="mural-label">
                {lesson.title}
                <span className="sr-only">
                  {state === "painted" && ", concluída"}
                  {state === "current" && ", próxima lição"}
                  {state === "locked" && ", ainda fechada"}
                </span>
              </span>
              <Tile motif={motif} position={i} state={state} />
            </>
          );
          return (
            <li key={lesson.id}>
              {state === "locked" ? (
                <span className="mural-cell" data-state={state}>
                  {content}
                </span>
              ) : (
                <Link className="mural-cell" data-state={state} href={`/licao/${lesson.id}`}>
                  {content}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </section>
  );
}
