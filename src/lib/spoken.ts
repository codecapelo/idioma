import { normalize, stripAccents } from "./text.ts";

/** O transcritor às vezes escreve números com algarismos. */
const NUMBERS: Record<string, string> = {
  "1": "uno",
  "2": "dos",
  "3": "tres",
  "4": "cuatro",
  "5": "cinco",
  "6": "seis",
  "7": "siete",
  "8": "ocho",
  "9": "nueve",
  "10": "diez",
  "11": "once",
  "12": "doce",
  "20": "veinte",
  "100": "cien",
};

const tokens = (text: string) =>
  stripAccents(normalize(text))
    .split(" ")
    .filter(Boolean)
    .map((word) => NUMBERS[word] ?? word);

export type SpokenWord = { text: string; ok: boolean };

/**
 * Compara a frase pedida com o que o transcritor ouviu e marca palavra por palavra. A ordem
 * conta: vale a maior sequência em comum. Acento gráfico não conta, porque não se ouve.
 */
export function compareSpoken(target: string, heard: string) {
  const shown = target.match(/\S+/g) ?? [];
  const want = shown.map((word) => tokens(word).join(""));
  const got = tokens(heard);

  // "por qué" e "porque" soam igual: se tudo junto bate, está certo.
  if (want.join("") === got.join("")) {
    return { words: shown.map((text) => ({ text, ok: true })), passed: true };
  }

  const longest = Array.from({ length: want.length + 1 }, () => Array(got.length + 1).fill(0));
  for (let i = want.length - 1; i >= 0; i--) {
    for (let j = got.length - 1; j >= 0; j--) {
      longest[i][j] =
        want[i] === got[j]
          ? longest[i + 1][j + 1] + 1
          : Math.max(longest[i + 1][j], longest[i][j + 1]);
    }
  }
  const words: SpokenWord[] = [];
  let j = 0;
  for (let i = 0; i < want.length; i++) {
    while (j < got.length && want[i] !== got[j] && longest[i][j + 1] >= longest[i][j]) j++;
    const ok = j < got.length && want[i] === got[j];
    if (ok) j++;
    words.push({ text: shown[i], ok });
  }
  const missed = words.filter((word) => !word.ok).length;
  // Uma palavra a cada cinco pode falhar; em frase curta, nenhuma.
  return { words, passed: missed <= Math.floor(words.length / 5) };
}
