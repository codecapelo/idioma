export const MAX_HEARTS = 5;
export const HEART_MS = 30 * 60 * 1000;
export const DAILY_GOAL = 30;
export const LESSON_XP = 10;
export const PERFECT_BONUS = 5;
export const PRACTICE_XP = 5;

const DAY_MS = 24 * 60 * 60 * 1000;
/** Dias até a próxima revisão, por nível de domínio do item. */
const INTERVALS = [0, 1, 3, 7, 14, 30];

export type Memory = { level: number; due: number };

export type Progress = {
  done: string[];
  /** XP por dia local, no formato AAAA-MM-DD. A sequência de dias sai daqui. */
  days: Record<string, number>;
  hearts: number;
  /** Momento a partir do qual conta a recuperação da próxima vida. */
  heartsAt: number;
  items: Record<string, Memory>;
};

export const initialProgress: Progress = {
  done: [],
  days: {},
  hearts: MAX_HEARTS,
  heartsAt: 0,
  items: {},
};

export function dayKey(time: number): string {
  const d = new Date(time);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export function totalXp(p: Progress): number {
  return Object.values(p.days).reduce((sum, xp) => sum + xp, 0);
}

export function xpToday(p: Progress, now: number): number {
  return p.days[dayKey(now)] ?? 0;
}

/** Dias seguidos com XP. Hoje ainda sem estudo não quebra a sequência. */
export function streak(p: Progress, now: number): number {
  // Meio-dia evita pular ou repetir um dia na mudança de horário de verão.
  const day = new Date(now);
  day.setHours(12, 0, 0, 0);
  if (!p.days[dayKey(day.getTime())]) day.setDate(day.getDate() - 1);
  let count = 0;
  while (p.days[dayKey(day.getTime())]) {
    count++;
    day.setDate(day.getDate() - 1);
  }
  return count;
}

export function hearts(p: Progress, now: number): number {
  const regained = Math.max(0, Math.floor((now - p.heartsAt) / HEART_MS));
  return Math.min(MAX_HEARTS, p.hearts + regained);
}

/** Milissegundos até a próxima vida, ou null com todas cheias. */
export function nextHeartIn(p: Progress, now: number): number | null {
  if (hearts(p, now) >= MAX_HEARTS) return null;
  return HEART_MS - (Math.max(0, now - p.heartsAt) % HEART_MS);
}

function setHearts(p: Progress, value: number, now: number): Progress {
  const current = hearts(p, now);
  // Preserva a fração de tempo já esperada, a menos que estivesse cheio.
  const heartsAt =
    current >= MAX_HEARTS ? now : now - (Math.max(0, now - p.heartsAt) % HEART_MS);
  return { ...p, hearts: Math.min(MAX_HEARTS, Math.max(0, value)), heartsAt };
}

export function loseHeart(p: Progress, now: number): Progress {
  return setHearts(p, hearts(p, now) - 1, now);
}

/** Registra um acerto ou erro na repetição espaçada. */
export function recordAnswer(
  p: Progress,
  itemId: string,
  correct: boolean,
  now: number,
): Progress {
  const previous = p.items[itemId];
  if (!correct) {
    return { ...p, items: { ...p.items, [itemId]: { level: 0, due: now } } };
  }
  // Acertar de novo antes da hora não faz o item subir de nível.
  if (previous && previous.due > now) return p;
  const level = Math.min(INTERVALS.length - 1, (previous?.level ?? 0) + 1);
  return {
    ...p,
    items: { ...p.items, [itemId]: { level, due: now + INTERVALS[level] * DAY_MS } },
  };
}

/** Itens para praticar: primeiro os vencidos, depois os menos dominados. */
export function practiceItems(p: Progress, now: number, limit = 10): string[] {
  return Object.entries(p.items)
    .sort(([, a], [, b]) => {
      const dueA = a.due <= now;
      const dueB = b.due <= now;
      if (dueA !== dueB) return dueA ? -1 : 1;
      return a.level - b.level || a.due - b.due;
    })
    .slice(0, limit)
    .map(([id]) => id);
}

export function dueCount(p: Progress, now: number): number {
  return Object.values(p.items).filter((item) => item.due <= now).length;
}

function addXp(p: Progress, xp: number, now: number): Progress {
  const key = dayKey(now);
  return { ...p, days: { ...p.days, [key]: (p.days[key] ?? 0) + xp } };
}

export function lessonXp(mistakes: number): number {
  return LESSON_XP + (mistakes === 0 ? PERFECT_BONUS : 0);
}

export function finishLesson(
  p: Progress,
  lessonId: string,
  mistakes: number,
  now: number,
): Progress {
  const done = p.done.includes(lessonId) ? p.done : [...p.done, lessonId];
  return addXp({ ...p, done }, lessonXp(mistakes), now);
}

/** Praticar dá menos XP, mas devolve uma vida. */
export function finishPractice(p: Progress, now: number): Progress {
  return addXp(setHearts(p, hearts(p, now) + 1, now), PRACTICE_XP, now);
}

/** Primeira lição ainda não feita, na ordem do curso. */
export function currentLessonId(p: Progress, orderedIds: string[]): string | undefined {
  return orderedIds.find((id) => !p.done.includes(id));
}

export function isUnlocked(p: Progress, orderedIds: string[], id: string): boolean {
  return p.done.includes(id) || currentLessonId(p, orderedIds) === id;
}

/** Lê o que estava salvo; qualquer coisa fora do formato volta ao início. */
export function parseProgress(raw: string | null): Progress {
  if (!raw) return initialProgress;
  try {
    const data = JSON.parse(raw) as Partial<Progress> | null;
    const isRecord = (v: unknown) => typeof v === "object" && v !== null && !Array.isArray(v);
    if (
      !data ||
      !Array.isArray(data.done) ||
      !isRecord(data.days) ||
      !isRecord(data.items) ||
      !Number.isFinite(data.hearts) ||
      !Number.isFinite(data.heartsAt)
    ) {
      return initialProgress;
    }
    return data as Progress;
  } catch {
    return initialProgress;
  }
}
