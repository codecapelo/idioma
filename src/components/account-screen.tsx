"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { authClient, useAccount } from "@/lib/auth-client";
import { NAME_MAX, TINTS, type Me, type Tint } from "@/lib/people";
import { saveProfile, useMe } from "@/lib/people-client";
import { totalXp } from "@/lib/progress";
import { resetProgress, useProgress } from "@/lib/store";
import { syncNow, useSyncStatus, type SyncStatus } from "@/lib/sync";
import { ArrowIcon } from "./icons";
import { Mascot } from "./mascot";
import { Avatar } from "./profile-parts";
import { Shell } from "./shell";
import { attempt, Problem, SignIn } from "./sign-in";

export function AccountScreen() {
  const { user, pending } = useAccount();
  return (
    <Shell place="profile" accounts>
      <main className="account" aria-busy={pending}>
        {!user && <Mascot size={150} />}
        {pending ? null : user ? (
          <>
            <Link className="guide-back" href="/perfil">
              <ArrowIcon size={22} />
              Seu perfil
            </Link>
            <EditProfile userId={user.id} />
            <Account userId={user.id} email={user.email} />
          </>
        ) : (
          <>
            <div className="gate-head">
              <h1>Leve seu progresso com você</h1>
              <p>Continue em qualquer aparelho. O que você já fez aqui vai junto.</p>
            </div>
            <SignIn />
          </>
        )}
      </main>
    </Shell>
  );
}

const statusText: Record<SyncStatus, string> = {
  saving: "Salvando",
  saved: "Progresso salvo na sua conta.",
  failed: "Sem conexão com a conta. Seu progresso está neste aparelho e sobe sozinho depois.",
  expired: "Sua sessão terminou. Saia e entre de novo para voltar a salvar.",
};

function EditProfile({ userId }: { userId: string }) {
  const { me, failure } = useMe(userId);
  if (me) return <ProfileForm key={me.id} me={me} />;
  return failure ? (
    <p className="problem">Não foi possível carregar seu perfil. Recarregue a página.</p>
  ) : (
    <p className="account-note">Carregando seu perfil</p>
  );
}

const TINT_NAMES: Record<Tint, string> = {
  cobalt: "Azul",
  tomato: "Vermelho",
  copper: "Verde",
  bougainvillea: "Rosa",
  yolk: "Amarelo",
  ink: "Marinho",
};

function ProfileForm({ me }: { me: Me }) {
  const [name, setName] = useState(me.named ? me.name : "");
  const [tint, setTint] = useState(me.tint);
  const [visible, setVisible] = useState(me.visible);
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState<{ text: string; bad: boolean } | null>(null);

  async function save(event: FormEvent) {
    event.preventDefault();
    if (busy) return;
    setBusy(true);
    const typed = name.trim();
    const failure = await saveProfile({ tint, visible, ...(typed && { name: typed }) });
    setBusy(false);
    setNote(
      failure === null
        ? { text: "Perfil salvo.", bad: false }
        : failure === "bad_name"
          ? { text: "Use um nome com letras, de até 30 caracteres e sem @.", bad: true }
          : { text: "Não foi possível salvar. Confira a conexão e tente de novo.", bad: true },
    );
  }

  return (
    <form className="account-form" onSubmit={save}>
      <h1>Seu perfil</h1>
      <label htmlFor="profile-name">Nome</label>
      <input
        id="profile-name"
        className="field"
        maxLength={NAME_MAX}
        autoComplete="given-name"
        placeholder={me.name}
        value={name}
        onChange={(event) => setName(event.target.value)}
      />
      <fieldset className="tints">
        <legend>Cor</legend>
        {TINTS.map((option) => (
          <label key={option}>
            <input
              type="radio"
              name="tint"
              value={option}
              checked={tint === option}
              onChange={() => setTint(option)}
            />
            <Avatar tint={option} size={52} />
            <span className="sr-only">{TINT_NAMES[option]}</span>
          </label>
        ))}
      </fieldset>
      <label className="check">
        <input
          type="checkbox"
          checked={visible}
          onChange={(event) => setVisible(event.target.checked)}
        />
        <span>
          Aparecer para as outras contas
          <small>Elas veem seu nome, nível, XP e conquistas. Seu e-mail nunca aparece.</small>
        </span>
      </label>
      {note && (
        <p className={note.bad ? "problem" : undefined} role="status">
          {note.text}
        </p>
      )}
      <button className="button" disabled={busy}>
        {busy ? "Salvando" : "Salvar perfil"}
      </button>
    </form>
  );
}

function Account({ userId, email }: { userId: string; email: string }) {
  const status = useSyncStatus();
  const progress = useProgress();
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState<string | null>(null);
  const [unsaved, setUnsaved] = useState(false);

  async function leave(force: boolean) {
    setBusy(true);
    setProblem(null);
    if (!force && (await syncNow(userId)) !== "saved") {
      setBusy(false);
      setUnsaved(true);
      return;
    }
    const failure = await attempt(() => authClient.signOut());
    setBusy(false);
    if (failure) setProblem(failure);
    else resetProgress();
  }

  return (
    <div className="account-form">
      <h2>Sua conta</h2>
      <p>
        Você entrou como <b>{email}</b>
        {progress && ` e tem ${totalXp(progress)} XP`}.
      </p>
      <p role="status">{statusText[status]}</p>
      {unsaved ? (
        <>
          <p className="problem">
            O que você fez por último ainda não foi salvo na conta. Se sair agora, isso se perde.
          </p>
          <button
            type="button"
            className="button"
            disabled={busy}
            onClick={() => void leave(false)}
          >
            Tentar salvar e sair
          </button>
          <button
            type="button"
            className="button button-white"
            disabled={busy}
            onClick={() => void leave(true)}
          >
            Sair sem salvar
          </button>
        </>
      ) : (
        <>
          <Problem text={problem} />
          <button
            type="button"
            className="button button-white"
            disabled={busy}
            onClick={() => void leave(false)}
          >
            {busy ? "Saindo" : "Sair da conta"}
          </button>
          <p className="account-note">
            Ao sair, as lições deste aparelho são limpas. Elas voltam quando você entrar de novo.
          </p>
        </>
      )}
    </div>
  );
}
