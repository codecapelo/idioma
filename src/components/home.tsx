"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { activeCourse, listLessons } from "@/courses";
import type { Lesson, Unit } from "@/courses/types";
import { authClient } from "@/lib/auth-client";
import {
  currentLessonId,
  DAILY_GOAL,
  dueCount,
  hearts,
  LESSON_XP,
  MAX_HEARTS,
  nextHeartIn,
  streak,
  totalXp,
  xpToday,
  type Progress,
} from "@/lib/progress";
import { useProgress } from "@/lib/store";
import { useNow } from "@/lib/use-now";
import { ArrowIcon, BoltIcon, CheckIcon, FlameIcon, HeartIcon, LockIcon, StarIcon } from "./icons";
import { MascotScene, type Scene } from "./mascot";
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
      <Units done={progress.done} current={current} />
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
    <section className="card goal" data-tint="bolt">
      <BoltIcon size={44} />
      <label className="card-title" htmlFor="goal">
        {today >= DAILY_GOAL ? "Meta de hoje cumprida" : `Ganhe ${DAILY_GOAL} XP hoje`}
      </label>
      <div className="goal-line">
        <progress id="goal" max={DAILY_GOAL} value={Math.min(today, DAILY_GOAL)} />
        <span>
          {today} de {DAILY_GOAL}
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
const SCENES: Scene[] = ["wave", "coffee", "family", "map"];
/** Curva da trilha, em relação ao centro. Unidades alternadas espelham. */
const CURVE = [0, 4.5, 3, -2.5];

function Units({ done, current }: { done: string[]; current: string | undefined }) {
  const [open, setOpen] = useState<string | null>(null);

  // O balão fecha ao tocar fora dele ou com Esc.
  useEffect(() => {
    if (!open) return;
    const onPointer = (event: PointerEvent) => {
      const inside = (event.target as Element).closest?.("[data-open='true']");
      if (!inside) setOpen(null);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      document.getElementById(`step-${open}`)?.focus();
      setOpen(null);
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className="units">
      {activeCourse.units.map((unit, i) => (
        <UnitSection
          key={unit.id}
          unit={unit}
          index={i}
          done={done}
          current={current}
          open={open}
          onToggle={(id) => setOpen((was) => (was === id ? null : id))}
        />
      ))}
      {current && <BackToCurrent current={current} />}
    </div>
  );
}

/** Aparece quando a lição atual saiu da tela e aponta para o lado em que ela está. */
function BackToCurrent({ current }: { current: string }) {
  const [away, setAway] = useState<"up" | "down" | null>(null);

  useEffect(() => {
    const step = document.getElementById(`step-${current}`);
    if (!step) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setAway(null);
      else setAway(entry.boundingClientRect.top < 0 ? "up" : "down");
    });
    observer.observe(step);
    return () => observer.disconnect();
  }, [current]);

  if (!away) return null;
  return (
    <button
      type="button"
      className="button button-white back-to-current"
      data-away={away}
      aria-label="Voltar para a lição atual"
      onClick={() => {
        const step = document.getElementById(`step-${current}`);
        const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        step?.focus({ preventScroll: true });
        step?.scrollIntoView({ block: "center", behavior: still ? "auto" : "smooth" });
      }}
    >
      <ArrowIcon size={26} />
    </button>
  );
}

type StepState = "done" | "current" | "locked";

const STATE_LABEL: Record<StepState, string> = {
  done: ", concluída",
  current: ", próxima lição",
  locked: ", ainda fechada",
};

function UnitSection({
  unit,
  index,
  done,
  current,
  open,
  onToggle,
}: {
  unit: Unit;
  index: number;
  done: string[];
  current: string | undefined;
  open: string | null;
  onToggle: (id: string) => void;
}) {
  const currentStep = useRef<HTMLLIElement>(null);
  const total = unit.lessons.length;
  const painted = unit.lessons.filter((lesson) => done.includes(lesson.id)).length;
  const complete = painted === total;
  const side = index % 2 === 0 ? 1 : -1;
  const reached = painted > 0 || unit.lessons.some((lesson) => lesson.id === current);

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
          const state: StepState = done.includes(lesson.id)
            ? "done"
            : lesson.id === current
              ? "current"
              : "locked";
          const isOpen = open === lesson.id;
          return (
            <li
              key={lesson.id}
              data-state={state}
              data-open={isOpen}
              ref={state === "current" ? currentStep : undefined}
              style={{ "--shift": `${CURVE[i] * side}rem` } as CSSProperties}
            >
              <button
                type="button"
                id={`step-${lesson.id}`}
                className="step"
                data-state={state}
                aria-expanded={isOpen}
                onClick={() => onToggle(lesson.id)}
              >
                {state === "current" && !isOpen && <span className="step-call">Começar</span>}
                <span className="step-button">
                  {state === "done" && <CheckIcon size={38} />}
                  {state === "current" && <StarIcon size={40} />}
                  {state === "locked" && <LockIcon size={34} />}
                </span>
                <span className="step-label">
                  {lesson.title}
                  <span className="sr-only">{STATE_LABEL[state]}</span>
                </span>
              </button>
              {isOpen && (
                <StepCard lesson={lesson} state={state} position={`Lição ${i + 1} de ${total}`} />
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
                ? `${painted} de ${total} azulejos pintados`
                : "Cada lição pinta um azulejo"}
          </p>
        </li>
        <li className="path-mascot" data-side={side} data-asleep={!reached} aria-hidden="true">
          <MascotScene scene={SCENES[index % SCENES.length]} />
        </li>
      </ol>
    </section>
  );
}

function StepCard({
  lesson,
  state,
  position,
}: {
  lesson: Lesson;
  state: StepState;
  position: string;
}) {
  const card = useRef<HTMLDivElement>(null);
  useEffect(() => {
    card.current?.scrollIntoView({ block: "nearest" });
  }, []);
  return (
    <div className="step-card" data-state={state} ref={card}>
      <h3>{lesson.title}</h3>
      {state === "locked" ? (
        <p>Termine as lições anteriores para abrir esta.</p>
      ) : (
        <>
          <p>{state === "done" ? `${position}, concluída` : position}</p>
          <Link className="button" href={`/licao/${lesson.id}`}>
            {state === "done" ? "Refazer" : "Começar"} e ganhar {LESSON_XP} XP
          </Link>
        </>
      )}
    </div>
  );
}
