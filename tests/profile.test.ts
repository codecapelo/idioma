import assert from "node:assert/strict";
import test from "node:test";
import { activeCourse, lessonIds } from "../src/courses/index.ts";
import { LEVELS } from "../src/courses/levels.ts";
import { cleanName } from "../src/lib/people.ts";
import * as R from "../src/lib/profile.ts";
import { finishLesson, newProgress, type Progress } from "../src/lib/progress.ts";

const at = (month: number, day: number) => new Date(2026, month - 1, day, 12).getTime();
const withDays = (days: Record<string, number>): Progress => ({
  ...newProgress("a1"),
  days: Object.fromEntries(Object.entries(days).map(([day, xp]) => [day, { a1: xp }])),
});

test("todo nível da escala tem lições, e toda seção está num nível da escala", () => {
  const totals = R.levelTotals();
  for (const { id } of LEVELS) assert.ok(totals[id] > 0, id);
  const main = lessonIds(activeCourse.sections).length;
  assert.equal(
    Object.values(totals).reduce((a, b) => a + b, 0),
    main,
  );
});

test("resumo: nível e seção seguem a última lição, e mural só conta completo", () => {
  const [first, second] = activeCourse.sections;
  let p = newProgress("a1");
  assert.equal(R.summarize(p, at(3, 1)).section, first.id);
  for (const { id } of first.units[0].lessons) p = finishLesson(p, id, 0, at(3, 1));
  p = finishLesson(p, second.units[0].lessons[0].id, 0, at(3, 2));
  const stats = R.summarize(p, at(3, 2));
  assert.equal(stats.section, second.id);
  assert.equal(stats.units, 1);
  assert.equal(stats.lessons, 5);
  assert.equal(stats.levels.A1, 5);
  assert.equal(stats.lastLesson, second.units[0].lessons[0].id);
  assert.deepEqual([stats.streak, stats.best, stats.lastDay], [2, 2, "2026-03-02"]);

  const all = { ...p, done: lessonIds(activeCourse.sections) };
  assert.equal(R.summarize(all, at(3, 2)).level, "C2");
});

test("sequência: guarda a melhor e vale só até ontem", () => {
  const p = withDays({
    "2026-03-01": 5,
    "2026-03-02": 5,
    "2026-03-03": 5,
    "2026-03-10": 5,
    // Datas que não existem ou no futuro não podem inflar nada.
    "2026-02-31": 5,
    "2999-01-01": 5,
  });
  const stats = R.summarize(p, at(3, 11));
  assert.deepEqual([stats.streak, stats.best, stats.lastDay], [1, 3, "2026-03-10"]);
  assert.equal(R.liveStreak(stats, at(3, 11)), 1);
  assert.equal(R.liveStreak(stats, at(3, 12)), 0);
});

test("semanas começam na segunda", () => {
  // 1º de março de 2026 é domingo.
  assert.equal(R.weekOf("2026-03-01"), "2026-02-23");
  assert.equal(R.weekOf("2026-03-02"), "2026-03-02");
  const weeks = R.weeklyXp(
    withDays({ "2026-03-01": 5, "2026-03-02": 7, "2026-03-08": 1 }),
    at(3, 9),
  );
  assert.deepEqual(weeks, { "2026-02-23": 5, "2026-03-02": 8 });
});

test("divisões: sobe com 100 XP na semana, desce em branco, e a semana aberta não conta", () => {
  assert.deepEqual(R.league({}, at(3, 4)), { division: 0, weeks: 1, xp: 0 });
  const weeks = { "2026-02-02": 100, "2026-02-09": 250, "2026-02-16": 40 };
  assert.deepEqual(R.league(weeks, at(2, 20)), { division: 2, weeks: 1, xp: 40 });
  // A semana de 16/02 fica com pouco XP: mantém. A de 23/02 em branco: desce.
  assert.deepEqual(R.league(weeks, at(2, 25)), { division: 2, weeks: 2, xp: 0 });
  assert.deepEqual(R.league(weeks, at(3, 4)), { division: 1, weeks: 1, xp: 0 });
  const long = Object.fromEntries(
    Array.from({ length: 12 }, (_, i) => [
      R.weekOf(new Date(Date.UTC(2026, 0, 5 + i * 7)).toISOString().slice(0, 10)),
      500,
    ]),
  );
  assert.equal(R.league(long, at(3, 30)).division, R.DIVISIONS.length - 1);
});

test("conquistas: mostram o próximo passo e param no último", () => {
  const stats = { ...R.summarize(newProgress("a1"), at(3, 1)), best: 7, topics: 32 };
  const [streak, xp, , , topics] = R.achievements(stats, 1582, 0);
  assert.deepEqual([streak.level, streak.goal, streak.complete], [2, 14, false]);
  assert.deepEqual([xp.level, xp.goal], [3, 2000]);
  assert.equal(topics.complete, true);
});

test("conquistas: a última etapa cabe no conteúdo do curso", () => {
  const stats = R.summarize(
    {
      ...newProgress("a1"),
      done: [
        ...lessonIds([...activeCourse.sections, ...activeCourse.areas]),
        ...activeCourse.topics.map((topic) => topic.id),
      ],
    },
    at(3, 1),
  );
  const [, , units, , topics] = R.achievements(stats, 0, 0);
  assert.ok(units.complete, "murais");
  assert.ok(topics.complete, "assuntos");
});

test("nomes: limpa espaços e invisíveis, recusa e-mail, vazio e longo demais", () => {
  assert.equal(cleanName("  Ana   Lúcia "), "Ana Lúcia");
  assert.equal(cleanName("Ana\u202e\u0000"), "Ana");
  for (const bad of ["", "  ", "123", "ana@example.com", "a".repeat(31), 5, null]) {
    assert.equal(cleanName(bad), null);
  }
});
