import "server-only";
import { neon } from "@neondatabase/serverless";
import type { Card, Follow, Me, Person, Tint } from "../people";
import { summarize, weekOf, weeklyXp, type Stats } from "../profile";
import { newProgress, totalXp, type Progress } from "../progress";

const db = () => neon(process.env.DATABASE_URL!);

/** O XP vem do aparelho; um número absurdo não pode estourar a coluna nem o ranking. */
const cap = (xp: number, max: number) => Math.min(max, xp);
const MAX_XP = 100_000_000;
const MAX_WEEK = 100_000;
/** Mínimo de pessoas numa semana para valer pódio. */
const PODIUM_FIELD = 4;
const LIST = 60;

const thisWeek = () => weekOf(new Date().toISOString().slice(0, 10));
const noStats = summarize(newProgress("vazio"), 0);

/** Refaz o resumo público de uma conta a partir do progresso já fundido. */
export async function saveSummary(userId: string, progress: Progress, now = Date.now()) {
  const sql = db();
  const stats = JSON.stringify(summarize(progress, now));
  const xp = cap(totalXp(progress), MAX_XP);
  const weeks = Object.entries(weeklyXp(progress, now));
  await sql.transaction([
    sql`
      insert into profiles (user_id, xp, stats) values (${userId}, ${xp}, ${stats}::jsonb)
      on conflict (user_id) do update set xp = excluded.xp, stats = excluded.stats`,
    sql`
      insert into weekly_xp (user_id, week, xp)
      select ${userId}::uuid, * from unnest(
        ${weeks.map(([week]) => week)}::date[],
        ${weeks.map(([, value]) => cap(value, MAX_WEEK))}::int[]
      )
      on conflict (user_id, week) do update set xp = excluded.xp
      where weekly_xp.xp <> excluded.xp`,
  ]);
}

type Row = Record<string, unknown>;

/** `accepted` vem nulo quando não há pedido. */
const followOf = (accepted: unknown): Follow =>
  accepted === true ? "on" : accepted === false ? "asked" : "none";

const toPerson = (row: Row): Person => ({
  id: row.public_id as string,
  name: row.name as string,
  tint: row.tint as Tint,
  xp: row.xp as number,
  week: (row.week as number | null) ?? 0,
  level: ((row.stats as Stats | null) ?? noStats).level,
  follow: followOf(row.accepted),
});

const brief = (row: Row) => ({
  id: row.public_id as string,
  name: row.name as string,
  tint: row.tint as Tint,
});

/** Tudo o que o perfil mostra de uma conta, dona ou não de quem olha. */
async function loadCard(userId: string): Promise<Card | null> {
  const sql = db();
  const [[row], weeks, [{ podiums }]] = await sql.transaction([
    sql`
      select p.public_id, p.name, p.tint, p.xp, p.stats, u."createdAt" as since,
        (select count(*)::int from follows f join profiles o on o.user_id = f.followed
          where f.follower = p.user_id and f.accepted and o.visible) as following,
        (select count(*)::int from follows f join profiles o on o.user_id = f.follower
          where f.followed = p.user_id and f.accepted and o.visible) as followers
      from profiles p join neon_auth."user" u on u.id = p.user_id
      where p.user_id = ${userId}`,
    sql`select week::text, xp from weekly_xp where user_id = ${userId}`,
    // Semanas já fechadas em que ficou entre os três primeiros, com gente bastante para contar.
    sql`
      select count(*)::int as podiums from weekly_xp mine
      where mine.user_id = ${userId} and mine.xp > 0 and mine.week < ${thisWeek()}::date
        and (select count(*) from weekly_xp o where o.week = mine.week and o.xp > mine.xp) < 3
        and (select count(*) from weekly_xp o where o.week = mine.week and o.xp > 0)
          >= ${PODIUM_FIELD}`,
  ]);
  if (!row) return null;
  return {
    ...brief(row),
    xp: row.xp,
    stats: row.stats ?? noStats,
    level: (row.stats ?? noStats).level,
    since: new Date(row.since).toISOString(),
    following: row.following,
    followers: row.followers,
    podiums,
    weeks: Object.fromEntries(weeks.map(({ week, xp }) => [week, xp])),
  };
}

export async function loadMe(userId: string): Promise<Me> {
  const sql = db();
  // Quem acabou de entrar pode chegar aqui antes da primeira gravação do progresso.
  const [mine] = await sql`
    insert into profiles (user_id) values (${userId})
    on conflict (user_id) do update set user_id = excluded.user_id
    returning named, visible`;
  const [card, [requests, news, cheers]] = await Promise.all([
    loadCard(userId),
    sql.transaction([
      sql`
        select p.public_id, p.name, p.tint, p.stats
        from follows f join profiles p on p.user_id = f.follower
        where f.followed = ${userId} and not f.accepted
        order by f.created_at desc limit 20`,
      sql`
        select p.public_id, p.name, p.tint, p.stats,
          (select count(*)::int from cheers c
            where c.to_user = p.user_id and c.lesson_id = p.stats->>'lastLesson') as cheers,
          exists (select 1 from cheers c where c.to_user = p.user_id
            and c.lesson_id = p.stats->>'lastLesson' and c.from_user = ${userId}) as cheered
        from follows f join profiles p on p.user_id = f.followed
        where f.follower = ${userId} and f.accepted and p.visible and p.stats->>'lastLesson' is not null
          and p.stats->>'lastDay' >= (current_date - 30)::text
        order by p.stats->>'lastDay' desc limit 6`,
      sql`
        select p.public_id, p.name, p.tint, c.lesson_id
        from cheers c join profiles p on p.user_id = c.from_user
        where c.to_user = ${userId} and p.visible and c.created_at > now() - interval '14 days'
        order by c.created_at desc limit 5`,
    ]),
  ]);
  return {
    ...card!,
    named: mine.named,
    visible: mine.visible,
    requests: requests.map((row) => ({ ...brief(row), level: (row.stats ?? noStats).level })),
    news: news.map((row) => ({
      person: brief(row),
      lesson: row.stats.lastLesson,
      day: row.stats.lastDay,
      cheers: row.cheers,
      cheered: row.cheered,
    })),
    cheers: cheers.map((row) => ({ person: brief(row), lesson: row.lesson_id })),
  };
}

