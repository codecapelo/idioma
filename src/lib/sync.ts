"use client";

import { useSyncExternalStore } from "react";
import { activeCourse } from "@/courses";
import { readProgress } from "./progress";
import { claimProgress, getProgress, onEdit, receiveProgress } from "./store";

/** `expired`: a sessão acabou no servidor e é preciso entrar de novo. */
export type SyncStatus = "saving" | "saved" | "failed" | "expired";

const EDIT_DELAY = 1200;
const RETRY_DELAY = 20_000;
/** Limite dos navegadores para um envio que sobrevive ao fechar da página. */
const KEEPALIVE_LIMIT = 60_000;

let status: SyncStatus = "saving";
/** Conta os envios: um antigo que termina tarde não pode desmentir o mais novo. */
let latest = 0;
const listeners = new Set<() => void>();

function setStatus(next: SyncStatus) {
  if (next === status) return;
  status = next;
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function useSyncStatus(): SyncStatus {
  return useSyncExternalStore(
    subscribe,
    () => status,
    () => "saving",
  );
}

/** Envia o progresso, recebe o da conta já fundido e devolve como ficou. */
export async function syncNow(userId: string): Promise<SyncStatus> {
  const turn = ++latest;
  setStatus("saving");
  let next: SyncStatus = "failed";
  try {
    const body = JSON.stringify({ course: activeCourse.id, progress: getProgress() });
    const response = await fetch("/api/progress", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body,
      keepalive: body.length < KEEPALIVE_LIMIT,
    });
    if (response.ok) {
      const remote = readProgress((await response.json()).progress, "servidor", Date.now());
      if (remote) {
        receiveProgress(userId, remote);
        next = "saved";
      }
    } else if (response.status === 401) {
      next = "expired";
    }
  } catch {
    // Sem rede: o progresso continua no aparelho e sobe depois.
  }
  if (turn === latest) setStatus(next);
  return next;
}

/** Mantém a conta em dia enquanto o app está aberto. Devolve como parar. */
export function startSync(userId: string): () => void {
  let timer: ReturnType<typeof setTimeout> | undefined;
  let running = false;
  let pending = false;
  let stopped = false;

  async function run() {
    clearTimeout(timer);
    timer = undefined;
    if (stopped) return;
    if (running) {
      pending = true;
      return;
    }
    running = true;
    const result = await syncNow(userId);
    running = false;
    if (stopped) return;
    if (pending) {
      pending = false;
      schedule(EDIT_DELAY);
    } else if (result === "failed") {
      schedule(RETRY_DELAY);
    }
  }

  function schedule(delay: number) {
    clearTimeout(timer);
    timer = setTimeout(run, delay);
  }

  function onVisibility() {
    // Ao voltar, busca o que outro aparelho fez; ao sair, envia o que faltava.
    if (document.visibilityState === "visible" || timer !== undefined) void run();
  }

  claimProgress(userId);
  void run();
  const stopEdits = onEdit(() => schedule(EDIT_DELAY));
  // Cobre a falha de um envio pedido fora daqui, como o de sair da conta.
  const stopStatus = subscribe(() => {
    if (status === "failed" && !running && timer === undefined) schedule(RETRY_DELAY);
  });
  document.addEventListener("visibilitychange", onVisibility);
  window.addEventListener("online", run);

  return () => {
    stopped = true;
    clearTimeout(timer);
    stopEdits();
    stopStatus();
    document.removeEventListener("visibilitychange", onVisibility);
    window.removeEventListener("online", run);
  };
}
