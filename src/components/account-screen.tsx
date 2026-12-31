"use client";

import { useEffect, useState, type FormEvent } from "react";
import { authClient } from "@/lib/auth-client";
import { totalXp } from "@/lib/progress";
import { resetProgress, useProgress } from "@/lib/store";
import { syncNow, useSyncStatus, type SyncStatus } from "@/lib/sync";
import { Mascot } from "./mascot";
import { Shell } from "./shell";

const RESEND_WAIT = 30;

const messages: Record<string, string> = {
  INVALID_OTP: "Esse código não confere. Use o do e-mail mais recente.",
  OTP_EXPIRED: "Esse código venceu. Peça outro.",
  TOO_MANY_ATTEMPTS: "Foram tentativas demais com esse código. Peça outro.",
  INVALID_EMAIL: "Confira o endereço de e-mail.",
};

/** O código original do servidor vem em `error.code`; o de fora é uma tradução genérica. */
type Failure = { status?: number; error?: { code?: string } };

function explain(error: Failure | null | undefined): string {
  const known = messages[error?.error?.code ?? ""];
  if (known) return known;
  if (error?.status === 429) return "Foram pedidos demais. Espere um minuto e tente de novo.";
  return "Não foi possível falar com o servidor. Confira a conexão e tente de novo.";
}

/** Falhas de rede chegam como exceção; as do servidor, em `error`. */
async function attempt(call: () => Promise<{ error: unknown }>): Promise<string | null> {
  try {
    const { error } = await call();
    return error ? explain(error as Failure) : null;
  } catch (cause) {
    return explain(cause as Failure);
  }
}

export function AccountScreen() {
  const { data, isPending } = authClient.useSession();
  return (
    <Shell place="account" accounts>
      <main className="account" aria-busy={isPending}>
        <Mascot mood={data ? "cheer" : "calm"} size={150} />
        {isPending ? null : data ? (
          <Account userId={data.user.id} email={data.user.email} />
        ) : (
          <SignIn />
        )}
      </main>
    </Shell>
  );
}

function SignIn() {
  const [email, setEmail] = useState("");
  const [sentTo, setSentTo] = useState<string | null>(null);
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState<string | null>(null);
  const [wait, setWait] = useState(0);

  useEffect(() => {
    if (wait === 0) return;
    const timer = setTimeout(() => setWait(wait - 1), 1000);
    return () => clearTimeout(timer);
  }, [wait]);

  async function send(to: string) {
    setBusy(true);
    setProblem(null);
    const failure = await attempt(() =>
      authClient.emailOtp.sendVerificationOtp({ email: to, type: "sign-in" }),
    );
    setBusy(false);
    setProblem(failure);
    if (failure) return;
    setSentTo(to);
    setCode("");
    setWait(RESEND_WAIT);
  }

  async function enter(event: FormEvent) {
    event.preventDefault();
    if (!sentTo || busy) return;
    setBusy(true);
    setProblem(null);
    const failure = await attempt(() =>
      authClient.signIn.emailOtp({ email: sentTo, otp: code.replace(/\s/g, "") }),
    );
    setBusy(false);
    setProblem(failure);
  }

  if (!sentTo) {
    return (
      <form
        className="account-form"
        onSubmit={(event) => {
          event.preventDefault();
          if (!busy) void send(email.trim().toLowerCase());
        }}
      >
        <h1>Leve seu progresso com você</h1>
        <p>
          Entre com seu e-mail para continuar em qualquer aparelho. O que você já fez aqui vai
          junto, e não há senha para lembrar.
        </p>
        <label htmlFor="email">E-mail</label>
        <input
          id="email"
          className="field"
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          aria-describedby="problem"
        />
        <Problem text={problem} />
        <button className="button" disabled={busy}>
          {busy ? "Enviando" : "Enviar código"}
        </button>
      </form>
    );
  }

  return (
    <form className="account-form" onSubmit={enter}>
      <h1>Digite o código</h1>
      <p>
        Enviamos um código de 6 números para <b>{sentTo}</b>. Se não chegar em um minuto, olhe o
        spam.
      </p>
      <label htmlFor="code">Código</label>
      <input
        id="code"
        className="field code"
        inputMode="numeric"
        autoComplete="one-time-code"
        pattern="\s*(\d\s*){6}"
        title="6 números"
        maxLength={12}
        required
        autoFocus
        value={code}
        onChange={(event) => setCode(event.target.value)}
        aria-describedby="problem"
      />
      <Problem text={problem} />
      <button className="button" disabled={busy}>
        {busy ? "Entrando" : "Entrar"}
      </button>
      <div className="account-links">
        <button
          type="button"
          className="text-button"
          disabled={busy || wait > 0}
          onClick={() => void send(sentTo)}
        >
          {wait > 0 ? `Reenviar em ${wait} s` : "Reenviar código"}
        </button>
        <button
          type="button"
          className="text-button"
          onClick={() => {
            setSentTo(null);
            setProblem(null);
          }}
        >
          Usar outro e-mail
        </button>
      </div>
    </form>
  );
}

function Problem({ text }: { text: string | null }) {
  return (
    <p id="problem" className="problem" role="alert">
      {text}
    </p>
  );
}

const statusText: Record<SyncStatus, string> = {
  saving: "Salvando",
  saved: "Progresso salvo na sua conta.",
  failed: "Sem conexão com a conta. Seu progresso está neste aparelho e sobe sozinho depois.",
  expired: "Sua sessão terminou. Saia e entre de novo para voltar a salvar.",
};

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
      <h1>Sua conta</h1>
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
