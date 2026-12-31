import { activeCourse, findLesson, lessonIds, listLessons } from "../courses/index.ts";
import { LEVELS } from "../courses/levels.ts";
import type { Course } from "../courses/types.ts";
import { currentLessonId, dayKey, type Progress } from "./progress.ts";

/** Item que já passou por esta quantidade de revisões certas conta como dominado. */
const MASTERED = 3;
/** XP numa semana para subir de divisão. */
export const LEAGUE_XP = 100;
export const DIVISIONS = ["Barro", "Cobre", "Prata", "Ouro", "Cobalto", "Diamante"] as const;

/** O resumo de um progresso: cabe no perfil e não leva as respostas da pessoa. */
export type Stats = {
  /** Nível e seção em que a pessoa estuda agora. */
  level: string;
  section: string;
  /** Lições da trilha feitas em cada nível. */
  levels: Record<string, number>;
  lessons: number;
  units: number;
  topics: number;
  /** Palavras dominadas. */
  words: number;
  /** Sequência que termina em lastDay. */
  streak: number;
  best: number;
  lastDay: string | null;
  lastLesson: string | null;
};

const DAY = 24 * 60 * 60 * 1000;
const utc = (day: string) => Date.parse(`${day}T00:00:00Z`);
const shift = (day: string, by: number) => new Date(utc(day) + by * DAY).toISOString().slice(0, 10);

/** Dias com XP, em ordem. Datas que não existem ou estão no futuro ficam de fora. */
function studied(p: Progress, now: number): [string, number][] {
  // O relógio de quem estuda pode estar até um dia à frente do servidor.
  const limit = shift(new Date(now).toISOString().slice(0, 10), 1);
  return Object.entries(p.days)
    .map(([day, counts]): [string, number] => [
      day,
      Object.values(counts).reduce((sum, xp) => sum + xp, 0),
    ])
    .filter(
      ([day, xp]) => xp > 0 && day <= limit && !Number.isNaN(utc(day)) && shift(day, 0) === day,
    )
    .sort(([a], [b]) => (a < b ? -1 : 1));
}

export function summarize(p: Progress, now: number, course: Course = activeCourse): Stats {
  const done = new Set(p.done);
  const count = (ids: string[]) => ids.filter((id) => done.has(id)).length;
  const main = lessonIds(course.sections);

  const next = currentLessonId(p, main);
  const section =
    (next && findLesson(course, next)?.section) || course.sections[course.sections.length - 1];

  let run = 0;
  let best = 0;
  let last: string | null = null;
  for (const [day] of studied(p, now)) {
    run = last && shift(last, 1) === day ? run + 1 : 1;
    best = Math.max(best, run);
    last = day;
  }

  const units = [...course.sections, ...course.areas].flatMap((s) => s.units);
  const lessons = listLessons(course).map((ref) => ref.lesson.id);
  return {
    level: section.level,
    section: section.id,
    levels: Object.fromEntries(
      LEVELS.map(({ id }) => [id, count(lessonIds(course.sections.filter((s) => s.level === id)))]),
    ),
    lessons: count(lessons),
    units: units.filter((unit) => unit.lessons.every((lesson) => done.has(lesson.id))).length,
    topics: count(course.topics.map((topic) => topic.id)),
    words: Object.entries(p.items).filter(
      ([id, memory]) => id.includes(":w") && memory.level >= MASTERED,
    ).length,
    streak: run,
    best,
    lastDay: last,
    lastLesson: p.done.findLast((id) => lessons.includes(id)) ?? null,
  };
}

/** Segunda-feira da semana de um dia. */
export function weekOf(day: string): string {
  const weekday = (new Date(utc(day)).getUTCDay() + 6) % 7;
  return shift(day, -weekday);
}

export function weeklyXp(p: Progress, now: number): Record<string, number> {
  const weeks: Record<string, number> = {};
  for (const [day, xp] of studied(p, now)) {
    const week = weekOf(day);
    weeks[week] = (weeks[week] ?? 0) + xp;
  }
  return weeks;
}

