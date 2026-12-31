"use client";

import { useEffect, useState, type FormEvent } from "react";
import { authClient } from "@/lib/auth-client";
import { loadPendingCode, savePendingCode } from "@/lib/pending-code";
import { NAME_MAX } from "@/lib/people";
import { saveProfile } from "@/lib/people-client";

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
export async function attempt(call: () => Promise<{ error: unknown }>): Promise<string | null> {
  try {
    const { error } = await call();
    return error ? explain(error as Failure) : null;
  } catch (cause) {
    return explain(cause as Failure);
  }
}

type Way = "create" | "enter";

const WAYS: Record<Way, string> = { create: "Criar conta", enter: "Já tenho conta" };

/**
 * Criar conta e entrar são o mesmo passo no servidor: o código por e-mail abre a conta se ela não
 * existir. A diferença, para quem usa, é só o nome.
 */
export function SignIn({ start = "create" }: { start?: Way }) {
  // Este formulário só existe no navegador, depois que a sessão responde.
  const [resumed] = useState(loadPendingCode);
  const [way, setWay] = useState<Way>(start);
  const [name, setName] = useState(resumed?.name ?? "");
  const [email, setEmail] = useState("");
  const [sentTo, setSentTo] = useState(resumed?.email ?? null);
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState<string | null>(null);
  const [wait, setWait] = useState(() =>
    resumed ? Math.max(0, RESEND_WAIT - Math.floor((Date.now() - resumed.at) / 1000)) : 0,
  );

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
    savePendingCode({ email: to, at: Date.now(), ...(name.trim() && { name: name.trim() }) });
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
    if (!failure) {
      savePendingCode(null);
      // Quem já tinha nome na conta continua com ele. Se falhar, dá para pôr depois em Conta.
      if (name.trim()) void saveProfile({ name: name.trim(), onlyIfUnnamed: true });
    }
    setBusy(false);
    setProblem(failure);
  }

  if (!sentTo) {
    const creating = way === "create";
    return (
      <form
        className="account-form"
        onSubmit={(event) => {
          event.preventDefault();
          if (!busy) void send(email.trim().toLowerCase());
        }}
      >
        <div className="switch" role="group" aria-label="Criar conta ou entrar">
          {(Object.keys(WAYS) as Way[]).map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={way === option}
              onClick={() => {
                setWay(option);
                setProblem(null);
                if (option === "enter") setName("");
              }}
            >
              {WAYS[option]}
            </button>
          ))}
        </div>
        {creating && (
          <>
            <label htmlFor="name">Seu nome</label>
            <input
              id="name"
              className="field"
              required
              maxLength={NAME_MAX}
              autoComplete="given-name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              aria-describedby="name-note"
            />
          </>
        )}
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
          {busy ? "Enviando" : creating ? "Criar conta" : "Entrar"}
        </button>
        <p className="account-note" id="name-note">
          {creating
            ? "Enviamos um código por e-mail, sem senha. Seu nome, nível e XP aparecem para as outras contas; seu e-mail, nunca. Dá para se esconder quando quiser."
            : "Enviamos um código para o seu e-mail. Não há senha para lembrar."}
        </p>
      </form>
    );
  }

  return (
    <form className="account-form" onSubmit={enter}>
      <h2>Digite o código</h2>
      <p>
        Enviamos um código de 6 números para <b>{sentTo}</b>. Ele vale por 5 minutos, e você pode
        sair desta página para buscá-lo. Se não chegar, olhe o spam.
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
            savePendingCode(null);
            setEmail(sentTo);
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

export function Problem({ text }: { text: string | null }) {
  return (
    <p id="problem" className="problem" role="alert">
      {text}
    </p>
  );
}
