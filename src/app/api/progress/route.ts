import { courses } from "@/courses";
import { readProgress } from "@/lib/progress";
import { accountsEnabled, getAuth } from "@/lib/server/auth";
import { syncProgress } from "@/lib/server/progress-db";

const MAX_BODY = 1_000_000;

const fail = (status: number, error: string) => Response.json({ error }, { status });

export async function POST(request: Request) {
  const auth = getAuth();
  if (!auth || !accountsEnabled) return fail(404, "accounts_disabled");

  // Exigir JSON obriga o navegador a pedir permissão antes de um envio de outro site.
  if (!request.headers.get("content-type")?.startsWith("application/json")) {
    return fail(415, "json_only");
  }

  const { data: session, error } = await auth.getSession();
  const userId = session?.user?.id;
  if (!userId) {
    const down = error?.status !== undefined && error.status >= 500;
    return down ? fail(503, "auth_unavailable") : fail(401, "signed_out");
  }

  const text = await request.text();
  if (text.length > MAX_BODY) return fail(413, "too_large");

  let body: { course?: unknown; progress?: unknown } | null;
  try {
    body = JSON.parse(text);
  } catch {
    return fail(400, "bad_json");
  }

  const course = courses.find((c) => c.id === body?.course);
  const incoming = readProgress(body?.progress, "desconhecido", Date.now());
  if (!course || !incoming) return fail(400, "bad_progress");

  try {
    const progress = await syncProgress(userId, course.id, incoming);
    return Response.json({ progress }, { headers: { "cache-control": "no-store" } });
  } catch (cause) {
    console.error("Falha ao salvar o progresso", cause);
    return fail(503, "not_saved");
  }
}
