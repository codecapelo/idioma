"use client";

import Link from "next/link";
import { activeCourse, listLessons } from "@/courses";
import { useProgress } from "@/lib/store";
import { LevelWall } from "./levels";
import { MascotScene } from "./mascot";
import { SignIn } from "./sign-in";

const lessons = listLessons(activeCourse).length;

/** A porta de entrada de quem ainda não tem conta. */
export function Landing() {
  const started = (useProgress()?.done.length ?? 0) > 0;
  return (
    <main className="landing">
      <header className="landing-top">
        <span className="landing-mark">Dale</span>
      </header>
      <div className="landing-main">
        <section className="landing-pitch">
          <MascotScene scene="wave" size={210} />
          <h1>Espanhol para quem já fala português</h1>
          <p>
            Lições curtas que vão direto ao que confunde: acento, falso amigo e verbo que muda. São{" "}
            {lessons} lições com áudio, do primeiro “hola” ao C2.
          </p>
          <Link className="button button-white" href={`/secao/${activeCourse.sections[0].id}`}>
            {started ? "Continuar a seção 1 sem conta" : "Experimentar a seção 1 sem conta"}
          </Link>
        </section>
        <section className="landing-form" aria-label="Sua conta">
          <SignIn />
        </section>
      </div>
      <section className="landing-levels">
        <h2>Os seis níveis</h2>
        <p>A escala é a europeia. Toque num nível para ver o que dá para fazer nele.</p>
        <LevelWall />
      </section>
    </main>
  );
}
