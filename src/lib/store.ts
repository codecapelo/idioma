"use client";

import { useSyncExternalStore } from "react";
import { activeCourse } from "@/courses";
import { mergeProgress, newProgress, readProgress, type Progress } from "./progress";

const KEY = `progresso:${activeCourse.id}`;

type Saved = {
  /** Conta dona deste progresso, ou null enquanto ninguém entrou neste aparelho. */
  owner: string | null;
  progress: Progress;
};

let cache: Saved | null = null;
const listeners = new Set<() => void>();
const editListeners = new Set<() => void>();

function newDevice(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(8));
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
}

function parse(raw: string | null): Saved {
  const device = newDevice();
  try {
    const data = JSON.parse(raw ?? "null");
    // A primeira versão guardava o progresso direto, sem dono.
    const wrapped = data?.progress ? data : { owner: null, progress: data };
    const progress = readProgress(wrapped.progress, device, Date.now());
    if (progress) {
      return { owner: typeof wrapped.owner === "string" ? wrapped.owner : null, progress };
    }
  } catch {
    // Conteúdo ilegível: começa do zero.
  }
  return { owner: null, progress: newProgress(device) };
}

function read(): Saved {
  if (!cache) {
    try {
      cache = parse(localStorage.getItem(KEY));
    } catch {
      // Armazenamento bloqueado: o app funciona, só não guarda entre visitas.
      cache = parse(null);
    }
  }
  return cache;
}

function write(next: Saved) {
  cache = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Sem espaço ou bloqueado: segue só em memória.
  }
  listeners.forEach((listener) => listener());
}

function onStorage(event: StorageEvent) {
  if (event.key !== KEY && event.key !== null) return;
  cache = null;
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  if (listeners.size === 0) window.addEventListener("storage", onStorage);
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) window.removeEventListener("storage", onStorage);
  };
}

export function getProgress(): Progress {
  return read().progress;
}

export function updateProgress(change: (p: Progress) => Progress) {
  const { owner, progress } = read();
  write({ owner, progress: change(progress) });
  editListeners.forEach((listener) => listener());
}

/** Avisa só de mudanças feitas aqui, não das que chegam da nuvem. */
export function onEdit(listener: () => void) {
  editListeners.add(listener);
  return () => {
    editListeners.delete(listener);
  };
}

/**
 * Liga o progresso deste aparelho à conta que entrou. O que foi feito sem conta
 * vai junto; o que é de outra conta nunca se mistura.
 */
export function claimProgress(userId: string) {
  const { owner, progress } = read();
  if (owner === userId) return;
  write({ owner: userId, progress: owner === null ? progress : newProgress(newDevice()) });
}

export function receiveProgress(userId: string, remote: Progress) {
  const { owner, progress } = read();
  if (owner !== userId) return;
  const merged = mergeProgress(progress, remote);
  if (JSON.stringify(merged) !== JSON.stringify(progress)) write({ owner, progress: merged });
}

/** Limpa o aparelho ao sair da conta. O aparelho novo evita reusar um contador de XP. */
export function resetProgress() {
  write({ owner: null, progress: newProgress(newDevice()) });
}

/** A conta dona do progresso deste aparelho. undefined no servidor, null sem conta. */
export function useOwner(): string | null | undefined {
  return useSyncExternalStore(
    subscribe,
    () => read().owner,
    () => undefined,
  );
}

/** null durante a renderização no servidor, antes de ler o navegador. */
export function useProgress(): Progress | null {
  return useSyncExternalStore(subscribe, getProgress, () => null);
}
