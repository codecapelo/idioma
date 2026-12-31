import "server-only";
import { accountsEnabled, getAuth } from "./auth";

export const fail = (status: number, error: string) => Response.json({ error }, { status });

/** Resposta que é só de quem pediu: nenhum cache no caminho pode guardar. */
export const reply = (body: object) =>
  Response.json(body, { headers: { "cache-control": "no-store" } });

/** Quem está pedindo, ou a resposta de recusa. */
export async function requireUser(): Promise<{ userId: string } | { refusal: Response }> {
  const auth = getAuth();
  if (!auth || !accountsEnabled) return { refusal: fail(404, "accounts_disabled") };
  const { data: session, error } = await auth.getSession();
  if (session?.user?.id) return { userId: session.user.id };
  const down = error?.status !== undefined && error.status >= 500;
  return { refusal: down ? fail(503, "auth_unavailable") : fail(401, "signed_out") };
}

/** Lê um corpo JSON. Exigir JSON obriga o navegador a pedir permissão antes de um envio de outro site. */
export async function readJson(
  request: Request,
  max: number,
): Promise<{ body: Record<string, unknown> } | { refusal: Response }> {
  if (!request.headers.get("content-type")?.startsWith("application/json")) {
    return { refusal: fail(415, "json_only") };
  }
  const text = await request.text();
  if (text.length > max) return { refusal: fail(413, "too_large") };
  try {
    const body = JSON.parse(text);
    if (typeof body === "object" && body !== null && !Array.isArray(body)) return { body };
  } catch {
    // Cai na recusa abaixo.
  }
  return { refusal: fail(400, "bad_json") };
}