/** Acha a conta pelo endereço público. Quem se escondeu não existe para os outros. */
async function findVisible(publicId: string): Promise<string | null> {
  const [row] = await db()`
    select user_id from profiles where public_id = ${publicId} and visible`;
  return row?.user_id ?? null;
}

export async function loadPerson(
  viewer: string,
  publicId: string,
): Promise<(Card & { follow: Follow; me: boolean }) | null> {
  const userId = await findVisible(publicId);
  if (!userId) return null;
  const [card, [follow]] = await Promise.all([
    loadCard(userId),
    db()`select accepted from follows where follower = ${viewer} and followed = ${userId}`,
  ]);
  return card && { ...card, follow: followOf(follow?.accepted), me: userId === viewer };
}

export type PeopleList = "all" | "following" | "followers";

/** Contas visíveis, com mais XP primeiro. `search` procura no nome. */
export async function listPeople(
  viewer: string,
  list: PeopleList,
  search: string,
): Promise<Person[]> {
  const like = `%${search.replace(/[\\%_]/g, "\\$&")}%`;
  const rows = await db()`
    select p.public_id, p.name, p.tint, p.xp, p.stats, w.xp as week,
      mine.accepted
    from profiles p
    left join weekly_xp w on w.user_id = p.user_id and w.week = ${thisWeek()}::date
    left join follows mine on mine.followed = p.user_id and mine.follower = ${viewer}
    where p.visible and p.user_id <> ${viewer} and p.name ilike ${like}
      and (${list}::text <> 'following' or mine.follower is not null)
      and (${list}::text <> 'followers' or exists (
        select 1 from follows f where f.follower = p.user_id and f.followed = ${viewer} and f.accepted))
    order by p.xp desc, p.created_at limit ${LIST}`;
  return rows.map(toPerson);
}

/** Pede para seguir, ou desiste. false quando a pessoa não existe, se escondeu ou é a própria. */
export async function setFollow(viewer: string, publicId: string, on: boolean): Promise<boolean> {
  const sql = db();
  if (!on) {
    // Deixar de seguir vale também para quem se escondeu depois.
    await sql`
      delete from follows using profiles p
      where follower = ${viewer} and followed = p.user_id and p.public_id = ${publicId}`;
    return true;
  }
  const userId = await findVisible(publicId);
  if (!userId || userId === viewer) return false;
  await sql`
    insert into profiles (user_id) values (${viewer}) on conflict do nothing`;
  await sql`
    insert into follows (follower, followed) values (${viewer}, ${userId}) on conflict do nothing`;
  return true;
}

/** Aceita um pedido, ou o recusa. Recusar serve também para tirar um seguidor. */
export async function answerFollow(
  viewer: string,
  publicId: string,
  accept: boolean,
): Promise<boolean> {
  const sql = db();
  const rows = accept
    ? await sql`
        update follows set accepted = true from profiles p
        where followed = ${viewer} and follower = p.user_id and p.public_id = ${publicId}
        returning 1`
    : await sql`
        delete from follows using profiles p
        where followed = ${viewer} and follower = p.user_id and p.public_id = ${publicId}
        returning 1`;
  return rows.length > 0;
}

/** Só dá para comemorar a última lição de quem se segue. */
export async function cheer(viewer: string, publicId: string, lesson: string): Promise<boolean> {
  const rows = await db()`
    insert into cheers (from_user, to_user, lesson_id)
    select f.follower, p.user_id, ${lesson}
    from follows f join profiles p on p.user_id = f.followed
    where f.follower = ${viewer} and f.accepted and p.public_id = ${publicId} and p.visible
      and p.stats->>'lastLesson' = ${lesson}
    on conflict (from_user, to_user, lesson_id) do update set lesson_id = excluded.lesson_id
    returning 1`;
  return rows.length > 0;
}

export async function updateProfile(
  userId: string,
  change: { name?: string; onlyIfUnnamed?: boolean; tint?: Tint; visible?: boolean },
) {
  const { name = null, onlyIfUnnamed = false, tint = null, visible = null } = change;
  await db()`
    insert into profiles (user_id, name, named, tint, visible)
    values (${userId}, coalesce(${name}, 'Capivara ' || (1000 + floor(random() * 9000))::int),
      ${name !== null}, coalesce(${tint}, 'cobalt'), coalesce(${visible}::boolean, true))
    on conflict (user_id) do update set
      name = case when ${name}::text is null or (${onlyIfUnnamed} and profiles.named)
        then profiles.name else ${name} end,
      named = profiles.named or ${name !== null},
      tint = coalesce(${tint}, profiles.tint),
      visible = coalesce(${visible}::boolean, profiles.visible)`;
}
