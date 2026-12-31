import assert from "node:assert/strict";
import test from "node:test";
import { compareSpoken } from "../src/lib/spoken.ts";

const marks = (target: string, heard: string) =>
  compareSpoken(target, heard)
    .words.map((word) => (word.ok ? "+" : "-"))
    .join("");

test("fala certa: pontuação, acento e algarismo não atrapalham", () => {
  assert.equal(compareSpoken("¿Dónde está el baño?", "Donde esta el baño").passed, true);
  assert.equal(compareSpoken("Son diez pesos", "Son 10 pesos.").passed, true);
  assert.equal(compareSpoken("¿Por qué no viniste?", "Porque no viniste.").passed, true);
});

test("fala errada: mostra qual palavra faltou", () => {
  assert.equal(marks("El coche es rojo", "O coche é roxo"), "-+--");
  assert.equal(marks("El coche es rojo", "El coche es roto"), "+++-");
  assert.equal(compareSpoken("El coche es rojo", "El coche es roto").passed, false);
  assert.equal(marks("¿Dónde está el baño?", "Onde está o banheiro?"), "-+--");
  assert.equal(marks("Me gusta el café", ""), "----");
});

test("frase longa tolera um deslize, e palavra repetida não engana", () => {
  const long = "Me dijo que estaba muy cansada ayer";
  assert.equal(compareSpoken(long, "Me dijo que estaba cansada ayer").passed, true);
  assert.equal(compareSpoken(long, "Me dijo que cansada").passed, false);
  assert.equal(marks("la casa y la playa", "la playa"), "+---+");
});
