import { courses } from "@/courses";
import { fail, readJson, reply, requireUser } from "@/lib/server/request";
import { speechEnabled, takeTurn, transcribe } from "@/lib/server/speech";

/** Dez segundos de WAV a 16 kHz dão uns 430 mil caracteres em base64. */
const MAX_BODY = 600_000;
const WAV = /^UklGR[A-Za-z0-9+/]{60,}={0,2}$/;

/** Recebe uma gravação e devolve o que se ouviu nela. O áudio não é guardado. */
export async function POST(request: Request) {
  if (!speechEnabled) return fail(404, "speech_disabled");
  const user = await requireUser();
  if ("refusal" in user) return user.refusal;
  const json = await readJson(request, MAX_BODY);
  if ("refusal" in json) return json.refusal;
  const { userId } = user;
  const { body } = json;

  const course = courses.find((c) => c.id === body.course);
  const wav = body.wav;
  if (!course || typeof wav !== "string" || !WAV.test(wav)) return fail(400, "bad_audio");

  try {
    if (!(await takeTurn(userId))) return fail(429, "daily_limit");
    const heard = await transcribe(wav, course.id);
    return reply({ heard });
  } catch (cause) {
    console.error("Falha ao transcrever", cause);
    return fail(503, "not_transcribed");
  }
}
