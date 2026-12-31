import assert from "node:assert/strict";
import { test } from "node:test";
import { allSections, courses, listLessons, listSources, listUnits } from "../src/courses/index.ts";
import type { Scene, Sentence } from "../src/courses/types.ts";
import {
  buildLesson,
  buildPractice,
  buildSkill,
  buildTopic,
  grade,
  type Exercise,
} from "../src/lib/exercises.ts";
import {
  compare,
  missedOnlyEnye,
  normalize,
  splitAtWord,
  stripAccents,
  toTiles,
} from "../src/lib/text.ts";

function checkSentence(s: Sentence) {
  assert.ok(splitAtWord(s.target, s.gap), `lacuna "${s.gap}" ausente em "${s.target}"`);
  const accepted = [s.target, ...(s.alt ?? [])].map(normalize);
  assert.equal(new Set(accepted).size, accepted.length, `alternativa repetida: ${s.target}`);
  assert.equal(new Set([s.gap, ...s.gapWrong]).size, s.gapWrong.length + 1, s.target);
  assert.equal(s.gapWrong.length, 2, `precisa de duas opções erradas: ${s.target}`);
  // Uma opção "errada" não pode formar uma frase aceita.
  const { before, after } = splitAtWord(s.target, s.gap)!;
  for (const wrong of s.gapWrong) {
    assert.equal(compare(before + wrong + after, accepted), "wrong", `${wrong}: ${s.target}`);
  }
  // Peças erradas não podem ser iguais (nem quase) às certas, nem ter mais de uma palavra.
  const tiles = toTiles(s.target).map((t) => normalize(t));
  assert.equal(new Set(s.decoys).size, s.decoys.length, `peça errada repetida: ${s.target}`);
  for (const decoy of s.decoys) {
    assert.match(decoy, /^\p{L}+$/u, `peça "${decoy}": ${s.target}`);
    assert.ok(!tiles.includes(normalize(decoy)), `peça repetida "${decoy}": ${s.target}`);
    assert.ok(
      !tiles.map(stripAccents).includes(stripAccents(normalize(decoy))),
      `peça só difere no acento "${decoy}": ${s.target}`,
    );
  }
}

function checkScene(scene: Scene) {
  assert.ok(scene.lines.length >= 4, "cena curta demais");
  assert.equal(
    scene.lines.filter((line) => line.gap).length,
    2,
    "precisa de duas falas com lacuna",
  );
  assert.equal(scene.questions.length, 2);
  for (const { target, gap, gapWrong } of scene.lines) {
    if (!gap) continue;
    const parts = splitAtWord(target, gap);
    assert.ok(parts, `lacuna "${gap}" ausente em "${target}"`);
    assert.equal(new Set([gap, ...gapWrong!]).size, 3, target);
    for (const wrong of gapWrong!) {
      const filled: string = parts.before + wrong + parts.after;
      assert.equal(compare(filled, [normalize(target)]), "wrong", `${wrong}: ${target}`);
    }
  }
  for (const { ask, right, wrong } of scene.questions) {
    assert.match(ask, /\?$/);
    assert.equal(ask.includes("¿"), scene.asked === "target", ask);
    assert.equal(new Set([right, ...wrong]).size, 3, ask);
  }
}

function checkSolvable(e: Exercise) {
  if (e.kind === "scene") return;
  if (e.kind === "reply" || e.kind === "question") {
    assert.equal(e.options.length, 3);
    assert.equal(e.options.filter((o) => grade(e, o) === "right").length, 1);
  } else if (e.kind === "choice") {
    assert.equal(e.options.length, 4);
    assert.equal(e.options.filter((o) => grade(e, o) === "right").length, 1);
  } else if (e.kind === "gap") {
    assert.equal(e.options.filter((o) => grade(e, o) === "right").length, 1);
  } else if (e.kind === "read") {
    const answer = toTiles(e.sentence.pt);
    assert.ok(answer.every((t) => e.tiles.includes(t)));
    assert.ok(e.tiles.length > answer.length, "sem peça errada");
    assert.equal(grade(e, answer.join(" ")), "right");
    assert.equal(grade(e, answer.slice(1).join(" ")), "wrong");
  } else if (e.kind === "speak") {
    assert.equal(grade(e, e.sentence.target), "right");
  } else if (e.kind !== "match") {
    const answer = toTiles(e.sentence.target);
    assert.ok(answer.every((t) => e.tiles.includes(t)));
    assert.equal(grade(e, answer.join(" ")), "right");
    assert.equal(grade(e, e.sentence.target), "right");
  }
}

for (const course of courses) {
  const lessons = listLessons(course).map((ref) => ref.lesson);

  test(`${course.id}: ids únicos e válidos`, () => {
    for (const ids of [
      listSources(course).map((source) => source.id),
      listUnits(course).map((ref) => ref.unit.id),
      allSections(course).map((section) => section.id),
    ]) {
      assert.equal(new Set(ids).size, ids.length);
      ids.forEach((id) => assert.match(id, /^[a-z0-9-]{1,60}$/));
    }
  });

  test(`${course.id}: nenhuma frase aparece em duas lições`, () => {
    const all = listLessons(course).flatMap((ref) => ref.lesson.sentences.map((s) => s.target));
    assert.deepEqual(
      all.filter((target, i) => all.indexOf(target) !== i),
      [],
    );
  });

  for (const topic of course.topics) {
    test(`${course.id}/${topic.id}: assunto consistente`, () => {
      assert.equal(topic.sentences.length, 6);
      topic.sentences.forEach(checkSentence);
      for (const { table } of topic.blocks) {
        for (const row of table?.rows ?? []) assert.equal(row.length, table!.head.length);
      }
      const exercises = buildTopic(topic);
      assert.equal(new Set(exercises.map((e) => e.id)).size, exercises.length);
      exercises.forEach(checkSolvable);
    });
  }

  test(`${course.id}: treinos por habilidade`, () => {
    for (const skill of ["speak", "listen", "write"] as const) {
      for (const done of [[], [lessons[5].id, course.topics[0].id]]) {
        const exercises = buildSkill(course, skill, done);
        assert.ok(exercises.length >= 4);
        assert.equal(new Set(exercises.map((e) => e.id)).size, exercises.length);
        exercises.forEach(checkSolvable);
      }
    }
  });

  for (const lesson of lessons) {
    test(`${course.id}/${lesson.id}: conteúdo consistente`, () => {
      assert.ok(lesson.words.length >= 6, "precisa de 6 palavras");
      assert.ok(lesson.sentences.length >= 4, "precisa de 4 frases");
      for (const side of ["target", "pt"] as const) {
        const values = lesson.words.map((w) => w[side]);
        assert.equal(new Set(values).size, values.length, `${side} repetido nas palavras`);
      }
      lesson.sentences.forEach(checkSentence);
      assert.ok(lesson.scene, "falta a cena");
      checkScene(lesson.scene);
    });

    test(`${course.id}/${lesson.id}: todo exercício tem solução`, () => {
      for (const speech of [false, true]) {
        const exercises = buildLesson(lesson, { speech });
        assert.equal(new Set(exercises.map((e) => e.id)).size, exercises.length);
        assert.equal(
          exercises.some((e) => e.kind === "speak"),
          speech,
        );
        exercises.forEach(checkSolvable);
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
