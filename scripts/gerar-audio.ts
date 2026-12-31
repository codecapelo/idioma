/**
 * Grava em public/audio tudo o que o app fala e ainda não tem arquivo.
 *
 *     npm run audio               grava o que falta e confere
 *     npm run audio -- el-huevo   grava de novo só estes
 *     npm run audio -- --soltas   grava de novo todas as palavras soltas
 *
 * BUDGET=1 para quando a voz já custou perto de US$ 1. As frases vão primeiro, na ordem do curso;
 * o que ficar sem arquivo sai com a voz do aparelho até a próxima vez.
 *
 * WHISPER_MODEL=caminho/ggml-base.bin confere as gravações neste computador, com o whisper.cpp.
 *
 * Precisa de OPENROUTER_API_KEY no .env.local e do ffmpeg. Cada gravação é transcrita por outro
 * modelo; se o que se ouve não bate com o texto, tenta de novo e, no fim, lista o que restou.
 */
import { execFileSync } from "node:child_process";
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  renameSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { activeCourse, listSources } from "../src/courses/index.ts";
import { audioPath, spokenTexts } from "../src/lib/audio.ts";
import { toTiles } from "../src/lib/text.ts";

const TRIES = 3;
/** Com pouco saldo, a OpenRouter recusa pedidos simultâneos: aí vale AT_ONCE=1. */
const AT_ONCE = Number(process.env.AT_ONCE ?? 4);
const BATCH = 8;
/** A mesma voz do eleven-v4, pela metade do preço. */
const VOICE = { model: "elevenlabs/eleven-v4-turbo", voice: "sarah" };
const PRICE = 0.04 / 1000;
const BUDGET = Number(process.env.BUDGET ?? Infinity);
let spent = 0;
/** Modelo do whisper.cpp. Com ele, a conferência não depende do saldo da OpenRouter. */
const WHISPER = process.env.WHISPER_MODEL;
const broke = () => spent >= BUDGET;
const key = process.env.OPENROUTER_API_KEY;
if (!key) throw new Error("Falta OPENROUTER_API_KEY no .env.local");

const temp = mkdtempSync(join(tmpdir(), "dale-audio-"));
const fileOf = (text: string) => join("public", audioPath(activeCourse.id, text));

