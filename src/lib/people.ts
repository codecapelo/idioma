import type { Stats } from "./profile.ts";

export const NAME_MAX = 30;
export const TINTS = ["cobalt", "tomato", "copper", "bougainvillea", "yolk", "ink"] as const;
export type Tint = (typeof TINTS)[number];

/** Se eu sigo alguém: não, pedi e espero resposta, ou sim. */
export type Follow = "none" | "asked" | "on";

/** Uma conta na lista de pessoas. O e-mail nunca sai do servidor. */
export type Person = {
  id: string;
  name: string;
  tint: Tint;
  xp: number;
  /** XP desta semana. */
  week: number;
  level: string;
  follow: Follow;
};

export type Card = Omit<Person, "follow" | "week"> & {
  /** Data ISO do cadastro. */
  since: string;
  following: number;
  followers: number;
  podiums: number;
  stats: Stats;
  /** XP por semana, com a segunda-feira como chave. */
  weeks: Record<string, number>;
};

/** A última lição de alguém que eu sigo. */
export type News = {
  person: Pick<Person, "id" | "name" | "tint">;
  lesson: string;
  day: string;
  cheers: number;
  cheered: boolean;
};

export type Me = Card & {
  named: boolean;
  visible: boolean;
  /** Quem pediu para me seguir e espera resposta. */
  requests: Pick<Person, "id" | "name" | "tint" | "level">[];
  news: News[];
  /** Quem comemorou minhas lições há pouco. */
  cheers: { person: Pick<Person, "id" | "name" | "tint">; lesson: string }[];
};

/** Limpa um nome digitado. null se não sobrar nome, ou se for um e-mail. */
export function cleanName(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const name = value
    .normalize("NFC")
    // Controles e caracteres invisíveis, que servem para imitar outro nome ou quebrar a linha.
    .replace(/[\p{C}\p{Zl}\p{Zp}]/gu, "")
    .replace(/\s+/g, " ")
    .trim();
  if (!/\p{L}/u.test(name) || name.includes("@") || [...name].length > NAME_MAX) return null;
  return name;
}
