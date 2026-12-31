"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { activeCourse } from "@/courses";
import type { Word } from "@/courses/types";
import type { Exercise } from "@/lib/exercises";
import { speak } from "@/lib/speech";
import type { Verdict } from "@/lib/text";
import { SpeakerIcon } from "./icons";
import { Speech, type Mood } from "./mascot";

type Of<K extends Exercise["kind"]> = Extract<Exercise, { kind: K }>;

const target = activeCourse.id;
const targetName = activeCourse.name.toLowerCase();

/** Clique de mouse não rouba o foco, para o Enter continuar verificando. */
const keepFocus = (event: MouseEvent) => event.preventDefault();

export function Options({
  options,
  answer,
  value,
  verdict,
  lang,
  silent = false,
  onChange,
}: {
  options: string[];
  answer: string;
  value: string;
  verdict: Verdict | null;
  lang: string;
  /** Opções que são frases explicativas, e não algo para ouvir. */
  silent?: boolean;
  onChange: (value: string) => void;
}) {
  return (
    <div className="options" role="group" aria-label="Opções">
      {options.map((option, i) => (
        <button
          key={option}
          type="button"
          className="option"
          lang={lang}
          aria-pressed={value === option}
          disabled={verdict !== null}
          data-result={
            verdict === null
              ? undefined
              : option === answer
                ? "right"
                : option === value
                  ? "wrong"
                  : undefined
          }
          onClick={() => {
            onChange(option);
            if (lang === target && !silent) speak(option);
          }}
        >
          <kbd aria-hidden="true">{i + 1}</kbd>
          {option}
        </button>
      ))}
    </div>
  );
}

export function Choice({
  exercise,
  value,
  verdict,
  mood,
  onChange,
}: {
  exercise: Of<"choice">;
  value: string;
  verdict: Verdict | null;
  mood: Mood;
  onChange: (value: string) => void;
}) {
  const fromPt = exercise.from === "pt";
  const shown = fromPt ? exercise.word.pt : exercise.word.target;

  useEffect(() => {
    if (!fromPt) speak(exercise.word.target);
  }, [exercise, fromPt]);

  return (
    <>
      <h1 className="ask">{fromPt ? `Como se diz em ${targetName}?` : "O que quer dizer?"}</h1>
      <Speech mood={mood}>
        <p className="prompt" lang={fromPt ? undefined : target}>
          {!fromPt && <SpeakButton text={shown} />}
          {shown}
        </p>
        {exercise.context && (
          <Context word={exercise.word} from={exercise.from} in={exercise.context} />
        )}
      </Speech>
      <Options
        options={exercise.options}
        answer={exercise.answer}
        value={value}
        verdict={verdict}
        lang={fromPt ? target : "pt-BR"}
        onChange={onChange}
      />
    </>
  );
}

/** A palavra numa frase. Do português para o espanhol, só a tradução, para não dar a resposta. */
function Context({ word, from, in: sentence }: { word: Word; from: "pt" | "target"; in: Word }) {
  if (from === "pt") return <p className="translation">Como em “{sentence.pt}”</p>;
  const bare = word.target.replace(/^(el|la|los|las) /, "");
  const at = sentence.target.toLowerCase().indexOf(bare.toLowerCase());
  if (at < 0) return null;
  return (
    <p className="translation" lang={target}>
      {sentence.target.slice(0, at)}
      <b>{sentence.target.slice(at, at + bare.length)}</b>
      {sentence.target.slice(at + bare.length)}
    </p>
  );
}

export function SpeakButton({ text }: { text: string }) {
  return (
    <button
      type="button"
      className="icon-button"
      data-own-enter
      aria-label="Ouvir de novo"
      onMouseDown={keepFocus}
      onClick={() => speak(text)}
    >
      <SpeakerIcon />
    </button>
  );
}

