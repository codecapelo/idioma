"use client";

import Link from "next/link";
import { useEffect, useRef, type CSSProperties } from "react";
import { activeCourse, listLessons } from "@/courses";
import type { Unit } from "@/courses/types";
import { authClient } from "@/lib/auth-client";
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
import { BoltIcon, CheckIcon, FlameIcon, HeartIcon, LockIcon, StarIcon } from "./icons";
import { Mascot } from "./mascot";
import { Shell } from "./shell";
import { Tile } from "./tile";

const orderedIds = listLessons(activeCourse).map((ref) => ref.lesson.id);

export const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

export function Home({ accounts }: { accounts: boolean }) {
  const progress = useProgress();
  const now = useNow();
  return (
    <Shell place="learn" accounts={accounts}>
      {progress ? (
        <Learn progress={progress} now={now} accounts={accounts} />
      ) : (
        <main className="learn" aria-busy="true" />
      )}
    </Shell>
  );
}

function Learn({
  progress,
  now,
  accounts,
}: {
  progress: Progress;
  now: number;
  accounts: boolean;
}) {
  const current = currentLessonId(progress, orderedIds);
  return (
    <main className="learn">
      <h1 className="sr-only">Dale: {activeCourse.name.toLowerCase()}</h1>
      <div className="rail">
        <Stats progress={progress} now={now} />
        <Goal progress={progress} now={now} />
        <Review progress={progress} now={now} />
        {accounts && <SaveInvite />}
      </div>
      <div className="units">
        {activeCourse.units.map((unit, i) => (
          <UnitSection key={unit.id} unit={unit} index={i} done={progress.done} current={current} />
        ))}
      </div>
    </main>
  );
}

function Stats({ progress, now }: { progress: Progress; now: number }) {
  const days = streak(progress, now);
  const lives = hearts(progress, now);
  return (
    <ul className="stats">
      <li data-tint="flame" data-off={days === 0}>
        <FlameIcon size={26} />
        {days}
        <span className="sr-only"> {days === 1 ? "dia seguido" : "dias seguidos"}</span>
      </li>
      <li data-tint="bolt">
        <BoltIcon size={24} />
        {totalXp(progress)}
        <span className="sr-only"> XP no total</span>
      </li>
      <li data-tint="heart" data-off={lives === 0}>
        <HeartIcon size={26} />
        {lives}
        <span className="sr-only"> de {MAX_HEARTS} vidas</span>
      </li>
    </ul>
  );
}

function Goal({ progress, now }: { progress: Progress; now: number }) {
  const today = xpToday(progress, now);
  const wait = nextHeartIn(progress, now);
  return (
    <section className="card">
      <label className="card-title" htmlFor="goal">
        {today >= DAILY_GOAL ? "Meta de hoje cumprida" : "Meta de hoje"}
      </label>
      <div className="goal-line">
        <progress id="goal" max={DAILY_GOAL} value={Math.min(today, DAILY_GOAL)} />
        <span>
          {today} de {DAILY_GOAL} XP
        </span>
      </div>
      {wait !== null && <p>Próxima vida em {Math.ceil(wait / 60000)} min</p>}
    </section>
  );
}

function Review({ progress, now }: { progress: Progress; now: number }) {
  const due = dueCount(progress, now);
  if (Object.keys(progress.items).length === 0) return null;
  return (
    <section className="card card-wide">
      <h2 className="card-title">Revisão</h2>
      <p>
        {due > 0
          ? `${plural(due, "item está", "itens estão")} na hora de rever.`
          : "Tudo em dia. Praticar de novo devolve uma vida."}
      </p>
      <Link className="button button-white" href="/praticar">
        {due > 0 ? "Revisar" : "Praticar"}
      </Link>
    </section>
  );
}

function SaveInvite() {
  const { data, isPending } = authClient.useSession();
  if (data || isPending) return null;
  return (
    <section className="card card-wide">
      <h2 className="card-title">Salve seu progresso</h2>
      <p>Entre com seu e-mail e continue em qualquer aparelho.</p>
      <Link className="button" href="/conta">
        Entrar
      </Link>
    </section>
  );
}

const TINTS = ["cobalt", "tomato", "copper", "bougainvillea"];
/** Curva da trilha, em relação ao centro. Unidades alternadas espelham. */
const CURVE = [0, 4.5, 3, -2.5];

function UnitSection({
  unit,
  index,
  done,
  current,
}: {
  unit: Unit;
  index: number;
  done: string[];
  current: string | undefined;
}) {
  const currentStep = useRef<HTMLLIElement>(null);
  const painted = unit.lessons.filter((lesson) => done.includes(lesson.id)).length;
  const complete = painted === unit.lessons.length;
  const side = index % 2 === 0 ? 1 : -1;
  const isCurrent = unit.lessons.some((lesson) => lesson.id === current);

  // Quem já avançou volta para onde parou; se a lição já está à vista, nada se mexe.
  useEffect(() => {
    currentStep.current?.scrollIntoView({ block: index > 0 ? "center" : "nearest" });
  }, [index]);

  return (
    <section
      className="unit"
      data-tint={TINTS[index % TINTS.length]}
      aria-labelledby={`unit-${unit.id}`}
    >
      <header className="unit-banner">
        <h2 id={`unit-${unit.id}`}>{unit.title}</h2>
        <p>{unit.description}</p>
      </header>
      <ol className="path">
        {unit.lessons.map((lesson, i) => {
          const state = done.includes(lesson.id)
            ? "done"
            : lesson.id === current
              ? "current"
              : "locked";
          const content = (
            <>
              {state === "current" && <span className="step-call">Começar</span>}
              <span className="step-button">
                {state === "done" && <CheckIcon size={38} />}
                {state === "current" && <StarIcon size={40} />}
                {state === "locked" && <LockIcon size={34} />}
              </span>
              <span className="step-label">
                {lesson.title}
                <span className="sr-only">
                  {state === "done" && ", concluída"}
                  {state === "current" && ", próxima lição"}
                  {state === "locked" && ", ainda fechada"}
                </span>
              </span>
            </>
          );
          return (
            <li
              key={lesson.id}
              data-state={state}
              ref={state === "current" ? currentStep : undefined}
              style={{ "--shift": `${CURVE[i] * side}rem` } as CSSProperties}
            >
              {state === "locked" ? (
                <span className="step" data-state={state}>
                  {content}
                </span>
              ) : (
                <Link className="step" data-state={state} href={`/licao/${lesson.id}`}>
                  {content}
                </Link>
              )}
            </li>
          );
        })}
        <li className="prize">
          <div className="mural" data-complete={complete}>
            {unit.lessons.map((lesson, i) => (
              <Tile
                key={lesson.id}
                motif={index}
                position={i}
                state={done.includes(lesson.id) ? "painted" : "locked"}
              />
            ))}
          </div>
          <p>
            {complete
              ? "Mural completo"
              : painted > 0
                ? `${painted} de ${unit.lessons.length} azulejos pintados`
                : "Cada lição pinta um azulejo"}
          </p>
        </li>
        {isCurrent && (
          <li className="path-mascot" data-side={side} aria-hidden="true">
            <Mascot size={124} />
          </li>
        )}
      </ol>
    </section>
  );
}
