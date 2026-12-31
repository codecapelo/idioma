"use client";

import { activeCourse } from "@/courses";
import { audioPath } from "./audio";

/** Um só tocador: no iPhone, o que já tocou depois de um toque pode tocar sozinho de novo. */
let player: HTMLAudioElement | null = null;
/** Muda a cada pedido, para um áudio atrasado não falar por cima do seguinte. */
let turn = 0;

const synth = () => ("speechSynthesis" in window ? window.speechSynthesis : null);

/** Reserva para quando a gravação não carrega, como sem internet. */
function speakWithDevice(text: string, slow: boolean) {
  const engine = synth();
  const voices = engine?.getVoices() ?? [];
  const tag = (voice: SpeechSynthesisVoice) => voice.lang.replace("_", "-").toLowerCase();
  const voice =
    activeCourse.voices
      .map((code) => voices.find((option) => tag(option) === code.toLowerCase()))
      .find(Boolean) ?? voices.find((option) => tag(option).startsWith(activeCourse.id));
  if (!engine || !voice) return;
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.voice = voice;
  utterance.lang = voice.lang;
  utterance.rate = slow ? 0.6 : 0.95;
  engine.speak(utterance);
}

export function speak(text: string, { slow = false } = {}) {
  stopSpeaking();
  const mine = turn;
  player ??= new Audio();
  player.src = audioPath(activeCourse.id, text);
  // Trocar o endereço volta a velocidade ao normal, então ela vem depois.
  player.playbackRate = slow ? 0.7 : 1;
  player.play().catch((error: DOMException) => {
    // NotAllowedError: o navegador pede um toque antes; o botão de ouvir continua lá.
    if (mine === turn && error.name !== "NotAllowedError") speakWithDevice(text, slow);
  });
}

export function stopSpeaking() {
  turn++;
  player?.pause();
  synth()?.cancel();
}
