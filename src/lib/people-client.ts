"use client";

import { useEffect, useSyncExternalStore } from "react";
import type { Me, Tint } from "./people";

export type Failure = "signed_out" | "not_found" | "bad_name" | "failed";
export type Result<T> = { data: T; failure?: undefined } | { data?: undefined; failure: Failure };

/** Pede ao servidor do app. Falhas viram um motivo que a tela sabe explicar. */
export async function ask<T>(path: string, body?: object): Promise<Result<T>> {
  try {
    const response = await fetch(
      path,
      body && {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(body),
      },
    );
    const data = await response.json();
    if (response.ok) return { data };
    if (response.status === 401) return { failure: "signed_out" };
    if (data.error === "not_found" || data.error === "bad_name") return { failure: data.error };
  } catch {
    // Sem rede ou resposta ilegível.
  }
  return { failure: "failed" };
}

type State = { me: Me | null; failure: Failure | null };

const empty: State = { me: null, failure: null };
let state = empty;
/** De quem é o que está em `state`. */
let owner: string | null = null;
let readAt = 0;
const STALE = 60_000;
const listeners = new Set<() => void>();

function set(next: State) {
  state = next;
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export async function refreshMe() {
  const asked = owner;
  readAt = Date.now();
  const { data, failure } = await ask<{ me: Me }>("/api/perfil");
  // Quem saiu ou trocou de conta no meio não vê o perfil da outra.
  if (asked !== owner) return;
  set(data ? { me: data.me, failure: null } : { me: state.me, failure });
}

/**
 * O perfil da conta, como o servidor vê. Fica guardado enquanto a pessoa navega; `fresh` pede de
 * novo mesmo se acabou de chegar.
 */
export function useMe(userId: string | null, fresh = false): State {
  const current = useSyncExternalStore(
    subscribe,
    () => state,
    () => empty,
  );
  useEffect(() => {
    if (owner !== userId) {
      owner = userId;
      readAt = 0;
      set(empty);
    }
    if (userId && (fresh || Date.now() - readAt > STALE)) void refreshMe();
  }, [userId, fresh]);
  return userId ? current : empty;
}

export async function saveProfile(change: {
  name?: string;
  onlyIfUnnamed?: boolean;
  tint?: Tint;
  visible?: boolean;
}): Promise<Failure | null> {
  const { data, failure } = await ask<{ me: Me }>("/api/perfil", change);
  if (data) set({ me: data.me, failure: null });
  return failure ?? null;
}
