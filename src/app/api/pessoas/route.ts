import type { NextRequest } from "next/server";
import { listPeople, type PeopleList } from "@/lib/server/people-db";
import { fail, reply, requireUser } from "@/lib/server/request";

const LISTS: PeopleList[] = ["all", "following", "followers"];

/** As contas cadastradas que aceitam aparecer. Só quem tem conta vê. */
export async function GET(request: NextRequest) {
  const user = await requireUser();
  if ("refusal" in user) return user.refusal;
  const params = request.nextUrl.searchParams;
  const list = LISTS.find((name) => name === params.get("lista")) ?? "all";
  const search = (params.get("nome") ?? "").trim().slice(0, 40);
  try {
    return reply({ people: await listPeople(user.userId, list, search) });
  } catch (cause) {
    console.error("Falha ao listar as contas", cause);
    return fail(503, "unavailable");
  }
}