async function call(path: string, body: object): Promise<Response> {
  for (let attempt = 0; ; attempt++) {
    const response = await fetch(`https://openrouter.ai/api/v1/audio/${path}`, {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    if (response.ok) return response;
    const problem = (await response.text()).slice(0, 300);
    // O 402 "in_flight" passa sozinho quando os pedidos em andamento terminam.
    const waiting = problem.includes("in_flight");
    const busy = waiting || response.status === 429 || response.status >= 500;
    if (!busy || attempt === (waiting ? 40 : 7))
      throw new Error(`${path} ${response.status}: ${problem}`);
    await new Promise((resolve) => setTimeout(resolve, Math.min(15_000, 1500 * 2 ** attempt)));
  }
}

/**
 * Uma palavra curta e solta pode sair com leitura inglesa ("mi" como "mai"). Dentro de uma frase
 * isso não acontece; então ela é gravada com esta abertura, que depois é cortada.
 */
const LEAD = "En español decimos:";
const isLoose = (text: string) => !/\s/.test(text);

type Speech = { audio: string; words: { start: number; end: number }[] };

async function synthesize(input: string) {
  spent += input.length * PRICE;
  const response = await call("speech", {
    ...VOICE,
    input,
    response_format: "mp3",
    timestamp_granularities: ["word"],
    provider: { options: { elevenlabs: { language_code: activeCourse.id } } },
  });
  const { audio, words } = (await response.json()) as Speech;
  const file = join(temp, `${Math.random().toString(36).slice(2)}.raw.mp3`);
  writeFileSync(file, Buffer.from(audio, "base64"));
  return { file, words };
}

/** Recorta, tira o silêncio das pontas e deixa todos no mesmo volume. */
function cut(source: string, from = 0, to?: number): string {
  const out = join(temp, `${Math.random().toString(36).slice(2)}.mp3`);
  const trim = (rest: number) =>
    `silenceremove=start_periods=1:start_threshold=-45dB:start_silence=${rest}`;
  const filter = `${trim(0.05)},areverse,${trim(0.15)},areverse,loudnorm=I=-18:TP=-2:LRA=7`;
  const range = ["-ss", String(from), ...(to ? ["-to", String(to)] : [])];
  const format = ["-ar", "24000", "-ac", "1", "-b:a", "48k", "-map_metadata", "-1"];
  const args = ["-v", "error", "-y", ...range, "-i", source, "-af", filter, ...format, out];
  execFileSync("ffmpeg", args);
  return out;
}

const bare = (text: string) => text.replace(/[¿?¡!]/g, "");

async function record(text: string): Promise<{ clean: string; whole: string }> {
  if (!isLoose(text)) {
    const { file } = await synthesize(/[?!.]$/.test(text) ? text : `${text}.`);
    return { clean: cut(file), whole: file };
  }
  const { file, words } = await synthesize(`${LEAD} ${bare(text)}.`);
  const [lead, last] = words.slice(-2);
  if (last.start - lead.end < 0.1) return record(text);
  return { clean: cut(file, Math.max(lead.end + 0.03, last.start - 0.08)), whole: file };
}

/**
 * Várias palavras soltas numa gravação só, para gastar menos. Devolve as que saíram bem; as outras
 * são gravadas uma a uma.
 */
async function recordTogether(batch: string[]): Promise<Map<string, string>> {
  const good = new Map<string, string>();
  const list = batch.map((text) => `${bare(text)[0].toUpperCase()}${bare(text).slice(1)}.`);
  const { file, words } = await synthesize(`${LEAD} ${list.join(" ")}`);
  const times = words.slice(-batch.length);
  if (words.length !== LEAD.split(" ").length + batch.length) return good;
  const heard = (await hear(file)).split(/\s+/).slice(-batch.length).map(sound);
  batch.forEach((text, i) => {
    const before = i === 0 ? words.at(-batch.length - 1)!.end : times[i - 1].end;
    const after = times[i + 1]?.start;
    const alone = times[i].start - before > 0.1 && (!after || after - times[i].end > 0.1);
    // As peças em português não têm como bater: o transcritor escuta espanhol.
    if (!alone || (native.has(text.toLowerCase()) && heard[i] !== sound(text))) return;
    const from = Math.max(before + 0.03, times[i].start - 0.08);
    good.set(text, cut(file, from, after ? Math.min(after - 0.03, times[i].end + 0.2) : undefined));
  });
  return good;
}

/**
 * Várias frases numa gravação só, separadas depois pelos tempos das palavras: são menos pedidos, e
 * com pouco saldo só cabe um de cada vez. As que a transcrição não confirma ficam para uma a uma.
 */
async function recordPhrases(batch: string[]): Promise<Map<string, string>> {
  const good = new Map<string, string>();
  const lines = batch.map((text) => (/[?!.]$/.test(text) ? text : `${text}.`));
  const { file, words } = await synthesize(lines.join(" "));
  const sizes = lines.map((line) => line.split(/\s+/).length);
  if (words.length !== sizes.reduce((sum, size) => sum + size, 0)) return good;
  const clips: { text: string; clip: string }[] = [];
  let at = 0;
  for (const [i, text] of batch.entries()) {
    const first = words[at];
    const last = words[at + sizes[i] - 1];
    const before = words[at - 1]?.end ?? 0;
    const after = words[at + sizes[i]]?.start;
    at += sizes[i];
    if ((i > 0 && first.start - before < 0.12) || (after && after - last.end < 0.12)) continue;
    const from = Math.max(before && before + 0.03, first.start - 0.1);
    const clip = cut(file, from, after ? Math.min(after - 0.03, last.end + 0.25) : undefined);
    clips.push({ text, clip });
  }
  if (clips.length === 0) return good;
  const heard = WHISPER
    ? hearHere(clips.map(({ clip }) => clip))
    : await Promise.all(clips.map(({ clip }) => hear(clip)));
  clips.forEach(({ text, clip }, i) => {
    if (alike(heard[i], text)) good.set(text, clip);
  });
  return good;
}

/** Reduz ao som: h mudo, b e v iguais, c, z e s iguais, ll e y iguais. */
const sound = (text: string) =>
  text
    .toLowerCase()
    .replace(/ñ/g, "ny")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]|[^a-z0-9]/g, "")
    .replace(/ch/g, "X")
    .replace(/h/g, "")
    .replace(/v/g, "b")
    .replace(/ll/g, "y")
    .replace(/qu(?=[ei])/g, "k")
    .replace(/c(?=[ei])|z/g, "s")
    .replace(/c/g, "k")
    .replace(/g(?=[ei])/g, "j")
    .replace(/(.)\1/g, "$1");

/** Transcreve neste computador, de graça, com o whisper.cpp. */
function hearHere(files: string[]): string[] {
  const waves = files.map((file) => `${file}.wav`);
  files.forEach((file, i) =>
    execFileSync("ffmpeg", ["-v", "error", "-y", "-i", file, "-ar", "16000", "-ac", "1", waves[i]]),
  );
  const options = ["-m", WHISPER!, "-l", activeCourse.id, "-nt", "-np", "-otxt"];
  execFileSync("whisper-cli", [...options, ...waves.flatMap((wave) => ["-f", wave])], {
    stdio: "ignore",
  });
  return waves.map((wave) => readFileSync(`${wave}.txt`, "utf8").trim());
}

