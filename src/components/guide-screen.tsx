"use client";

import Link from "next/link";
import { useEffect } from "react";
import { activeCourse } from "@/courses";
import { stopSpeaking } from "@/lib/speech";
import { ArrowIcon } from "./icons";
import { MascotScene } from "./mascot";
import { Shell } from "./shell";
import { unitHref, unitLook, unitRefs } from "./unit-look";
import { ListenButton, Vocab } from "./vocab";

export function GuideScreen({ unitId, accounts }: { unitId: string; accounts: boolean }) {
  useEffect(() => stopSpeaking, []);
  const ref = unitRefs.find((candidate) => candidate.unit.id === unitId)!;
  const { unit } = ref;
  const { tint, scene } = unitLook(ref);
  return (
    <Shell place={ref.section.scene ? "areas" : "learn"} accounts={accounts}>
      <main className="guide" data-tint={tint}>
        <Link className="guide-back" href={unitHref(ref)}>
          <ArrowIcon size={22} />
          Voltar para a trilha
        </Link>
        <header className="guide-head">
          <MascotScene scene={scene} size={136} />
          <div>
            <h1>Guia: {unit.title}</h1>
            <p>As dicas, frases e palavras desta unidade, para ler antes ou rever depois.</p>
          </div>
        </header>
        {unit.lessons.map((lesson) => (
          <section key={lesson.id} className="guide-lesson" aria-labelledby={`guia-${lesson.id}`}>
            <h2 id={`guia-${lesson.id}`}>{lesson.title}</h2>
            <div className="guide-tip">
              <h3>{lesson.tip.title}</h3>
              <p>{lesson.tip.body}</p>
            </div>
            <h3>Frases</h3>
            <ul className="phrases">
              {lesson.sentences.map((sentence) => (
                <li key={sentence.target}>
                  <ListenButton text={sentence.target} />
                  <span>
                    <b lang={activeCourse.id}>{sentence.target}</b>
                    <span>{sentence.pt}</span>
                    {sentence.why && <small>{sentence.why}</small>}
                  </span>
                </li>
              ))}
            </ul>
            <h3>Palavras</h3>
            <Vocab words={lesson.words} />
            <Link className="button" href={`/licao/${lesson.id}`}>
              Fazer a lição “{lesson.title}”
            </Link>
          </section>
        ))}
      </main>
    </Shell>
  );
}
