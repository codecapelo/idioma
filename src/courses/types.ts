export type Word = {
  /** No idioma estudado. */
  target: string;
  /** Em português. */
  pt: string;
};

export type Sentence = {
  target: string;
  pt: string;
  /** Outras traduções aceitas quando a pessoa escreve ou monta a frase. */
  alt?: string[];
  /** Peças erradas do banco de palavras, de preferência portunhol. */
  decoys: string[];
  /** Palavra da frase que vira lacuna, e as opções erradas para ela. */
  gap: string;
  gapWrong: string[];
  /** Explicação curta mostrada quando a pessoa erra. */
  why?: string;
};

/** Uma fala da cena. Com `gap`, ela volta como exercício, com uma palavra a completar. */
export type Line = Word & { who: string; gap?: string; gapWrong?: string[] };

export type Question = { ask: string; right: string; wrong: string[] };

/** A situação em que a lição acontece: um diálogo ou texto curto e perguntas sobre ele. */
export type Scene = {
  /** Onde e quem, em português. */
  setting: string;
  /** Idioma das perguntas: em português nos níveis A, no idioma estudado daí em diante. */
  asked: "pt" | "target";
  lines: Line[];
  questions: Question[];
};

export type Lesson = {
  id: string;
  title: string;
  tip: { title: string; body: string };
  words: Word[];
  sentences: Sentence[];
  scene?: Scene;
};

export type Unit = {
  id: string;
  title: string;
  description: string;
  /** Sempre quatro lições: cada uma pinta um azulejo do medalhão 2x2. */
  lessons: [Lesson, Lesson, Lesson, Lesson];
};

export type Section = {
  id: string;
  title: string;
  /** Nível aproximado, na escala europeia. */
  level: string;
  /** O que a pessoa vai conseguir dizer, no idioma estudado. */
  goal: string;
  goalPt: string;
  /** Só nas áreas: a cena da capivara que vale para a área inteira. */
  scene?: "doctor" | "market";
  units: Unit[];
};

export type Block = {
  title?: string;
  text?: string;
  table?: { head: string[]; rows: string[][] };
  /** Texto-modelo no idioma estudado, um parágrafo por linha. */
  model?: string;
};

/** Um assunto de gramática ou de escrita: explicação e frases para treinar. */
export type Topic = {
  id: string;
  kind: "grammar" | "writing";
  title: string;
  level: string;
  summary: string;
  blocks: Block[];
  sentences: Sentence[];
};

export type Course = {
  id: string;
  name: string;
  /** Vozes do aparelho usadas quando a gravação não carrega, em ordem de preferência. */
  voices: string[];
  /** A trilha principal, em ordem de dificuldade. */
  sections: Section[];
  /** Espanhol para uma profissão ou assunto, fora da trilha principal. */
  areas: Section[];
  topics: Topic[];
};
