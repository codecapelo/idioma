import { courses } from "@/courses";
import { getAuth } from "@/lib/server/auth";
import { speechEnabled, takeTurn, transcribe } from "@/lib/server/speech";

/** Dez segundos de WAV a 16 kHz dão uns 430 mil caracteres em base64. */
const MAX_BODY = 600_000;
const WAV = /^UklGR[A-Za-z0-9+/]{60,}={0,2}$/;

const fail = (status: number, error: string) => Response.json({ error }, { status });

/** Recebe uma gravação e devolve o que se ouviu nela. O áudio não é guardado. */
export async function POST(request: Request) {
  const auth = getAuth();
  if (!auth || !speechEnabled) return fail(404, "speech_disabled");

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

  let body: { course?: unknown; wav?: unknown } | null;
  try {
    body = JSON.parse(text);
  } catch {
    return fail(400, "bad_json");
  }
  const course = courses.find((c) => c.id === body?.course);
  const wav = body?.wav;
  if (!course || typeof wav !== "string" || !WAV.test(wav)) return fail(400, "bad_audio");

  try {
    if (!(await takeTurn(userId))) return fail(429, "daily_limit");
    const heard = await transcribe(wav, course.id);
    return Response.json({ heard }, { headers: { "cache-control": "no-store" } });
  } catch (cause) {
    console.error("Falha ao transcrever", cause);
    return fail(503, "not_transcribed");
  }
}
