"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { useAccount } from "@/lib/auth-client";
import { dueCount, INFINITE_HEARTS, PRACTICE_XP } from "@/lib/progress";
import { useProgress } from "@/lib/store";
import { useNow } from "@/lib/use-now";
import { plural } from "./home";
import { CardsIcon, HeadphonesIcon, MicIcon, PenIcon } from "./icons";
import { Mascot } from "./mascot";
import { Shell, useLessonsHref } from "./shell";

export function PracticeHub({ accounts, speech }: { accounts: boolean; speech: boolean }) {
  const progress = useProgress();
  const now = useNow();
  const { user, pending } = useAccount();
  const lessonsHref = useLessonsHref(accounts);
  const due = progress ? dueCount(progress, now) : 0;
  const started = progress !== null && Object.keys(progress.items).length > 0;
  return (
    <Shell place="practice" accounts={accounts}>
      <main className="page">
        <h1 className="sr-only">Praticar</h1>
        <section className="review-hero">
          <div>
            <h2>Revisão de hoje</h2>
            <p>
              {due > 0
                ? `${plural(due, "item está", "itens estão")} na hora de rever.`
                : started
                  ? INFINITE_HEARTS
                    ? "Tudo em dia. Rever mesmo assim ajuda a fixar."
                    : "Tudo em dia. Rever mesmo assim devolve uma vida."
                  : "Faça uma lição e o que você aprender aparece aqui."}
            </p>
            {started ? (
              <Link className="button button-white" href="/praticar/revisao">
                Revisar e ganhar {PRACTICE_XP} XP
              </Link>
            ) : (
              <Link className="button button-white" href={lessonsHref}>
                Ver as lições
              </Link>
            )}
          </div>
          <Mascot mood={due > 0 ? "calm" : "cheer"} size={150} />
        </section>

        <h2 className="hub-title">Treinar uma coisa só</h2>
        <ul className="hub">
          {speech && (
            <HubItem
              href={user || pending ? "/praticar/fala" : "/conta"}
              tint="copper"
              icon={<MicIcon size={44} />}
              title="Fala"
              text={
                user || pending
                  ? "Repita as frases e veja quais palavras saíram claras."
                  : "Entre na sua conta para treinar a pronúncia."
              }
            />
          )}
          <HubItem
            href="/praticar/escuta"
            tint="tomato"
            icon={<HeadphonesIcon size={44} />}
            title="Escuta"
            text="Uma sessão só de áudio, para montar e escrever o que ouvir."
          />
          <HubItem
            href="/praticar/escrita"
            tint="bougainvillea"
            icon={<PenIcon size={44} />}
            title="Escrita"
            text="Escreva em espanhol as frases que você já viu."
          />
          <HubItem
            href="/praticar/palavras"
            tint="cobalt"
            icon={<CardsIcon size={44} />}
            title="Palavras"
            text="Seu vocabulário até aqui, com áudio."
          />
        </ul>
      </main>
    </Shell>
  );
}

function HubItem({
  href,
  tint,
  icon,
  title,
  text,
}: {
  href: string;
  tint: string;
  icon: ReactNode;
  title: string;
  text: string;
}) {
  return (
    <li>
      <Link href={href} data-tint={tint}>
        <span>
          <b>{title}</b>
          <span>{text}</span>
        </span>
        {icon}
      </Link>
    </li>
  );
}
