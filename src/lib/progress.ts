export const MAX_HEARTS = 5;
/** Fase inicial: errar não custa vida e nada trava. Volte para false para religar as vidas. */
export const INFINITE_HEARTS = true;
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
  /** Identifica este aparelho na contagem de XP. Muda quando o progresso é zerado. */
  device: string;
  done: string[];
  /**
   * XP por dia local (AAAA-MM-DD) e por aparelho. Cada aparelho só aumenta o
   * próprio número; assim dá para juntar dois aparelhos sem perder nem dobrar XP.
   */
  days: Record<string, Record<string, number>>;
  hearts: number;
  /** Momento a partir do qual conta a recuperação da próxima vida. */
  heartsAt: number;
  /** Última vez que as vidas mudaram; na fusão, vale a mudança mais recente. */
  heartsRev: number;
  items: Record<string, Memory>;
};

export function newProgress(device: string): Progress {
  return {
    device,
    done: [],
    days: {},
    hearts: MAX_HEARTS,
    heartsAt: 0,
    heartsRev: 0,
    items: {},
  };
}

export function dayKey(time: number): string {
  const d = new Date(time);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export function totalXp(p: Progress): number {
  return Object.keys(p.days).reduce((sum, day) => sum + xpOn(p, day), 0);
}

function xpOn(p: Progress, day: string): number {
  return Object.values(p.days[day] ?? {}).reduce((sum, xp) => sum + xp, 0);
}

export function xpToday(p: Progress, now: number): number {
  return xpOn(p, dayKey(now));
}

/** Dias seguidos com XP. Hoje ainda sem estudo não quebra a sequência. */
export function streak(p: Progress, now: number): number {
  // Meio-dia evita pular ou repetir um dia na mudança de horário de verão.
  const day = new Date(now);
  day.setHours(12, 0, 0, 0);
  if (!xpOn(p, dayKey(day.getTime()))) day.setDate(day.getDate() - 1);
  let count = 0;
  while (xpOn(p, dayKey(day.getTime()))) {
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
  const heartsAt = current >= MAX_HEARTS ? now : now - (Math.max(0, now - p.heartsAt) % HEART_MS);
  return { ...p, hearts: Math.min(MAX_HEARTS, Math.max(0, value)), heartsAt, heartsRev: now };
}

export function loseHeart(p: Progress, now: number): Progress {
  return setHearts(p, hearts(p, now) - 1, now);
}

/** Registra um acerto ou erro na repetição espaçada. */
export function recordAnswer(p: Progress, itemId: string, correct: boolean, now: number): Progress {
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
  const day = p.days[key] ?? {};
  return {
    ...p,
    days: { ...p.days, [key]: { ...day, [p.device]: (day[p.device] ?? 0) + xp } },
  };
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

/**
 * Lição sugerida: a próxima ainda não feita depois da última concluída. Todas ficam abertas,
 * então quem pula para outra unidade segue dali; no fim, voltam as que ficaram para trás.
 */
export function currentLessonId(p: Progress, orderedIds: string[]): string | undefined {
  const last = p.done.findLast((id) => orderedIds.includes(id));
  const next = last ? orderedIds.indexOf(last) + 1 : 0;
  return [...orderedIds.slice(next), ...orderedIds.slice(0, next)].find(
    (id) => !p.done.includes(id),
  );
}

/** Quando o item foi respondido pela última vez, deduzido da data de revisão. */
function answeredAt(memory: Memory): number {
  return memory.due - INTERVALS[memory.level] * DAY_MS;
}

function newerMemory(a: Memory | undefined, b: Memory): Memory {
  if (!a) return b;
  const diff = answeredAt(a) - answeredAt(b);
  if (diff !== 0) return diff > 0 ? a : b;
  // Mesmo instante: fica o menos dominado, para revisar de novo.
  return a.level <= b.level ? a : b;
}

/**
 * Junta o progresso de dois aparelhos. A ordem e a repetição não mudam o
 * resultado, então sincronizar de novo depois de uma falha é sempre seguro.
 * O aparelho e a ordem das listas vêm de `local`.
 */
export function mergeProgress(local: Progress, other: Progress): Progress {
  const days = { ...local.days };
  for (const [day, counts] of Object.entries(other.days)) {
    const merged = { ...days[day] };
    for (const [device, xp] of Object.entries(counts)) {
      merged[device] = Math.max(merged[device] ?? 0, xp);
    }
    days[day] = merged;
  }

  const items = { ...local.items };
  for (const [id, memory] of Object.entries(other.items)) {
    items[id] = newerMemory(items[id], memory);
  }

  const otherHearts =
    other.heartsRev > local.heartsRev ||
    (other.heartsRev === local.heartsRev &&
      (other.hearts < local.hearts ||
        (other.hearts === local.hearts && other.heartsAt > local.heartsAt)));
  const { hearts, heartsAt, heartsRev } = otherHearts ? other : local;

  return {
    device: local.device,
    done: [...new Set([...local.done, ...other.done])],
    days,
    hearts,
    heartsAt,
    heartsRev,
    items,
  };
}

const DEVICE = /^[a-z0-9-]{1,40}$/;
const DAY = /^\d{4}-\d{2}-\d{2}$/;
const LESSON = /^[a-z0-9-]{1,60}$/;
const ITEM = /^[a-z0-9-]{1,60}:[ws]\d{1,3}$/;
const MAX_ITEMS = 20_000;

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const isCount = (value: unknown): value is number =>
  Number.isSafeInteger(value) && (value as number) >= 0;

/**
 * Lê um progresso que veio de fora (armazenamento ou rede). Entradas inválidas
 * são descartadas; se o formato geral estiver errado, devolve null.
 */
export function readProgress(data: unknown, device: string, now: number): Progress | null {
  if (
    !isRecord(data) ||
    !Array.isArray(data.done) ||
    !isRecord(data.days) ||
    !isRecord(data.items) ||
    !isCount(data.hearts) ||
    !isCount(data.heartsAt)
  ) {
    return null;
  }

  const own = typeof data.device === "string" && DEVICE.test(data.device) ? data.device : device;

  const days: Progress["days"] = {};
  for (const [day, value] of Object.entries(data.days).slice(0, MAX_ITEMS)) {
    if (!DAY.test(day)) continue;
    // A primeira versão guardava só o total do dia.
    const counts = isRecord(value) ? value : { [own]: value };
    const valid = Object.entries(counts).filter(
      (entry): entry is [string, number] => DEVICE.test(entry[0]) && isCount(entry[1]),
    );
    if (valid.length > 0) days[day] = Object.fromEntries(valid);
  }

  const items: Progress["items"] = {};
  for (const [id, value] of Object.entries(data.items).slice(0, MAX_ITEMS)) {
    if (!ITEM.test(id) || !isRecord(value)) continue;
    const { level, due } = value;
    if (!isCount(level) || level >= INTERVALS.length || !isCount(due)) continue;
    items[id] = { level, due };
  }

  return {
    device: own,
    done: [
      ...new Set(data.done.filter((id): id is string => typeof id === "string" && LESSON.test(id))),
    ].slice(0, MAX_ITEMS),
    days,
    hearts: Math.min(MAX_HEARTS, data.hearts),
    // Um relógio adiantado não pode travar as vidas para sempre.
    heartsAt: Math.min(data.heartsAt, now),
    heartsRev: Math.min(isCount(data.heartsRev) ? data.heartsRev : data.heartsAt, now),
    items,
  };
}
