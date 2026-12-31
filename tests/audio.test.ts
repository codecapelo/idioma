import assert from "node:assert/strict";
import { existsSync, readdirSync } from "node:fs";
import test from "node:test";
import { courses, listLessons } from "../src/courses/index.ts";
import { audioKey, audioPath, spokenTexts } from "../src/lib/audio.ts";
import { buildLesson, buildTopic } from "../src/lib/exercises.ts";

test("nome do arquivo: ignora pontuação e maiúsculas, mas separa acentos", () => {
  assert.equal(audioKey("¿Dónde está el baño?"), "do1nde-esta1-el-ban2o");
  assert.equal(audioKey("Hola"), audioKey("hola"));
  assert.notEqual(audioKey("tú"), audioKey("tu"));
  assert.notEqual(audioKey("año"), audioKey("ano"));
});

for (const course of courses) {
  test(`${course.name}: não sobra arquivo de áudio`, (t) => {
    const texts = spokenTexts(course);
    const missing = [...texts.values()].filter(
      (text) => !existsSync(`public${audioPath(course.id, text)}`),
    );
    // Sem arquivo, o app usa a voz do aparelho. Para completar: npm run audio.
    if (missing.length > 0) t.diagnostic(`sem áudio gravado: ${missing.length} de ${texts.size}`);
    const files = readdirSync(`public/audio/${course.id}`).map((file) => file.replace(".mp3", ""));
    assert.deepEqual(
      files.filter((file) => !file.startsWith(".") && !texts.has(file)),
      [],
    );
  });

  test(`${course.name}: os exercícios não falam nada fora da lista`, () => {
    const texts = spokenTexts(course);
    const all = [
      ...listLessons(course).flatMap((ref) => buildLesson(ref.lesson, { speech: true })),
      ...course.topics.flatMap((topic) => buildTopic(topic)),
    ];
    for (const exercise of all) {
      const said =
        exercise.kind === "choice"
          ? [exercise.word.target, ...(exercise.from === "pt" ? exercise.options : [])]
          : exercise.kind === "match"
            ? exercise.pairs.map((pair) => pair.word.target)
            : exercise.kind === "gap"
              ? [exercise.sentence.target, ...exercise.options]
              : exercise.kind === "read" || exercise.kind === "speak"
                ? [exercise.sentence.target]
                : [exercise.sentence.target, ...exercise.tiles];
      for (const text of said) assert.ok(texts.has(audioKey(text)), text);
    }
  });
}
