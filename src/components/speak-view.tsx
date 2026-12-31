"use client";

import { useEffect, useRef, useState } from "react";
import { activeCourse } from "@/courses";
import type { Exercise } from "@/lib/exercises";
import { record, type Recorder } from "@/lib/recorder";
import { speak, stopSpeaking } from "@/lib/speech";
import { compareSpoken } from "@/lib/spoken";
import type { Verdict } from "@/lib/text";
import { MicIcon, SpeakerIcon } from "./icons";
import { Speech, type Mood } from "./mascot";

type Stage = "idle" | "starting" | "recording" | "sending";

const problems: Record<number, string> = {
  401: "Sua sessão terminou. Entre de novo para treinar a fala.",
  429: "Você chegou ao limite de gravações de hoje. Amanhã dá para continuar.",
};

const label: Record<Stage, string> = {
  idle: "Toque para falar",
  starting: "Abrindo o microfone",
  recording: "Ouvindo. Toque para terminar",
  sending: "Conferindo",
};

export function SpeakView({
  exercise,
  heard,
  verdict,
  mood,
  onHeard,
  onRetry,
  onSkip,
}: {
  exercise: Extract<Exercise, { kind: "speak" }>;
  heard: string;
  verdict: Verdict | null;
  mood: Mood;
  onHeard: (text: string) => void;
  onRetry: () => void;
  onSkip: () => void;
}) {
  const { target } = exercise.sentence;
  const [stage, setStage] = useState<Stage>("idle");
  const [shown, setShown] = useState(!exercise.hidden);
  const [problem, setProblem] = useState<string | null>(null);
  const [mine, setMine] = useState<string | null>(null);
  const recorder = useRef<Recorder | null>(null);
  const alive = useRef(true);

  useEffect(() => {
    alive.current = true;
    speak(target);
    return () => {
      alive.current = false;
      recorder.current?.cancel();
    };
  }, [target]);

  // O endereço da gravação ocupa memória até ser liberado.
  useEffect(() => () => void (mine && URL.revokeObjectURL(mine)), [mine]);

  async function start() {
    stopSpeaking();
    setProblem(null);
    setStage("starting");
    try {
      const running = await record();
      if (!alive.current) return running.cancel();
      recorder.current = running;
      setStage("recording");
      const recording = await running.result;
      if (!recording || !alive.current) return;
      setMine(recording.url);
      setStage("sending");
      const response = await fetch("/api/fala", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ course: activeCourse.id, wav: recording.base64 }),
      });
      if (!alive.current) return;
      if (!response.ok) {
        setProblem(problems[response.status] ?? "Não deu para conferir agora. Tente de novo.");
        return;
      }
      const { heard } = (await response.json()) as { heard: string };
      if (!alive.current) return;
      if (heard) onHeard(heard);
      else setProblem("Não ouvi nada. Chegue mais perto do microfone e tente de novo.");
    } catch (error) {
      if (!alive.current) return;
      const denied = error instanceof DOMException && error.name === "NotAllowedError";
      const missing = error instanceof DOMException && error.name === "NotFoundError";
      setProblem(
        denied
          ? "O navegador bloqueou o microfone. Libere o acesso no cadeado ao lado do endereço."
          : missing
            ? "Não encontrei um microfone neste aparelho."
            : "Não deu para gravar agora. Confira a conexão e tente de novo.",
      );
    } finally {
      if (alive.current) setStage("idle");
    }
  }

  const words = verdict ? compareSpoken(target, heard).words : null;

  return (
    <>
      <h1 className="ask">{exercise.hidden ? "Repita o que ouvir" : "Leia em voz alta"}</h1>
      <Speech mood={mood}>
        <p className="prompt spoken" lang={activeCourse.id}>
          <button
            type="button"
            className="icon-button"
            data-own-enter
            aria-label="Ouvir de novo"
            disabled={stage === "recording"}
            onClick={() => speak(target)}
          >
            <SpeakerIcon />
          </button>
          {words
            ? words.map((word, i) => (
                <span key={i} data-ok={word.ok}>
                  {word.text}
                  {!word.ok && <span className="sr-only"> (não reconhecida)</span>}{" "}
                </span>
              ))
            : shown
              ? target
              : target
                  .split(" ")
                  .map((word, i) => (
                    <span key={i} className="hidden-word" style={{ width: `${word.length}ch` }} />
                  ))}
        </p>
        {!shown && !verdict && (
          <button
            type="button"
            className="text-button"
            data-own-enter
            onClick={() => setShown(true)}
          >
            Mostrar a frase
          </button>
        )}
        {(shown || verdict) && <p className="translation">{exercise.sentence.pt}</p>}
      </Speech>

      {!verdict && (
        <button
          type="button"
          className="mic-button"
          data-own-enter
          data-stage={stage}
          disabled={stage === "starting" || stage === "sending"}
          onClick={() => (stage === "recording" ? recorder.current?.stop() : void start())}
        >
          <MicIcon size={34} />
          {label[stage]}
        </button>
      )}
      <p className="problem" role="alert">
        {problem}
      </p>
      <div className="speak-links" data-own-enter>
        {verdict && mine && (
          <button
            type="button"
            className="text-button"
            onClick={() => {
              stopSpeaking();
              void new Audio(mine).play();
            }}
          >
            Ouvir minha gravação
          </button>
        )}
        {verdict === "wrong" && (
          <button type="button" className="text-button" onClick={onRetry}>
            Tentar de novo
          </button>
        )}
        {!verdict && (
          <button type="button" className="text-button" onClick={onSkip}>
            Não posso falar agora
          </button>
        )}
      </div>
    </>
  );
}
