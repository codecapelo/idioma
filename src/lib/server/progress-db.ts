import "server-only";
import { neon } from "@neondatabase/serverless";
import { saveSummary } from "./people-db";
import { mergeProgress, newProgress, readProgress, type Progress } from "../progress";

const ATTEMPTS = 6;

/** Aparelho fictício: o servidor junta progresso, mas nunca soma XP próprio. */
const SERVER = "servidor";

/**
 * Junta o que chegou com o que está salvo e devolve o resultado. A coluna
 * `version` garante que dois aparelhos salvando ao mesmo tempo não se apaguem:
 * quem perde a corrida lê de novo e funde outra vez.
 */
export async function syncProgress(
  userId: string,
  courseId: string,
  incoming: Progress,
): Promise<Progress> {
  const sql = neon(process.env.DATABASE_URL!);
  for (let attempt = 0; attempt < ATTEMPTS; attempt++) {
    const [row] = await sql`
      select data, version from progress
      where user_id = ${userId} and course_id = ${courseId}`;
    const saved = (row && readProgress(row.data, SERVER, Date.now())) ?? newProgress(SERVER);
    const merged = mergeProgress({ ...saved, device: SERVER }, incoming);
    const data = JSON.stringify(merged);

    const written = row
      ? await sql`
          update progress
          set data = ${data}::jsonb, version = version + 1, updated_at = now()
          where user_id = ${userId} and course_id = ${courseId} and version = ${row.version}
          returning version`
      : await sql`
          insert into progress (user_id, course_id, data)
          values (${userId}, ${courseId}, ${data}::jsonb)
          on conflict do nothing
          returning version`;
    if (written.length > 0) {
      // O resumo do perfil é refeito na próxima gravação; o progresso já está salvo.
      await saveSummary(userId, merged).catch((cause) =>
        console.error("Falha ao resumir o perfil", cause),
      );
      return merged;
    }
    await new Promise((resolve) => setTimeout(resolve, Math.random() * 60 * (attempt + 1)));
  }
  throw new Error("Muitas gravações ao mesmo tempo para a mesma conta");
}
