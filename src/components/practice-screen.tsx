"use client";

import Link from "next/link";
import { useState } from "react";
import { activeCourse } from "@/courses";
import { useAccount } from "@/lib/auth-client";
import { buildPractice, buildSkill, type Exercise, type Skill } from "@/lib/exercises";
import {
  finishPractice,
  hearts,
  INFINITE_HEARTS,
  MAX_HEARTS,
  PRACTICE_XP,
  practiceItems,
  type Progress,
} from "@/lib/progress";
import { updateProgress, useProgress } from "@/lib/store";
import { plural } from "./home";
import { HeartIcon } from "./icons";
import { Mascot } from "./mascot";
import { Player } from "./player";

export type Mode = "review" | Skill;

const TITLES: Record<Mode, string> = {
  review: "Revisão feita",
  speak: "Treino de fala feito",
  listen: "Treino de escuta feito",
  write: "Treino de escrita feito",
};

export function PracticeScreen({ mode }: { mode: Mode }) {
  const progress = useProgress();
  const { user, pending } = useAccount();
  if (!progress || (mode === "speak" && pending)) {
    return <div className="loading" aria-busy="true" />;
  }
  if (mode === "speak" && !user) {
    return (
      <main className="notice">
        <Mascot size={150} />
        <h1>Entre para treinar a fala</h1>
        <p>
          Sua gravação vai para um serviço de transcrição, e a conta serve para limitar esse uso. O
          Dale não guarda o áudio.
        </p>
        <div className="notice-actions">
          <Link className="button" href="/conta">
            Entrar
          </Link>
          <Link className="button button-white" href="/praticar">
            Voltar
          </Link>
        </div>
      </main>
    );
  }
  return <Practice initial={progress} mode={mode} />;
}

function buildSession(progress: Progress, mode: Mode): Exercise[] {
  return mode === "review"
    ? buildPractice(activeCourse, practiceItems(progress, Date.now()))
    : buildSkill(activeCourse, mode, progress.done);
}

function Practice({ initial, mode }: { initial: Progress; mode: Mode }) {
  // A lista é fixada na entrada; responder muda o progresso, não a sessão.
  const [exercises] = useState(() => buildSession(initial, mode));
  const [result, setResult] = useState<{ mistakes: number; lives: number } | null>(null);

  if (exercises.length === 0) {
    return (
      <main className="notice">
        <Mascot size={150} />
        <h1>Ainda não há o que praticar</h1>
        <p>A revisão usa palavras e frases que você já viu. Comece pela primeira lição.</p>
        <Link className="button" href="/praticar">
          Voltar
        </Link>
      </main>
    );
  }

  if (result) {
    return (
      <div className="stage">
        <main className="stage-main result">
          <Mascot mood="cheer" size={170} />
          {!INFINITE_HEARTS && (
            <div className="lives" aria-hidden="true">
              {Array.from({ length: MAX_HEARTS }, (_, i) => (
                <span key={i} data-full={i < result.lives}>
                  <HeartIcon size={40} />
                </span>
              ))}
            </div>
          )}
          <h1>{TITLES[mode]}</h1>
          <p>
            {result.mistakes === 0
              ? "Nenhum erro."
              : `${plural(result.mistakes, "erro", "erros")}. Esses itens voltam logo.`}{" "}
            Você {!INFINITE_HEARTS && `tem ${plural(result.lives, "vida", "vidas")} e `}ganhou{" "}
            {PRACTICE_XP} XP.
          </p>
        </main>
        <footer className="stage-foot">
          <div className="stage-foot-inner">
            <Link className="button" href="/praticar">
              Voltar
            </Link>
          </div>
        </footer>
      </div>
    );
  }

  return (
    <Player
      exercises={exercises}
      exitHref="/praticar"
      onFinish={(mistakes) => {
        const now = Date.now();
        let lives = 0;
        updateProgress((p) => {
          const next = finishPractice(p, now);
          lives = hearts(next, now);
          return next;
        });
        setResult({ mistakes, lives });
      }}
    />
  );
}
