"use client";

import Link from "next/link";
import { useState } from "react";
import { activeCourse } from "@/courses";
import { buildPractice } from "@/lib/exercises";
import {
  finishPractice,
  hearts,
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

export function PracticeScreen() {
  const progress = useProgress();
  if (!progress) return <div className="loading" aria-busy="true" />;
  return <Practice initial={progress} />;
}

function Practice({ initial }: { initial: Progress }) {
  // A lista é fixada na entrada; responder muda o progresso, não a sessão.
  const [exercises] = useState(() =>
    buildPractice(activeCourse, practiceItems(initial, Date.now())),
  );
  const [result, setResult] = useState<{ mistakes: number; lives: number } | null>(null);

  if (exercises.length === 0) {
    return (
      <main className="notice">
        <Mascot size={150} />
        <h1>Ainda não há o que praticar</h1>
        <p>A revisão usa palavras e frases que você já viu. Comece pela primeira lição.</p>
        <Link className="button" href="/">
          Ver as lições
        </Link>
      </main>
    );
  }

  if (result) {
    return (
      <div className="stage">
        <main className="stage-main result">
          <Mascot mood="cheer" size={170} />
          <div className="lives" aria-hidden="true">
            {Array.from({ length: MAX_HEARTS }, (_, i) => (
              <span key={i} data-full={i < result.lives}>
                <HeartIcon size={40} />
              </span>
            ))}
          </div>
          <h1>Revisão feita</h1>
          <p>
            {result.mistakes === 0
              ? "Nenhum erro."
              : `${plural(result.mistakes, "erro", "erros")}. Esses itens voltam logo.`}{" "}
            Você tem {plural(result.lives, "vida", "vidas")} e ganhou {PRACTICE_XP} XP.
          </p>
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

  return (
    <Player
      exercises={exercises}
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
