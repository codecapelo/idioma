"use client";

import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import { useAccount } from "@/lib/auth-client";
import type { Card, Follow, Tint } from "@/lib/people";
import { ask, useMe, type Failure } from "@/lib/people-client";
import { summarize, weeklyXp } from "@/lib/profile";
import { totalXp } from "@/lib/progress";
import { useProgress } from "@/lib/store";
import { useNow } from "@/lib/use-now";
import { Avatar } from "./avatar";
import { plural } from "./home";
import { ArrowIcon } from "./icons";
import { Mascot } from "./mascot";
import { FollowButton, NewsPanel, PeoplePanel, RequestsPanel } from "./people-panel";
import { Figures, LevelCard, Medals } from "./profile-parts";
import { Shell, useLessonsHref } from "./shell";

const since = (iso: string) =>
  new Date(iso).toLocaleDateString("pt-BR", { month: "long", year: "numeric" });

function Head({
  name,
  tint,
  since: joined,
  follows,
  children,
}: {
  name: string;
  tint: Tint;
  since?: string;
  follows?: { following: number; followers: number };
  children?: ReactNode;
}) {
  return (
    <header className="profile-head">
      <Avatar tint={tint} size={112} />
      <div>
        <h1>{name}</h1>
        {joined && <p>Por aqui desde {since(joined)}</p>}
        {follows && (
          <p className="profile-follows">
            Segue {follows.following}, tem {plural(follows.followers, "seguidor", "seguidores")}
          </p>
        )}
      </div>
      {children}
    </header>
  );
}

/** O próprio perfil. Os números saem do aparelho, então valem mesmo sem conta ou sem rede. */
export function ProfileScreen({ accounts }: { accounts: boolean }) {
  const progress = useProgress();
  const now = useNow();
  const { user } = useAccount();
  const { me, failure } = useMe(accounts ? (user?.id ?? null) : null, true);
  const lessonsHref = useLessonsHref(accounts);
  if (!progress) {
    return (
      <Shell place="profile" accounts={accounts}>
        <main className="profile" aria-busy="true" />
      </Shell>
    );
  }
  const stats = summarize(progress, now);
  const xp = totalXp(progress);
  const weeks = weeklyXp(progress, now);
  return (
    <Shell place="profile" accounts={accounts}>
      <main className="profile">
        <div className="profile-main">
          <Head
            name={me?.name ?? (user ? "Seu perfil" : "Visitante")}
            tint={me?.tint ?? "cobalt"}
            since={me?.since}
            follows={me ?? undefined}
          >
            {accounts && (
              <Link className="button button-white" href="/conta">
                {user ? (me && !me.named ? "Escolher um nome" : "Editar perfil") : "Criar conta"}
              </Link>
            )}
          </Head>
          <LevelCard
            stats={stats}
            action={
              <Link className="button" href={lessonsHref}>
                Continuar as lições
              </Link>
            }
          />
          <Figures
            stats={stats}
            xp={xp}
            weeks={weeks}
            podiums={me?.podiums ?? null}
            now={now}
            mine
          />
          <Medals stats={stats} xp={xp} weeks={weeks} now={now} />
        </div>
        {accounts && (
          <aside className="profile-side" aria-label="Outras contas">
            {me && <RequestsPanel me={me} />}
            {me && <NewsPanel me={me} now={now} />}
            {user && failure === "signed_out" ? (
              <section className="panel">
                <h2>Sua sessão terminou</h2>
                <p>Saia e entre de novo em Conta para ver as outras pessoas.</p>
                <Link className="button button-white" href="/conta">
                  Abrir Conta
                </Link>
              </section>
            ) : user ? (
              <PeoplePanel followers={me?.followers ?? 0} />
            ) : (
              <section className="panel">
                <h2>Estude com outras pessoas</h2>
                <p>
                  Com uma conta você vê quem mais está aprendendo, segue amigos e comemora as lições
                  deles.
                </p>
                <Link className="button" href="/conta">
                  Criar conta ou entrar
                </Link>
              </section>
            )}
          </aside>
        )}
      </main>
    </Shell>
  );
}

type Other = Card & { follow: Follow; me: boolean };

const PROBLEMS: Partial<Record<Failure, [string, string]>> = {
  not_found: ["Conta não encontrada", "Ela pode ter saído do Dale ou preferido não aparecer."],
  signed_out: ["Entre para ver esta conta", "Só quem tem conta vê o perfil das outras pessoas."],
};

/** O perfil de outra conta. */
export function PersonScreen({ id }: { id: string }) {
  const now = useNow();
  const { user, pending } = useAccount();
  const userId = user?.id;
  const [state, setState] = useState<{ person?: Other; failure?: Failure }>({});

  useEffect(() => {
    if (pending) return;
    let old = false;
    void ask<{ person: Other }>(`/api/pessoas/${encodeURIComponent(id)}`).then((result) => {
      if (!old) setState({ person: result.data?.person, failure: result.failure });
    });
    return () => {
      old = true;
    };
  }, [id, userId, pending]);

  const { person, failure } = state;
  if (failure) {
    const [title, text] = PROBLEMS[failure] ?? [
      "Não foi possível abrir esta conta",
      "Confira a conexão e recarregue a página.",
    ];
    return (
      <Shell place="profile" accounts>
        <main className="notice">
          <Mascot mood="sad" size={150} />
          <h1>{title}</h1>
          <p>{text}</p>
          <div className="notice-actions">
            {failure === "signed_out" && (
              <Link className="button" href="/conta">
                Entrar
              </Link>
            )}
            <Link className="button button-white" href="/perfil">
              Ir para o seu perfil
            </Link>
          </div>
        </main>
      </Shell>
    );
  }
  return (
    <Shell place="profile" accounts>
      <main className="profile" aria-busy={!person}>
        {person && (
          <div className="profile-main">
            <Link className="guide-back" href="/perfil">
              <ArrowIcon size={22} />
              Seu perfil
            </Link>
            <Head name={person.name} tint={person.tint} since={person.since} follows={person}>
              {!person.me && (
                <FollowButton id={person.id} name={person.name} follow={person.follow} wide />
              )}
            </Head>
            <LevelCard stats={person.stats} />
            <Figures
              stats={person.stats}
              xp={person.xp}
              weeks={person.weeks}
              podiums={person.podiums}
              now={now}
            />
            <Medals stats={person.stats} xp={person.xp} weeks={person.weeks} now={now} />
          </div>
        )}
      </main>
    </Shell>
  );
}
