import "server-only";
import { neon } from "@neondatabase/serverless";
import { accountsEnabled } from "./auth";

const MODEL = "qwen/qwen-audio-3.1-asr-flash";
const PER_PERSON = 150;
/** Teto do site inteiro por dia: protege a conta se alguém criar muitos cadastros. */
const PER_DAY = 5_000;

/**
 * Nome próprio de propósito: o Netlify injeta uma OPENROUTER_API_KEY dele, que só vale no gateway.
 */
const { SPEECH_OPENROUTER_KEY } = process.env;

/** O treino de fala precisa de conta, para dar para limitar o uso, e da chave. */
export const speechEnabled = accountsEnabled && Boolean(SPEECH_OPENROUTER_KEY);

/** Conta mais um pedido e diz se ainda cabe no limite de hoje. */
export async function takeTurn(userId: string): Promise<boolean> {
  const sql = neon(process.env.DATABASE_URL!);
  const [[mine], [all]] = await sql.transaction([
    sql`
      insert into speech_usage (user_id) values (${userId})
      on conflict (user_id, day) do update set count = speech_usage.count + 1
      returning count`,
    sql`select coalesce(sum(count), 0)::int as total from speech_usage where day = current_date`,
  ]);
  return mine.count <= PER_PERSON && all.total <= PER_DAY;
}

export async function transcribe(wav: string, language: string): Promise<string> {
  const response = await fetch("https://openrouter.ai/api/v1/audio/transcriptions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${SPEECH_OPENROUTER_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ model: MODEL, language, input_audio: { data: wav, format: "wav" } }),
    signal: AbortSignal.timeout(9_000),
  });
  if (!response.ok) throw new Error(`Transcrição respondeu ${response.status}`);
  const { text } = (await response.json()) as { text?: unknown };
  return typeof text === "string" ? text.trim().slice(0, 500) : "";
}
