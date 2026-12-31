"use client";

import { useSyncExternalStore } from "react";
import { activeCourse } from "@/courses";

function synth(): SpeechSynthesis | null {
  return typeof window !== "undefined" && "speechSynthesis" in window
    ? window.speechSynthesis
    : null;
}

function findVoice(): SpeechSynthesisVoice | null {
  const voices = synth()?.getVoices() ?? [];
  const tag = (voice: SpeechSynthesisVoice) => voice.lang.replace("_", "-").toLowerCase();
  for (const code of activeCourse.voices) {
    const match = voices.find((voice) => tag(voice) === code.toLowerCase());
    if (match) return match;
  }
  return voices.find((voice) => tag(voice).startsWith(activeCourse.id)) ?? null;
}

export function speak(text: string, rate = 0.95) {
  const engine = synth();
  const voice = findVoice();
  if (!engine || !voice) return;
  engine.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.voice = voice;
  utterance.lang = voice.lang;
  utterance.rate = rate;
  engine.speak(utterance);
}

export function stopSpeaking() {
  synth()?.cancel();
}

function subscribe(listener: () => void) {
  const engine = synth();
  engine?.addEventListener?.("voiceschanged", listener);
  return () => engine?.removeEventListener?.("voiceschanged", listener);
}

/** Se o aparelho tem voz no idioma estudado. As vozes podem chegar com atraso. */
export function useHasVoice(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => findVoice() !== null,
    () => false,
  );
}