export function Gap({
  exercise,
  value,
  verdict,
  mood,
  onChange,
}: {
  exercise: Of<"gap">;
  value: string;
  verdict: Verdict | null;
  mood: Mood;
  onChange: (value: string) => void;
}) {
  const filled = exercise.capitalized ? value.charAt(0).toUpperCase() + value.slice(1) : value;
  return (
    <>
      <h1 className="ask">Complete a frase</h1>
      <Speech mood={mood}>
        <p className="prompt" lang={target}>
          {exercise.before}
          <span className="blank" data-filled={value !== ""}>
            {filled || <span className="sr-only">lacuna</span>}
          </span>
          {exercise.after}
        </p>
        <p className="translation">{exercise.sentence.pt}</p>
      </Speech>
      <Options
        options={exercise.options}
        answer={exercise.sentence.gap}
        value={value}
        verdict={verdict}
        lang={target}
        onChange={onChange}
      />
    </>
  );
}

export function Match({
  exercise,
  onDone,
}: {
  exercise: Of<"match">;
  onDone: (missed: Set<string>) => void;
}) {
  type Pick = { side: "pt" | "target"; index: number };
  const [picked, setPicked] = useState<Pick | null>(null);
  const [matched, setMatched] = useState<number[]>([]);
  const [wrong, setWrong] = useState<[Pick, Pick] | null>(null);
  const [missed, setMissed] = useState<Set<string>>(new Set());

  useEffect(() => {
    if (!wrong) return;
    const timer = setTimeout(() => setWrong(null), 600);
    return () => clearTimeout(timer);
  }, [wrong]);

  function pick(next: Pick) {
    if (next.side === "target") speak(exercise.pairs[next.index].word.target);
    setWrong(null);
    if (!picked || picked.side === next.side) {
      setPicked(picked?.side === next.side && picked.index === next.index ? null : next);
      return;
    }
    setPicked(null);
    if (picked.index !== next.index) {
      setWrong([picked, next]);
      setMissed(
        new Set([
          ...missed,
          exercise.pairs[picked.index].itemId,
          exercise.pairs[next.index].itemId,
        ]),
      );
      return;
    }
    const all = [...matched, next.index];
    setMatched(all);
    if (all.length === exercise.pairs.length) onDone(missed);
  }

  const column = (side: Pick["side"], order: number[]) => (
    <div className="match-column">
      {order.map((index) => {
        const isWrong = wrong?.some((w) => w.side === side && w.index === index);
        return (
          <button
            key={index}
            type="button"
            className="option"
            lang={side === "target" ? target : "pt-BR"}
            disabled={matched.includes(index)}
            aria-pressed={picked?.side === side && picked.index === index}
            data-result={matched.includes(index) ? "right" : isWrong ? "wrong" : undefined}
            onMouseDown={keepFocus}
            onClick={() => pick({ side, index })}
          >
            {exercise.pairs[index].word[side]}
          </button>
        );
      })}
    </div>
  );

  return (
    <>
      <h1 className="ask">Forme os pares</h1>
      <div className="match" data-own-enter>
        {column("pt", exercise.left)}
        {column("target", exercise.right)}
      </div>
    </>
  );
}

export function Tiles({
  exercise,
  locked,
  mood,
  onChange,
  onSkipListening,
}: {
  exercise: Of<"build" | "listen" | "read">;
  locked: boolean;
  mood: Mood;
  onChange: (value: string) => void;
  onSkipListening: () => void;
}) {
  const [chosen, setChosen] = useState<number[]>([]);
  const listening = exercise.kind === "listen";
  const reading = exercise.kind === "read";
  const { target: sentence, pt } = exercise.sentence;

  useEffect(() => {
    if (listening || reading) speak(sentence);
  }, [listening, reading, sentence]);

  function update(next: number[]) {
    setChosen(next);
    onChange(next.map((i) => exercise.tiles[i]).join(" "));
  }

  return (
    <>
      <h1 className="ask">
        {listening
          ? "Monte a frase que você ouvir"
          : `Monte a frase em ${reading ? "português" : targetName}`}
      </h1>
      {!listening && (
        <Speech mood={mood}>
          <p className="prompt" lang={reading ? target : undefined}>
            {reading && <SpeakButton text={sentence} />}
            {reading ? sentence : pt}
          </p>
        </Speech>
      )}
      {listening && (
        <Speech mood={mood}>
          <ListenControls text={sentence} />
        </Speech>
      )}

      <div className="bank" data-own-enter lang={reading ? "pt-BR" : target}>
        <div className="bank-line" role="group" aria-label="Sua frase">
          {chosen.map((i) => (
            <button
              key={i}
              type="button"
              className="piece"
              disabled={locked}
              onMouseDown={keepFocus}
              onClick={() => update(chosen.filter((c) => c !== i))}
            >
              {exercise.tiles[i]}
            </button>
          ))}
        </div>
        <div className="bank-pool" role="group" aria-label="Palavras disponíveis">
          {exercise.tiles.map((tile, i) => (
            <button
              key={i}
              type="button"
              className="piece"
              disabled={locked || chosen.includes(i)}
              data-used={chosen.includes(i)}
              onMouseDown={keepFocus}
              onClick={() => {
                if (!listening && !reading) speak(tile);
                update([...chosen, i]);
              }}
            >
              {tile}
            </button>
          ))}
        </div>
      </div>

      {listening && !locked && (
        <button type="button" className="text-button" data-own-enter onClick={onSkipListening}>
          Não posso ouvir agora
        </button>
      )}
    </>
  );
}

