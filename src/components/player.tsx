"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { activeCourse } from "@/courses";
import { grade, solutionOf, type Exercise } from "@/lib/exercises";
import { hearts, loseHeart, nextHeartIn, recordAnswer } from "@/lib/progress";
import { speak, stopSpeaking } from "@/lib/speech";
import { updateProgress, useProgress } from "@/lib/store";
import { missedOnlyEnye, type Verdict } from "@/lib/text";
import { useNow } from "@/lib/use-now";
import { Choice, Gap, Match, Tiles, TypeAnswer } from "./exercise-views";
import { CheckIcon, CloseIcon, HeartIcon } from "./icons";
import { Mascot, type Mood } from "./mascot";

type Props = {
  exercises: Exercise[];
  usesHearts?: boolean;
  onFinish: (mistakes: number) => void;
  onOutOfHearts?: () => void;
};

export function Player({ exercises, usesHearts = false, onFinish, onOutOfHearts }: Props) {
  const [queue, setQueue] = useState(exercises);
  const [total, setTotal] = useState(exercises.length);
  /** Muda a cada passo, para o próximo exercício começar do zero. */
  const [step, setStep] = useState(0);
  const [response, setResponse] = useState("");
  const [verdict, setVerdict] = useState<Verdict | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const progress = useProgress();
  const now = useNow();

  const exercise = queue[0];
  const lives = progress ? hearts(progress, now) : 0;
  const ready = response !== "";

  useEffect(() => stopSpeaking, []);

  function check() {
    if (!ready || verdict) return;
    const at = Date.now();
    const result = grade(exercise, response);
    const correct = result !== "wrong";
    setVerdict(result);
    if (exercise.kind !== "match") {
      updateProgress((p) => {
        const recorded = recordAnswer(p, exercise.itemId, correct, at);
        return usesHearts && !correct ? loseHeart(recorded, at) : recorded;
      });
      speak(exercise.kind === "choice" ? exercise.word.target : exercise.sentence.target);
    }
    if (!correct) setMistakes(mistakes + 1);
  }

  function finishMatch(missed: Set<string>) {
    if (exercise.kind !== "match") return;
    const at = Date.now();
    updateProgress((p) =>
      exercise.pairs.reduce(
        (acc, { itemId }) => recordAnswer(acc, itemId, !missed.has(itemId), at),
        p,
      ),
    );
    setVerdict("right");
  }

  function goTo(next: Exercise[]) {
    stopSpeaking();
    if (next.length === 0) {
      onFinish(mistakes);
      return;
    }
    setQueue(next);
    setStep(step + 1);
    setResponse("");
    setVerdict(null);
  }

  function advance() {
    if (!verdict) return;
    if (verdict === "wrong") {
      if (usesHearts && progress && hearts(progress, Date.now()) === 0) {
        stopSpeaking();
        onOutOfHearts?.();
        return;
      }
      // O que foi errado volta no fim da fila até sair certo.
      goTo([...queue.slice(1), exercise]);
    } else {
      goTo(queue.slice(1));
    }
  }

  function skipListening() {
    const next = queue.filter((e) => e.kind !== "listen");
    setTotal(total - (queue.length - next.length));
    goTo(next);
  }

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.repeat || event.metaKey || event.ctrlKey || event.altKey) return;
      if (event.isComposing || dialog.current?.open) return;
      const target = event.target as HTMLElement;
      if (event.key === "Enter") {
        // Peças, pares e links respondem ao próprio Enter.
        if (target.closest("[data-own-enter]")) return;
        event.preventDefault();
        if (verdict) advance();
        else check();
        return;
      }
      if (verdict || target instanceof HTMLInputElement) return;
      if (exercise.kind !== "choice" && exercise.kind !== "gap") return;
      const option = exercise.options[Number(event.key) - 1];
      if (option) setResponse(option);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  const locked = verdict !== null;
  const mood: Mood = verdict === null ? "calm" : verdict === "wrong" ? "sad" : "cheer";
  const cleared = total - queue.length + (verdict && verdict !== "wrong" ? 1 : 0);
  const why =
    verdict === "wrong" && exercise.kind !== "choice" && exercise.kind !== "match"
      ? exercise.kind === "type" && missedOnlyEnye(response, [exercise.sentence.target])
        ? "Faltou o til do ñ. Em espanhol, n e ñ são letras diferentes, com sons diferentes."
        : exercise.sentence.why
      : undefined;

  return (
    <div className="stage">
      <header className="stage-top">
        <button
          type="button"
          className="icon-button"
          data-own-enter
          aria-label="Sair"
          onClick={() => dialog.current?.showModal()}
        >
          <CloseIcon />
        </button>
        <progress max={total} value={cleared} aria-label="Andamento da lição" />
        {usesHearts && (
          <span className="stage-hearts">
            <HeartIcon />
            {lives}
            <span className="sr-only"> {lives === 1 ? "vida" : "vidas"}</span>
          </span>
        )}
      </header>

      <main className="stage-main" key={step}>
        {exercise.kind === "choice" && (
          <Choice
            exercise={exercise}
            value={response}
            verdict={verdict}
            mood={mood}
            onChange={setResponse}
          />
        )}
        {exercise.kind === "gap" && (
          <Gap
            exercise={exercise}
            value={response}
            verdict={verdict}
            mood={mood}
            onChange={setResponse}
          />
        )}
        {exercise.kind === "match" && <Match exercise={exercise} onDone={finishMatch} />}
        {(exercise.kind === "build" || exercise.kind === "listen") && (
          <Tiles
            exercise={exercise}
            locked={locked}
            mood={mood}
            onChange={setResponse}
            onSkipListening={skipListening}
          />
        )}
        {exercise.kind === "type" && (
          <TypeAnswer
            exercise={exercise}
            value={response}
            locked={locked}
            mood={mood}
            onChange={setResponse}
          />
        )}
      </main>

      <footer className="stage-foot" data-verdict={verdict ?? undefined}>
        <div className="stage-foot-inner">
          {verdict && (
            <span className="verdict-mark">
              {verdict === "wrong" ? <CloseIcon size={30} /> : <CheckIcon size={30} />}
            </span>
          )}
          <div className="feedback" role="status">
            {verdict === "right" && <h2>Certo</h2>}
            {verdict === "accent" && (
              <>
                <h2>Certo, mas olhe o acento</h2>
                <p lang={activeCourse.id}>{solutionOf(exercise)}</p>
              </>
            )}
            {verdict === "wrong" && (
              <>
                <h2>
                  Resposta: <span lang={activeCourse.id}>{solutionOf(exercise)}</span>
                </h2>
                {why && <p>{why}</p>}
              </>
            )}
          </div>
          {verdict ? (
            <button type="button" className="button" onClick={advance}>
              Continuar
            </button>
          ) : (
            exercise.kind !== "match" && (
              <button type="button" className="button" disabled={!ready} onClick={check}>
                Verificar
              </button>
            )
          )}
        </div>
      </footer>

      <dialog ref={dialog} className="dialog" aria-labelledby="exit-title">
        <Mascot mood="sad" size={110} />
        <h2 id="exit-title">Sair agora?</h2>
        <p>Você vai recomeçar do início na próxima vez. O que já respondeu conta para a revisão.</p>
        <form method="dialog">
          <button className="button">Ficar</button>
          <Link className="button button-white" href="/">
            Sair
          </Link>
        </form>
      </dialog>
    </div>
  );
}

export function OutOfHearts() {
  const progress = useProgress();
  const now = useNow();
  const wait = progress ? nextHeartIn(progress, now) : null;
  const canPractice = progress !== null && Object.keys(progress.items).length > 0;
  return (
    <main className="notice">
      <Mascot mood="sad" size={150} />
      <h1>Suas vidas acabaram</h1>
      <p>
        {canPractice && "Uma revisão curta devolve uma vida na hora. "}
        {wait !== null && `A próxima volta sozinha em ${Math.ceil(wait / 60000)} min.`}
      </p>
      <div className="notice-actions">
        {canPractice && (
          <Link className="button" href="/praticar">
            Praticar e ganhar uma vida
          </Link>
        )}
        <Link className="button button-white" href="/">
          Voltar às lições
        </Link>
      </div>
    </main>
  );
}