/** A sequência só vale se o último dia foi hoje ou ontem, no relógio de quem olha. */
export function liveStreak(stats: Pick<Stats, "streak" | "lastDay">, now: number): number {
  if (!stats.lastDay) return 0;
  return stats.lastDay >= shift(dayKey(now), -1) ? stats.streak : 0;
}

export type League = {
  /** Posição em DIVISIONS. */
  division: number;
  /** Há quantas semanas está nela, contando esta. */
  weeks: number;
  /** XP desta semana. */
  xp: number;
};

/**
 * Cada semana fechada com LEAGUE_XP sobe uma divisão; uma semana em branco desce uma. Sai só do
 * histórico, então dá o mesmo resultado no aparelho e no servidor, sem nada para rodar à meia-noite.
 */
export function league(weeks: Record<string, number>, now: number): League {
  const current = weekOf(dayKey(now));
  const first = Object.keys(weeks).sort()[0];
  let division = 0;
  let stay = 1;
  for (let week = first ?? current; week < current; week = shift(week, 7)) {
    const xp = weeks[week] ?? 0;
    const move = xp >= LEAGUE_XP ? 1 : xp === 0 ? -1 : 0;
    const next = Math.min(DIVISIONS.length - 1, Math.max(0, division + move));
    stay = next === division ? stay + 1 : 1;
    division = next;
  }
  return { division, weeks: stay, xp: weeks[current] ?? 0 };
}

const GOALS = [
  {
    id: "brasa",
    title: "Brasa acesa",
    steps: [3, 7, 14, 30, 60, 100, 200, 365],
    text: (n: number) => `Estude ${n} dias seguidos.`,
  },
  {
    id: "cabeca",
    title: "Cabeça cheia",
    steps: [100, 500, 1000, 2000, 5000, 10_000, 20_000, 50_000],
    text: (n: number) => `Junte ${n.toLocaleString("pt-BR")} XP.`,
  },
  {
    id: "azulejista",
    title: "Azulejista",
    steps: [1, 4, 10, 20, 35, 58],
    text: (n: number) => (n === 1 ? "Complete um mural." : `Complete ${n} murais.`),
  },
  {
    id: "memoria",
    title: "Memória de capivara",
    steps: [10, 50, 150, 300, 600, 1000],
    text: (n: number) => `Domine ${n} palavras na revisão.`,
  },
  {
    id: "regras",
    title: "Regras em dia",
    steps: [1, 5, 12, 20, 32],
    text: (n: number) =>
      n === 1 ? "Treine um assunto de gramática." : `Treine ${n} assuntos de gramática e escrita.`,
  },
  {
    id: "subida",
    title: "Subida",
    steps: [1, 2, 3, 4, 5],
    text: (n: number) => `Chegue à divisão ${DIVISIONS[n]}.`,
  },
] as const;

export type AchievementId = (typeof GOALS)[number]["id"];

export type Achievement = {
  id: AchievementId;
  title: string;
  /** Quantos passos já cumpriu. */
  level: number;
  text: string;
  value: number;
  goal: number;
  complete: boolean;
};
export type Achievements = Achievement[];

/** `division` é a mais alta que a pessoa já alcançou. */
export function achievements(stats: Stats, xp: number, division: number): Achievements {
  const values: Record<AchievementId, number> = {
    brasa: stats.best,
    cabeca: xp,
    azulejista: stats.units,
    memoria: stats.words,
    regras: stats.topics,
    subida: division,
  };
  return GOALS.map(({ id, title, steps, text }) => {
    const value = values[id];
    const level = steps.filter((step) => value >= step).length;
    const goal = steps[Math.min(level, steps.length - 1)];
    return { id, title, level, text: text(goal), value, goal, complete: level === steps.length };
  });
}

/** Lições da trilha em cada nível, para calcular quanto falta. */
export const levelTotals = (course: Course = activeCourse) =>
  Object.fromEntries(
    LEVELS.map(({ id }) => [id, lessonIds(course.sections.filter((s) => s.level === id)).length]),
  );