function ListenControls({ text }: { text: string }) {
  return (
    <div className="listen" data-own-enter>
      <button
        type="button"
        className="listen-main"
        aria-label="Ouvir de novo"
        onMouseDown={keepFocus}
        onClick={() => speak(text)}
      >
        <SpeakerIcon size={40} />
      </button>
      <button
        type="button"
        className="button button-white"
        onMouseDown={keepFocus}
        onClick={() => speak(text, { slow: true })}
      >
        Ouvir devagar
      </button>
    </div>
  );
}

const SPECIAL = ["á", "é", "í", "ó", "ú", "ñ"];

export function TypeAnswer({
  exercise,
  value,
  locked,
  mood,
  onChange,
  onSkipListening,
}: {
  exercise: Of<"type" | "dictation">;
  value: string;
  locked: boolean;
  mood: Mood;
  onChange: (value: string) => void;
  onSkipListening: () => void;
}) {
  const input = useRef<HTMLInputElement>(null);
  const [pieces, setPieces] = useState(false);
  const listening = exercise.kind === "dictation";
  const { target: sentence, pt } = exercise.sentence;

  useEffect(() => {
    if (listening) speak(sentence);
  }, [listening, sentence]);

  if (pieces) {
    return (
      <Tiles
        exercise={{ ...exercise, kind: listening ? "listen" : "build" }}
        locked={locked}
        mood={mood}
        onChange={onChange}
        onSkipListening={onSkipListening}
      />
    );
  }

  function insert(char: string) {
    const field = input.current;
    if (!field) return;
    field.setRangeText(char, field.selectionStart ?? 0, field.selectionEnd ?? 0, "end");
    onChange(field.value);
  }

  return (
    <>
      <h1 className="ask">{listening ? "Escreva o que você ouvir" : `Escreva em ${targetName}`}</h1>
      <Speech mood={mood}>
        {listening ? <ListenControls text={sentence} /> : <p className="prompt">{pt}</p>}
      </Speech>
      <input
        ref={input}
        className="field"
        lang={target}
        value={value}
        readOnly={locked}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Digite a frase inteira"
        aria-label={listening ? "O que você ouviu" : `Sua tradução em ${targetName}`}
        autoFocus
        autoComplete="off"
        autoCapitalize="off"
        autoCorrect="off"
        spellCheck={false}
        enterKeyHint="done"
      />
      <div className="accents" data-own-enter>
        <span>Letras com acento, se precisar:</span>
        {SPECIAL.map((char) => (
          <button
            key={char}
            type="button"
            className="accent"
            disabled={locked}
            onMouseDown={keepFocus}
            onClick={() => insert(char)}
          >
            {char}
          </button>
        ))}
      </div>
      {!locked && (
        <div className="speak-links" data-own-enter>
          <button
            type="button"
            className="text-button"
            onClick={() => {
              onChange("");
              setPieces(true);
            }}
          >
            Montar com peças
          </button>
          {listening && (
            <button type="button" className="text-button" onClick={onSkipListening}>
              Não posso ouvir agora
            </button>
          )}
        </div>
      )}
    </>
  );
}
