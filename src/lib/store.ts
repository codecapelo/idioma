"use client";

import { useSyncExternalStore } from "react";
import { activeCourse } from "@/courses";
import { initialProgress, parseProgress, type Progress } from "./progress";

const KEY = `progresso:${activeCourse.id}`;

let cache: Progress | null = null;
const listeners = new Set<() => void>();

function read(): Progress {
  if (!cache) {
    try {
      cache = parseProgress(localStorage.getItem(KEY));
    } catch {
      // Armazenamento bloqueado: o app funciona, só não guarda entre visitas.
      cache = initialProgress;
    }
  }
  return cache;
}

function notify() {
  listeners.forEach((listener) => listener());
}

function onStorage(event: StorageEvent) {
  if (event.key !== KEY && event.key !== null) return;
  cache = null;
  notify();
}

function subscribe(listener: () => void) {
  if (listeners.size === 0) window.addEventListener("storage", onStorage);
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) window.removeEventListener("storage", onStorage);
  };
}

export function updateProgress(change: (p: Progress) => Progress) {
  cache = change(read());
  try {
    localStorage.setItem(KEY, JSON.stringify(cache));
  } catch {
    // Sem espaço ou bloqueado: segue só em memória.
  }
  notify();
}

/** null durante a renderização no servidor, antes de ler o navegador. */
export function useProgress(): Progress | null {
  return useSyncExternalStore(subscribe, read, () => null);
}
