"use client";

import Link from "next/link";
import { useEffect } from "react";
import { activeCourse, listLessons } from "@/courses";
import { stopSpeaking } from "@/lib/speech";
import { useProgress } from "@/lib/store";
import { plural } from "./home";
import { ArrowIcon } from "./icons";
import { Shell } from "./shell";
import { Vocab } from "./vocab";

const lessons = listLessons(activeCourse).map((ref) => ref.lesson);

export function WordsScreen({ accounts }: { accounts: boolean }) {
  const progress = useProgress();
  useEffect(() => stopSpeaking, []);
  const known = lessons.filter((lesson) => progress?.done.includes(lesson.id));
  const total = known.reduce((sum, lesson) => sum + lesson.words.length, 0);
  return (
    <Shell place="practice" accounts={accounts}>
      <main className="page" aria-busy={progress === null}>
        <Link className="guide-back" href="/praticar">
          <ArrowIcon size={22} />
          Praticar
        </Link>
        <header className="page-head">
          <h1>Suas palavras</h1>
          {progress && (
            <p>
              {total > 0
                ? `${plural(total, "palavra", "palavras")} de ${plural(known.length, "lição", "lições")}.`
                : "Ainda não há palavras aqui. Elas chegam quando você termina uma lição."}
            </p>
          )}
        </header>
        {known.map((lesson) => (
          <section key={lesson.id} className="topic-block">
            <h2>{lesson.title}</h2>
            <Vocab words={lesson.words} />
          </section>
        ))}
      </main>
    </Shell>
  );
}
