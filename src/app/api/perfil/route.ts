import { cleanName, TINTS, type Tint } from "@/lib/people";
import { loadMe, updateProfile } from "@/lib/server/people-db";
import { fail, readJson, reply, requireUser } from "@/lib/server/request";

/** O perfil de quem está na conta. */
export async function GET() {
  const user = await requireUser();
  if ("refusal" in user) return user.refusal;
  try {
    return reply({ me: await loadMe(user.userId) });
  } catch (cause) {
    console.error("Falha ao ler o perfil", cause);
    return fail(503, "unavailable");
  }
}

/** Muda nome, cor ou visibilidade; o que não vier fica como está. */
export async function POST(request: Request) {
  const user = await requireUser();
  if ("refusal" in user) return user.refusal;
  const json = await readJson(request, 2_000);
  if ("refusal" in json) return json.refusal;
  const { name, onlyIfUnnamed, tint, visible } = json.body;

  const clean = name === undefined ? undefined : cleanName(name);
  if (clean === null) return fail(400, "bad_name");
  if (tint !== undefined && !TINTS.includes(tint as Tint)) return fail(400, "bad_tint");
  if (visible !== undefined && typeof visible !== "boolean") return fail(400, "bad_visible");

  try {
    await updateProfile(user.userId, {
      name: clean,
      onlyIfUnnamed: onlyIfUnnamed === true,
      tint: tint as Tint | undefined,
      visible,
    });
    return reply({ me: await loadMe(user.userId) });
  } catch (cause) {
    console.error("Falha ao salvar o perfil", cause);
    return fail(503, "unavailable");
  }
}
