/**
 * Grava em public/audio tudo o que o app fala e ainda não tem arquivo.
 *
 *     npm run audio               grava o que falta e confere
 *     npm run audio -- el-huevo   grava de novo só estes
 *     npm run audio -- --soltas   grava de novo todas as palavras soltas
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
import { activeCourse } from "../src/courses/index.ts";
import { audioPath, spokenTexts } from "../src/lib/audio.ts";

const TRIES = 3;
const AT_ONCE = 4;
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
    const busy = response.status === 429 || response.status >= 500 || problem.includes("in_flight");
    if (!busy || attempt === 5) throw new Error(`${path} ${response.status}: ${problem}`);
    await new Promise((resolve) => setTimeout(resolve, 1500 * 2 ** attempt));
  }
}

/**
 * Uma palavra curta e solta pode sair com leitura inglesa ("mi" como "mai"). Dentro de uma frase
 * isso não acontece; então ela é gravada com esta abertura, que depois é cortada.
 */
const LEAD = "En español decimos:";
const isLoose = (text: string) => !/\s/.test(text);

type Speech = { audio: string; words: { start: number; end: number }[] };

/** Grava, tira o silêncio das pontas e deixa todos no mesmo volume. */
async function record(text: string): Promise<{ clean: string; whole: string }> {
  const loose = isLoose(text);
  const word = text.replace(/[¿?¡!]/g, "");
  const response = await call("speech", {
    model: "elevenlabs/eleven-v4",
    voice: "sarah",
    input: loose ? `${LEAD} ${word}.` : /[?!.]$/.test(text) ? text : `${text}.`,
    response_format: "mp3",
    timestamp_granularities: ["word"],
    provider: { options: { elevenlabs: { language_code: activeCourse.id } } },
  });
  const { audio, words } = (await response.json()) as Speech;
  const name = Math.random().toString(36).slice(2);
  const whole = join(temp, `${name}.raw.mp3`);
  const clean = join(temp, `${name}.mp3`);
  writeFileSync(whole, Buffer.from(audio, "base64"));

  let from = 0;
  if (loose) {
    const [lead, last] = words.slice(-2);
    if (last.start - lead.end < 0.1) return record(text);
    from = Math.max(lead.end + 0.03, last.start - 0.08);
  }
  const trim = (rest: number) =>
    `silenceremove=start_periods=1:start_threshold=-45dB:start_silence=${rest}`;
  const filter = `${trim(0.05)},areverse,${trim(0.15)},areverse,loudnorm=I=-18:TP=-2:LRA=7`;
  const args = ["-v", "error", "-y", "-ss", String(from), "-i", whole, "-af", filter];
  const format = ["-ar", "24000", "-ac", "1", "-b:a", "48k", "-map_metadata", "-1"];
  execFileSync("ffmpeg", [...args, ...format, clean]);
  return { clean, whole };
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

async function hear(file: string): Promise<string> {
  const response = await call("transcriptions", {
    model: "elevenlabs/scribe-v3",
    input_audio: { data: readFileSync(file).toString("base64"), format: "mp3" },
    language: activeCourse.id,
  });
  return ((await response.json()) as { text: string }).text.trim();
}

const texts = spokenTexts(activeCourse);
const again = process.argv.slice(2);
const queue = again.includes("--soltas")
  ? [...texts.values()].filter(isLoose)
  : again.length
    ? again.map((id) => texts.get(id) ?? id)
    : [...texts.values()].filter((text) => !existsSync(fileOf(text)));
const doubts: string[] = [];
let done = 0;

async function worker() {
  for (let text = queue.shift(); text !== undefined; text = queue.shift()) {
    let heard = "";
    let file = "";
    for (let attempt = 0; attempt < TRIES; attempt++) {
      const { clean, whole } = await record(text);
      file = clean;
      // Curta demais, a palavra sozinha confunde o transcritor; com a abertura, não.
      heard = await hear(whole);
      if (isLoose(text)) heard = heard.split(/\s+/).at(-1) ?? "";
      if (sound(heard) === sound(text)) break;
    }
    if (sound(heard) !== sound(text)) doubts.push(`${text}  ->  ${heard || "(nada)"}`);
    renameSync(file, fileOf(text));
    if (++done % 40 === 0) console.log(`${done} gravados`);
  }
}

mkdirSync(join("public", "audio", activeCourse.id), { recursive: true });
console.log(`A gravar: ${queue.length}`);
await Promise.all(Array.from({ length: AT_ONCE }, worker));
console.log(`Prontos: ${done}. A transcrição não confirmou ${doubts.length}:`);
doubts.forEach((line) => console.log(`  ${line}`));
