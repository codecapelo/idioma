"use client";

import { useState } from "react";
import { createAuthClient } from "@neon/auth/next";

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
