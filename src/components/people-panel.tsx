"use client";

import { useEffect, useState } from "react";
import type { Follow, Me, News, Person } from "@/lib/people";
import { ask, refreshMe } from "@/lib/people-client";
import { ConfettiIcon } from "./icons";
import { lessonTitle, PersonLink, whenDay } from "./profile-parts";

type List = "todas" | "following" | "followers";

const LISTS: { id: List; title: string }[] = [
  { id: "todas", title: "Todas" },
  { id: "following", title: "Seguindo" },
  { id: "followers", title: "Seguidores" },
];

const EMPTY: Record<List, string> = {
  todas: "Ainda não há outras contas. Convide alguém para estudar com você.",
  following: "Você ainda não segue ninguém. Procure em Todas.",
  followers: "Ninguém segue você ainda. Convide alguém para estudar com você.",
};

/** As outras contas cadastradas, com busca. Aceitar um seguidor muda `followers` e recarrega. */
export function PeoplePanel({ followers }: { followers: number }) {
  const [list, setList] = useState<List>("todas");
  const [search, setSearch] = useState("");
  const [people, setPeople] = useState<Person[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [again, setAgain] = useState(0);

  useEffect(() => {
    let old = false;
    // Espera a pessoa parar de digitar antes de procurar.
    const timer = setTimeout(
      async () => {
        const query = new URLSearchParams({ lista: list, nome: search.trim() });
        const { data } = await ask<{ people: Person[] }>(`/api/pessoas?${query}`);
        if (old) return;
        setFailed(!data);
        if (data) setPeople(data.people);
      },
      search ? 300 : 0,
    );
    return () => {
      old = true;
      clearTimeout(timer);
    };
  }, [list, search, again, followers]);

  return (
    <section className="panel" aria-labelledby="contas">
      <h2 id="contas">Quem estuda no Dale</h2>
      <div className="switch" role="group" aria-label="Quais contas mostrar">
        {LISTS.map(({ id, title }) => (
          <button
            key={id}
            type="button"
            aria-pressed={list === id}
            onClick={() => {
              if (id === list) return;
              setList(id);
              setPeople(null);
            }}
          >
            {title}
          </button>
        ))}
      </div>
      <label className="sr-only" htmlFor="search">
        Procurar pelo nome
      </label>
      <input
        id="search"
        className="field"
        type="search"
        placeholder="Procurar pelo nome"
        maxLength={40}
        value={search}
        onChange={(event) => setSearch(event.target.value)}
      />
      {failed ? (
        <div className="panel-note" role="alert">
          <p>Não foi possível carregar as contas.</p>
          <button type="button" className="text-button" onClick={() => setAgain(again + 1)}>
            Tentar de novo
          </button>
        </div>
      ) : people === null ? (
        <p className="panel-note">Carregando</p>
      ) : people.length === 0 ? (
        <p className="panel-note">
          {search.trim() ? `Nenhuma conta com “${search.trim()}” no nome.` : EMPTY[list]}
        </p>
      ) : (
        <ul className="people">
          {people.map((person) => (
            <li key={person.id}>
              <PersonLink person={person}>
                Nível {person.level}, {person.xp.toLocaleString("pt-BR")}&nbsp;XP
                {person.week > 0 && <small>{person.week} XP nesta semana</small>}
              </PersonLink>
              <FollowButton id={person.id} name={person.name} follow={person.follow} />
            </li>
          ))}
        </ul>
      )}
      <Invite />
    </section>
  );
}

const FOLLOW: Record<Follow, string> = {
  none: "Seguir",
  asked: "Pedido enviado",
  on: "Seguindo",
};

export function FollowButton({
  id,
  name,
  follow,
  wide = false,
}: {
  id: string;
  name: string;
  follow: Follow;
  wide?: boolean;
}) {
  const [state, setState] = useState(follow);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  async function toggle() {
    const next = state === "none" ? "asked" : "none";
    setBusy(true);
    const { failure } = await ask(`/api/pessoas/${id}`, { follow: next === "asked" });
    setBusy(false);
    setFailed(failure !== undefined);
    if (failure) return;
    setState(next);
    void refreshMe();
  }
  const action = {
    none: ` ${name}`,
    asked: `. Cancelar o pedido a ${name}`,
    on: `. Deixar de seguir ${name}`,
  };
  return (
    <button
      type="button"
      className={state === "none" ? "button" : "button button-white"}
      data-small={!wide}
      disabled={busy}
      onClick={() => void toggle()}
    >
      {failed ? "Tentar de novo" : FOLLOW[state]}
      <span className="sr-only">{action[state]}</span>
    </button>
  );
}

/** Pedidos para seguir: nada vale antes de a pessoa aceitar. */
export function RequestsPanel({ me }: { me: Me }) {
  const [busy, setBusy] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);
  if (me.requests.length === 0) return null;
  async function answer(id: string, accept: boolean) {
    setBusy(id);
    const { failure } = await ask(`/api/pessoas/${id}`, { accept });
    // Um pedido que sumiu foi cancelado por quem pediu; a lista nova já vem sem ele.
    setFailed(failure !== undefined && failure !== "not_found");
    await refreshMe();
    setBusy(null);
  }
  return (
    <section className="panel" aria-labelledby="pedidos">
      <h2 id="pedidos">Pedidos para seguir você</h2>
      <ul className="people">
        {me.requests.map((person) => (
          <li key={person.id}>
            <PersonLink person={person}>Nível {person.level}</PersonLink>
            <div className="answers">
              <button
                type="button"
                className="button"
                data-small="true"
                disabled={busy !== null}
                onClick={() => void answer(person.id, true)}
              >
                Aceitar
                <span className="sr-only"> {person.name}</span>
              </button>
              <button
                type="button"
                className="button button-white"
                data-small="true"
                disabled={busy !== null}
                onClick={() => void answer(person.id, false)}
              >
                Recusar
                <span className="sr-only"> {person.name}</span>
              </button>
            </div>
          </li>
        ))}
      </ul>
      {failed && (
        <p className="problem" role="alert">
          Não foi possível responder. Tente de novo.
        </p>
      )}
    </section>
  );
}

