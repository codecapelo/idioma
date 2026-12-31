"use client";

import { useSyncExternalStore } from "react";

function subscribe(listener: () => void) {
  const timer = setInterval(listener, 1000);
  return () => clearInterval(timer);
}

/** Relógio com passo de um segundo, para vidas e revisões vencidas. */
export function useNow(): number {
  return useSyncExternalStore(
    subscribe,
    () => Math.ceil(Date.now() / 1000) * 1000,
    () => 0,
  );
}
