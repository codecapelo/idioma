import { answerFollow, cheer, loadPerson, setFollow } from "@/lib/server/people-db";
import { fail, readJson, reply, requireUser } from "@/lib/server/request";

type Context = RouteContext<"/api/pessoas/[id]">;

export async function GET(_request: Request, { params }: Context) {
  const user = await requireUser();
  if ("refusal" in user) return user.refusal;
  try {
    const person = await loadPerson(user.userId, (await params).id);
    return person ? reply({ person }) : fail(404, "not_found");
  } catch (cause) {
    console.error("Falha ao ler uma conta", cause);
    return fail(503, "unavailable");
  }
}

/** Pedir para seguir ou desistir ({ follow }), aceitar ou recusar ({ accept }) e comemorar uma lição ({ cheer }). */
export async function POST(request: Request, { params }: Context) {
  const user = await requireUser();
  if ("refusal" in user) return user.refusal;
  const json = await readJson(request, 1_000);
  if ("refusal" in json) return json.refusal;
  const { id } = await params;
  const { follow, accept, cheer: lesson } = json.body;
  try {
    let done: boolean;
    if (typeof follow === "boolean") done = await setFollow(user.userId, id, follow);
    else if (typeof accept === "boolean") done = await answerFollow(user.userId, id, accept);
    else if (typeof lesson === "string") done = await cheer(user.userId, id, lesson);
    else return fail(400, "bad_action");
    return done ? reply({ ok: true }) : fail(404, "not_found");
  } catch (cause) {
    console.error("Falha ao falar com uma conta", cause);
    return fail(503, "unavailable");
  }
}