function Invite() {
  const [copied, setCopied] = useState(false);
  async function invite() {
    const url = location.origin;
    const text = "Estou estudando espanhol no Dale. Vem comigo:";
    try {
      if (navigator.share) await navigator.share({ title: "Dale", text, url });
      else {
        await navigator.clipboard.writeText(`${text} ${url}`);
        setCopied(true);
      }
    } catch {
      // Fechou a janela de compartilhar, ou o navegador não deixou copiar.
    }
  }
  return (
    <button type="button" className="button button-white" onClick={() => void invite()}>
      <span role="status">{copied ? "Convite copiado" : "Convidar alguém"}</span>
    </button>
  );
}

export function NewsPanel({ me, now }: { me: Me; now: number }) {
  const cheers = me.cheers.filter((item) => lessonTitle(item.lesson));
  const news = me.news.filter((item) => lessonTitle(item.lesson));
  if (cheers.length + news.length === 0) return null;
  return (
    <section className="panel" aria-labelledby="novidades">
      <h2 id="novidades">Novidades</h2>
      <ul className="people">
        {cheers.map(({ person, lesson }) => (
          <li key={`${person.id}-${lesson}`}>
            <PersonLink person={person}>Comemorou sua lição “{lessonTitle(lesson)}”</PersonLink>
          </li>
        ))}
        {news.map((item) => (
          <NewsItem key={`${item.person.id}-${item.lesson}`} item={item} now={now} />
        ))}
      </ul>
    </section>
  );
}

function NewsItem({ item, now }: { item: News; now: number }) {
  const { person, lesson, day } = item;
  const [cheered, setCheered] = useState(item.cheered);
  const [busy, setBusy] = useState(false);
  const others = item.cheers - (item.cheered ? 1 : 0);
  async function celebrate() {
    setBusy(true);
    const { failure } = await ask(`/api/pessoas/${person.id}`, { cheer: lesson });
    setBusy(false);
    if (!failure) setCheered(true);
  }
  return (
    <li className="news">
      <PersonLink person={person}>
        Fez a lição “{lessonTitle(lesson)}” {whenDay(day, now)}
      </PersonLink>
      <button
        type="button"
        className="button button-white"
        data-small="true"
        disabled={busy || cheered}
        onClick={() => void celebrate()}
      >
        <ConfettiIcon size={22} />
        {!cheered
          ? "Comemorar"
          : others > 0
            ? `Você e mais ${others} comemoraram`
            : "Você comemorou"}
      </button>
    </li>
  );
}
