"use client";

import { useState } from "react";
import { createAuthClient } from "@neon/auth/next";
import { useOwner } from "./store";

export const authClient = createAuthClient();

/**
 * Quem está na conta. A sessão é conferida de novo sempre que a janela volta ao foco, e a
 * biblioteca avisa `isPending` a cada vez. Aqui `pending` vale só até a primeira resposta:
 * quem sai para ler o e-mail e volta encontra a tela como deixou.
 */
export function useAccount() {
  const { data, isPending } = authClient.useSession();
  const [settled, setSettled] = useState(false);
  if (!isPending && !settled) setSettled(true);
  return { user: data?.user ?? null, pending: isPending && !settled };
}

/**
 * Se dá para abrir o que pede conta. O aparelho que já é de uma conta não espera o servidor
 * responder, e continua funcionando sem conexão.
 */
export function useAccess(accounts: boolean): "open" | "closed" | "waiting" {
  const { user, pending } = useAccount();
  const owner = useOwner();
  if (!accounts || user || owner) return "open";
  return pending || owner === undefined ? "waiting" : "closed";
}
