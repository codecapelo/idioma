const RATE = 16_000;
const MAX_MS = 10_000;
/** Silêncio que encerra a gravação, depois que a pessoa começou a falar. */
const QUIET_MS = 1_300;
const LOUD = 0.02;

export type Recording = { /** WAV de 16 kHz, mono, em base64. */ base64: string; url: string };

export type Recorder = { stop: () => void; cancel: () => void; result: Promise<Recording | null> };

/**
 * Grava do microfone até a pessoa parar de falar, tocar em parar ou dar 10 segundos. Tudo vira
 * WAV aqui, porque cada navegador grava num formato diferente.
 */
export async function record(): Promise<Recorder> {
  const stream = await navigator.mediaDevices.getUserMedia({
    audio: { echoCancellation: true, noiseSuppression: true },
  });
  const context = new AudioContext();
  const media = new MediaRecorder(stream);
  const chunks: Blob[] = [];
  let cancelled = false;

  const analyser = context.createAnalyser();
  context.createMediaStreamSource(stream).connect(analyser);
  const samples = new Float32Array(analyser.fftSize);
  let spoke = false;
  let quietSince = 0;
  const started = Date.now();
  const watch = setInterval(() => {
    analyser.getFloatTimeDomainData(samples);
    const level = Math.sqrt(samples.reduce((sum, x) => sum + x * x, 0) / samples.length);
    const now = Date.now();
    if (level > LOUD) {
      spoke = true;
      quietSince = 0;
    } else {
      quietSince ||= now;
    }
    if (now - started > MAX_MS || (spoke && quietSince && now - quietSince > QUIET_MS)) stop();
  }, 100);

  const stop = () => {
    if (media.state !== "inactive") media.stop();
  };

  const result = new Promise<Recording | null>((resolve, reject) => {
    media.ondataavailable = (event) => chunks.push(event.data);
    media.onstop = async () => {
      clearInterval(watch);
      stream.getTracks().forEach((track) => track.stop());
      try {
        resolve(
          cancelled ? null : await toWav(new Blob(chunks, { type: media.mimeType }), context),
        );
      } catch (error) {
        reject(error);
      } finally {
        void context.close();
      }
    };
  });
  media.start();
  return {
    stop,
    cancel: () => {
      cancelled = true;
      stop();
    },
    result,
  };
}

async function toWav(blob: Blob, context: AudioContext): Promise<Recording> {
  const decoded = await context.decodeAudioData(await blob.arrayBuffer());
  const offline = new OfflineAudioContext(1, Math.ceil(decoded.duration * RATE), RATE);
  const source = offline.createBufferSource();
  source.buffer = decoded;
  source.connect(offline.destination);
  source.start();
  const wave = encodeWav((await offline.startRendering()).getChannelData(0));
  let binary = "";
  for (let i = 0; i < wave.length; i += 8192) {
    binary += String.fromCharCode(...wave.subarray(i, i + 8192));
  }
  const url = URL.createObjectURL(new Blob([wave], { type: "audio/wav" }));
  return { base64: btoa(binary), url };
}

export function encodeWav(samples: Float32Array): Uint8Array<ArrayBuffer> {
  const bytes = new Uint8Array(44 + samples.length * 2);
  const view = new DataView(bytes.buffer);
  const text = (at: number, value: string) =>
    [...value].forEach((char, i) => view.setUint8(at + i, char.charCodeAt(0)));
  text(0, "RIFF");
  view.setUint32(4, 36 + samples.length * 2, true);
  text(8, "WAVEfmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, RATE, true);
  view.setUint32(28, RATE * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  text(36, "data");
  view.setUint32(40, samples.length * 2, true);
  samples.forEach((sample, i) => {
    const limited = Math.max(-1, Math.min(1, sample));
    view.setInt16(44 + i * 2, limited * 0x7fff, true);
  });
  return bytes;
}
