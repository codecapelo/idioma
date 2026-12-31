import { courses } from "@/courses";
import { readProgress } from "@/lib/progress";
import { fail, readJson, reply, requireUser } from "@/lib/server/request";
import { syncProgress } from "@/lib/server/progress-db";

const MAX_BODY = 1_000_000;

export async function POST(request: Request) {
  const user = await requireUser();
  if ("refusal" in user) return user.refusal;
  const json = await readJson(request, MAX_BODY);
  if ("refusal" in json) return json.refusal;
  const { userId } = user;
  const { body } = json;

  const course = courses.find((c) => c.id === body.course);
  const incoming = readProgress(body.progress, "desconhecido", Date.now());
  if (!course || !incoming) return fail(400, "bad_progress");

  try {
    const progress = await syncProgress(userId, course.id, incoming);
    return reply({ progress });
  } catch (cause) {
    console.error("Falha ao salvar o progresso", cause);
    return fail(503, "not_saved");
  }
}