/** O transcritor troca números por algarismos e erra nomes; até 15% de diferença passa. */
function alike(heard: string, text: string): boolean {
  const [a, b] = [sound(heard), sound(text)];
  let row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++) {
      next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + Number(a[i - 1] !== b[j - 1]));
    }
    row = next;
  }
  return row[b.length] <= Math.max(1, Math.floor(b.length * 0.15));
}

async function hear(file: string): Promise<string> {
  if (WHISPER) return hearHere([file])[0];
  const response = await call("transcriptions", {
    model: "qwen/qwen-audio-3.1-asr-flash",
    input_audio: { data: readFileSync(file).toString("base64"), format: "mp3" },
    language: activeCourse.id,
  });
  return ((await response.json()) as { text: string }).text.trim();
}

const texts = spokenTexts(activeCourse);
/** Palavras que são mesmo do idioma, e não peças erradas em português. */
const native = new Set(
  listSources(activeCourse).flatMap(({ words, sentences }) => [
    ...words.map((word) => word.target.toLowerCase()),
    ...sentences.flatMap((sentence) => toTiles(sentence.target).map((tile) => tile.toLowerCase())),
  ]),
);
const again = process.argv.slice(2);
const queue = again.includes("--soltas")
  ? [...texts.values()].filter(isLoose)
  : again.length
    ? again.map((id) => texts.get(id) ?? id)
    : [...texts.values()].filter((text) => !existsSync(fileOf(text)));
const doubts: string[] = [];
let done = 0;

async function worker() {
  while (!broke()) {
    const text = queue.shift();
    if (text === undefined) return;
    let heard = "";
    let file = "";
    for (let attempt = 0; attempt < TRIES && (attempt === 0 || !broke()); attempt++) {
      const { clean, whole } = await record(text);
      file = clean;
      // Curta demais, a palavra sozinha confunde o transcritor; com a abertura, não.
      heard = await hear(whole);
      if (isLoose(text)) heard = heard.split(/\s+/).at(-1) ?? "";
      if (isLoose(text) ? sound(heard) === sound(text) : alike(heard, text)) break;
    }
    if (!(isLoose(text) ? sound(heard) === sound(text) : alike(heard, text)))
      doubts.push(`${text}  ->  ${heard || "(nada)"}`);
    renameSync(file, fileOf(text));
    if (++done % 40 === 0) console.log(`${done} gravados`);
  }
}

mkdirSync(join("public", "audio", activeCourse.id), { recursive: true });
const max = Number(process.env.MAX ?? Infinity);
queue.splice(max);
console.log(`A gravar: ${queue.length}`);

async function inBatches(texts: string[], record: typeof recordTogether, size = BATCH) {
  const pending = [...texts];
  const tried = new Set<string>();
  const next = async () => {
    while (pending.length > 0 && !broke()) {
      const batch = pending.splice(0, size);
      const good = await record(batch);
      for (const [text, file] of good) {
        renameSync(file, fileOf(text));
        queue.splice(queue.indexOf(text), 1);
        done++;
      }
      // O que não saiu bem tem mais uma chance já no próximo lote, para não deixar buracos.
      pending.unshift(...batch.filter((text) => !good.has(text) && !tried.has(text)));
      batch.forEach((text) => tried.add(text));
      console.log(`${done} gravados, US$ ${spent.toFixed(2)}`);
    }
  };
  await Promise.all(Array.from({ length: AT_ONCE }, next));
}

// As frases valem mais que as palavras soltas quando o dinheiro é contado.
const loose = queue.filter(isLoose);
// Entre elas, as dos exercícios vêm antes do vocabulário.
const inUse = new Set(
  listSources(activeCourse).flatMap((source) =>
    [...source.sentences, ...(source.scene?.lines ?? [])].map((s) => s.target),
  ),
);
const phrases = queue
  .filter((text) => !isLoose(text))
  .sort((a, b) => Number(inUse.has(b)) - Number(inUse.has(a)));
if (queue.length >= BATCH) {
  queue.splice(0, queue.length, ...phrases);
  await inBatches(phrases, recordPhrases, 12);
  await Promise.all(Array.from({ length: AT_ONCE }, worker));
  queue.push(...loose);
  await inBatches(loose, recordTogether);
  console.log(`Em lote: ${done}. Uma a uma: ${queue.length}`);
}
await Promise.all(Array.from({ length: AT_ONCE }, worker));
console.log(`Custo estimado da voz: US$ ${spent.toFixed(2)}. Ainda sem áudio: ${queue.length}.`);
console.log(`Prontos: ${done}. A transcrição não confirmou ${doubts.length}:`);
doubts.forEach((line) => console.log(`  ${line}`));
