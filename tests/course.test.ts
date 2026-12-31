import assert from "node:assert/strict";
import { test } from "node:test";
import { courses, listLessons } from "../src/courses/index.ts";
import { buildLesson, buildPractice, grade } from "../src/lib/exercises.ts";
import { compare, missedOnlyEnye, normalize, splitAtWord, stripAccents, toTiles } from "../src/lib/text.ts";

for (const course of courses) {
  const lessons = listLessons(course).map((ref) => ref.lesson);

  test(`${course.id}: ids de lição únicos`, () => {
    assert.equal(new Set(lessons.map((l) => l.id)).size, lessons.length);
  });

  for (const lesson of lessons) {
    test(`${course.id}/${lesson.id}: conteúdo consistente`, () => {
      assert.ok(lesson.words.length >= 6, "precisa de 6 palavras");
      assert.ok(lesson.sentences.length >= 4, "precisa de 4 frases");
      for (const side of ["target", "pt"] as const) {
        const values = lesson.words.map((w) => w[side]);
        assert.equal(new Set(values).size, values.length, `${side} repetido nas palavras`);
      }
      for (const s of lesson.sentences) {
        assert.ok(splitAtWord(s.target, s.gap), `lacuna "${s.gap}" ausente em "${s.target}"`);
        const accepted = [s.target, ...(s.alt ?? [])].map(normalize);
        assert.equal(new Set(accepted).size, accepted.length, `alternativa repetida: ${s.target}`);
        assert.equal(new Set([s.gap, ...s.gapWrong]).size, s.gapWrong.length + 1);
        // Uma opção "errada" não pode formar uma frase aceita.
        const { before, after } = splitAtWord(s.target, s.gap)!;
        for (const wrong of s.gapWrong) {
          assert.equal(compare(before + wrong + after, accepted), "wrong", `${wrong}: ${s.target}`);
        }
        // Peças erradas não podem ser iguais (nem quase) às certas.
        const tiles = toTiles(s.target).map((t) => normalize(t));
        for (const decoy of s.decoys) {
          assert.ok(!tiles.includes(normalize(decoy)), `peça repetida "${decoy}": ${s.target}`);
          assert.ok(
            !tiles.map(stripAccents).includes(stripAccents(normalize(decoy))),
            `peça só difere no acento "${decoy}": ${s.target}`,
          );
        }
      }
    });

    test(`${course.id}/${lesson.id}: todo exercício tem solução`, () => {
      const exercises = buildLesson(lesson);
      assert.equal(new Set(exercises.map((e) => e.id)).size, exercises.length);
      for (const e of exercises) {
        if (e.kind === "choice") {
          assert.equal(e.options.length, 4);
          assert.equal(e.options.filter((o) => grade(e, o) === "right").length, 1);
        } else if (e.kind === "gap") {
          assert.equal(e.options.filter((o) => grade(e, o) === "right").length, 1);
        } else if (e.kind === "build" || e.kind === "listen") {
          const answer = toTiles(e.sentence.target);
          assert.ok(answer.every((t) => e.tiles.includes(t)));
          assert.equal(grade(e, answer.join(" ")), "right");
        } else if (e.kind === "type") {
          assert.equal(grade(e, e.sentence.target), "right");
        }
      }
    });
  }

  test(`${course.id}: prática ignora itens que não existem mais`, () => {
    const id = lessons[0].id;
    const built = buildPractice(course, [`${id}:w0`, `${id}:s1`, "sumiu:w0", `${id}:w99`, "lixo"]);
    assert.equal(built.length, 2);
  });
}

test("correção: pontuação, maiúsculas e acentos", () => {
  assert.equal(compare("  como te llamas ", ["¿Cómo te llamas?"]), "accent");
  assert.equal(compare("cómo te llamas", ["¿Cómo te llamas?"]), "right");
  assert.equal(compare("", ["Hola"]), "wrong");
  assert.equal(compare("La conta por favor", ["La cuenta, por favor"]), "wrong");
});

test("correção: ñ não é um n com acento", () => {
  assert.equal(compare("el bano", ["el baño"]), "wrong");
  assert.equal(compare("el ban\u0303o", ["el baño"]), "right");
  assert.equal(missedOnlyEnye("El bano", ["el baño"]), true);
  assert.equal(missedOnlyEnye("el vano", ["el baño"]), false);
  assert.equal(missedOnlyEnye("el baño", ["el baño"]), false);
});
