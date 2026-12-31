"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { activeCourse, findTopic } from "@/courses";
import type { Block, Topic } from "@/courses/types";
import { buildTopic } from "@/lib/exercises";
import { finishLesson, lessonXp } from "@/lib/progress";
import { stopSpeaking } from "@/lib/speech";
import { updateProgress, useProgress } from "@/lib/store";
import { plural } from "./home";
import { ArrowIcon, CheckIcon } from "./icons";
import { Mascot, MascotScene } from "./mascot";
import { Player } from "./player";
import { Shell } from "./shell";
import { ListenButton } from "./vocab";

const GROUPS = [
  {
    kind: "grammar",
    title: "Gramática",
    text: "As regras que mais confundem quem fala português.",
  },
  {
    kind: "writing",
    title: "Escrita",
    text: "Acentos, letras, pontuação e mensagens, com ditado.",
  },
] as const;

export function GrammarScreen({ accounts }: { accounts: boolean }) {
  const done = useProgress()?.done ?? [];
  return (
    <Shell place="grammar" accounts={accounts}>
      <main className="page">
        <header className="page-head with-scene">
          <MascotScene scene="book" size={136} />
          <div>
            <h1>Gramática e escrita</h1>
            <p>Explicações curtas, com treino no fim. Siga a ordem ou vá direto à sua dúvida.</p>
          </div>
        </header>
        {GROUPS.map(({ kind, title, text }) => (
          <section key={kind} className="topic-group" aria-labelledby={`grupo-${kind}`}>
            <h2 id={`grupo-${kind}`}>{title}</h2>
            <p>{text}</p>
            <ul className="topics">
              {activeCourse.topics
                .filter((topic) => topic.kind === kind)
                .map((topic) => (
                  <li key={topic.id}>
                    <Link href={`/gramatica/${topic.id}`}>
                      <span>
                        <b>{topic.title}</b>
                        <span>{topic.summary}</span>
                      </span>
                      {done.includes(topic.id) ? (
                        <span className="topic-done">
                          <CheckIcon size={20} />
                          <span className="sr-only">Treino feito</span>
                        </span>
                      ) : (
                        <span className="topic-level">{topic.level}</span>
                      )}
                    </Link>
                  </li>
                ))}
            </ul>
          </section>
        ))}
      </main>
    </Shell>
  );
}

type Phase = { name: "read" } | { name: "play" } | { name: "result"; mistakes: number };

export function TopicScreen({ topicId, accounts }: { topicId: string; accounts: boolean }) {
  const topic = findTopic(activeCourse, topicId)!;
  const ready = useProgress() !== null;
  const [phase, setPhase] = useState<Phase>({ name: "read" });
  useEffect(() => stopSpeaking, []);

  if (phase.name === "play") {
    return (
      <TopicPlayer topic={topic} onDone={(mistakes) => setPhase({ name: "result", mistakes })} />
    );
  }

  if (phase.name === "result") {
    return (
      <div className="stage">
        <main className="stage-main result">
          <Mascot mood="cheer" size={170} />
          <h1>Treino feito</h1>
          <p>
            {phase.mistakes === 0
              ? "Nenhum erro."
              : `${plural(phase.mistakes, "erro", "erros")}, e tudo o que você errou volta na revisão.`}{" "}
            Você ganhou {lessonXp(phase.mistakes)} XP.
          </p>
        </main>
        <footer className="stage-foot">
          <div className="stage-foot-inner">
            <Link className="button" href="/gramatica">
              Voltar à gramática
            </Link>
          </div>
        </footer>
      </div>
    );
  }

  return (
    <Shell place="grammar" accounts={accounts}>
      <main
        className="page topic"
        data-tint={topic.kind === "writing" ? "bougainvillea" : "copper"}
      >
        <Link className="guide-back" href="/gramatica">
          <ArrowIcon size={22} />
          Gramática e escrita
        </Link>
        <header className="page-head">
          <h1>{topic.title}</h1>
          <p>{topic.summary}</p>
        </header>
        {topic.blocks.map((block, i) => (
          <BlockView key={i} block={block} />
        ))}
        <section className="topic-block">
          <h2>Exemplos</h2>
          <ul className="phrases">
            {topic.sentences.map((sentence) => (
              <li key={sentence.target}>
                <ListenButton text={sentence.target} />
                <span>
                  <b lang={activeCourse.id}>{sentence.target}</b>
                  <span>{sentence.pt}</span>
                </span>
              </li>
            ))}
          </ul>
        </section>
        <button
          type="button"
          className="button"
          disabled={!ready}
          onClick={() => {
            window.scrollTo(0, 0);
            setPhase({ name: "play" });
          }}
        >
          Treinar com 12 exercícios
        </button>
      </main>
    </Shell>
  );
}

function TopicPlayer({ topic, onDone }: { topic: Topic; onDone: (mistakes: number) => void }) {
  const [exercises] = useState(() => buildTopic(topic));
  return (
    <Player
      exercises={exercises}
      exitHref="/gramatica"
      onFinish={(mistakes) => {
        updateProgress((p) => finishLesson(p, topic.id, mistakes, Date.now()));
        onDone(mistakes);
      }}
    />
  );
}

function BlockView({ block }: { block: Block }) {
  return (
    <section className="topic-block">
      {block.title && <h2>{block.title}</h2>}
      {block.text && <p>{block.text}</p>}
      {block.table && (
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                {block.table.head.map((cell, i) => (
                  <th key={i} scope="col">
                    {cell || <span className="sr-only">Forma</span>}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.table.rows.map((row) => (
                <tr key={row.join()}>
                  {row.map((cell, i) =>
                    i === 0 ? (
                      <th key={i} scope="row">
                        {cell}
                      </th>
                    ) : (
                      <td key={i}>{cell}</td>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {block.model && (
        <div className="topic-model" lang={activeCourse.id}>
          {block.model.split("\n").map((line, i) => (
            <p key={i}>{line}</p>
          ))}
        </div>
      )}
    </section>
  );
}
