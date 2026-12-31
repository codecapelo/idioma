/** Minúsculas, sem pontuação e com espaços simples. Mantém os acentos. */
export function normalize(text: string): string {
  return text
    .normalize("NFC")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/** Tira acentos e trema, mas preserva o ñ: ano e año são palavras diferentes. */
export function stripAccents(text: string): string {
  return text
    .normalize("NFD")
    .replace(/n\u0303/g, "ñ")
    .replace(/[\u0300-\u036f]/g, "")
    .normalize("NFC");
}

export type Verdict = "right" | "accent" | "wrong";

/**
 * Compara a resposta com as formas aceitas. Não há tolerância a erro de uma
 * letra de propósito: entre português e espanhol, uma letra costuma ser
 * justamente o que se está aprendendo (conta/cuenta, com/con).
 */
export function compare(answer: string, accepted: string[]): Verdict {
  const given = normalize(answer);
  if (!given) return "wrong";
  const forms = accepted.map(normalize);
  if (forms.includes(given)) return "right";
  const loose = stripAccents(given);
  return forms.some((form) => stripAccents(form) === loose) ? "accent" : "wrong";
}

/** Verdadeiro quando a única falha que conta é ter escrito n no lugar de ñ. */
export function missedOnlyEnye(answer: string, accepted: string[]): boolean {
  const flat = (text: string) => stripAccents(normalize(text)).replace(/ñ/g, "n");
  return (
    compare(answer, accepted) === "wrong" && accepted.some((form) => flat(form) === flat(answer))
  );
}

/** Peças do banco de palavras: a primeira perde a maiúscula para não entregar a ordem. */
export function toTiles(sentence: string): string[] {
  const words = sentence.match(/[\p{L}\p{N}]+/gu) ?? [];
  return words.map((word, i) => (i === 0 ? word.toLowerCase() : word));
}

/** Separa a frase em volta da palavra que vira lacuna. */
export function splitAtWord(sentence: string, word: string) {
  for (const match of sentence.matchAll(/[\p{L}\p{N}]+/gu)) {
    if (match[0].toLowerCase() !== word.toLowerCase()) continue;
    const start = match.index;
    return {
      before: sentence.slice(0, start),
      word: match[0],
      after: sentence.slice(start + match[0].length),
    };
  }
  return null;
}
