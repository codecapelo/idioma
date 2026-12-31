"use client";

import Link from "next/link";
import { activeCourse, lessonIds } from "@/courses";
import type { Section } from "@/courses/types";
import { currentLessonId } from "@/lib/progress";
import { useProgress } from "@/lib/store";
import { MascotScene } from "./mascot";
import { Shell } from "./shell";
import { sectionLook } from "./unit-look";
import { ListenButton } from "./vocab";

export function SectionsScreen({
  kind,
  accounts,
}: {
  kind: "sections" | "areas";
  accounts: boolean;
}) {
  const areas = kind === "areas";
  const list = areas ? activeCourse.areas : activeCourse.sections;
  const progress = useProgress();
  const done = progress?.done ?? [];
  const next = progress && currentLessonId(progress, lessonIds(list));
  return (
    <Shell place={areas ? "areas" : "learn"} accounts={accounts}>
      <main className="page">
        <header className="page-head">
          <h1>{areas ? "Áreas" : "Seções"}</h1>
          <p>
            {areas
              ? "Espanhol para o seu trabalho. Pode começar por aqui ou intercalar com a trilha."
              : "Do primeiro oi até conversar sobre qualquer assunto. Todas estão abertas: comece pela que combina com o seu nível."}
          </p>
        </header>
        <ol className="sections">
          {list.map((section, i) => (
            <SectionCard
              key={section.id}
              section={section}
              number={areas ? null : i + 1}
              done={done}
              here={!areas && next !== undefined && lessonIds([section]).includes(next ?? "")}
            />
          ))}
        </ol>
      </main>
    </Shell>
  );
}

function SectionCard({
  section,
  number,
  done,
  here,
}: {
  section: Section;
  number: number | null;
  done: string[];
  here: boolean;
}) {
  const ids = lessonIds([section]);
  const count = ids.filter((id) => done.includes(id)).length;
  const { tint, scene } = sectionLook(section);
  const action = count === ids.length ? "Rever" : count > 0 || here ? "Continuar" : "Começar";
  return (
    <li className="section-card" data-tint={tint} data-here={here}>
      <div className="section-info">
        <h2>
          {number !== null && `${number}. `}
          {section.title}
        </h2>
        <p>
          Nível {section.level}, {section.units.length} unidades
        </p>
        <progress
          max={ids.length}
          value={count}
          aria-label={`${count} de ${ids.length} lições feitas`}
        />
        <Link className="button" href={`/secao/${section.id}`}>
          {action}
          <span className="sr-only">: {section.title}</span>
        </Link>
      </div>
      <figure className="section-scene">
        <blockquote>
          <p lang={activeCourse.id}>
            <ListenButton text={section.goal} />
            {section.goal}
          </p>
          <p>{section.goalPt}</p>
        </blockquote>
        <MascotScene scene={scene} size={132} />
      </figure>
    </li>
  );
}
