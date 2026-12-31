import assert from "node:assert/strict";
import { test } from "node:test";
import * as P from "../src/lib/progress.ts";

const at = (d: number, h = 10) => new Date(2026, 0, d, h).getTime();
const day = 24 * 60 * 60 * 1000;

test("sequência conta dias seguidos e tolera hoje em branco", () => {
  let p = P.initialProgress;
  assert.equal(P.streak(p, at(1)), 0);
  p = P.finishPractice(p, at(1));
  p = P.finishPractice(p, at(2, 23));
  assert.equal(P.streak(p, at(2, 23)), 2);
  assert.equal(P.streak(p, at(3, 1)), 2);
  assert.equal(P.streak(p, at(4)), 0);
  p = P.finishPractice(p, at(4));
  assert.equal(P.streak(p, at(4)), 1);
});

test("vidas: perde, recupera com o tempo e não passa do limite", () => {
  const t = at(1);
  let p = P.loseHeart(P.initialProgress, t);
  assert.equal(P.hearts(p, t), 4);
  assert.equal(P.nextHeartIn(p, t), P.HEART_MS);
  // Perder outra no meio da espera não zera o relógio.
  p = P.loseHeart(p, t + P.HEART_MS / 2);
  assert.equal(P.hearts(p, t + P.HEART_MS / 2), 3);
  assert.equal(P.hearts(p, t + P.HEART_MS), 4);
  assert.equal(P.hearts(p, t + 100 * P.HEART_MS), 5);
  assert.equal(P.nextHeartIn(p, t + 100 * P.HEART_MS), null);
});

test("vidas: nunca ficam negativas, e praticar devolve uma", () => {
  const t = at(1);
  let p = P.initialProgress;
  for (let i = 0; i < 7; i++) p = P.loseHeart(p, t);
  assert.equal(P.hearts(p, t), 0);
  assert.equal(P.hearts(P.finishPractice(p, t), t), 1);
  assert.equal(P.hearts(P.finishPractice(P.initialProgress, t), t), 5);
});

test("repetição espaçada: sobe só na hora certa e volta ao zero no erro", () => {
  const t = at(1);
  let p = P.recordAnswer(P.initialProgress, "a", true, t);
  assert.deepEqual(p.items.a, { level: 1, due: t + day });
  p = P.recordAnswer(p, "a", true, t + 1000);
  assert.equal(p.items.a.level, 1);
  p = P.recordAnswer(p, "a", true, t + day);
  assert.deepEqual(p.items.a, { level: 2, due: t + 4 * day });
  p = P.recordAnswer(p, "a", false, t + day);
  assert.deepEqual(p.items.a, { level: 0, due: t + day });
  p = P.recordAnswer(p, "b", true, t + day);
  assert.deepEqual(P.practiceItems(p, t + day), ["a", "b"]);
  assert.equal(P.dueCount(p, t + day), 1);
});

test("lições: libera em ordem e não duplica ao refazer", () => {
  const ids = ["a", "b", "c"];
  let p = P.initialProgress;
  assert.equal(P.isUnlocked(p, ids, "a"), true);
  assert.equal(P.isUnlocked(p, ids, "b"), false);
  p = P.finishLesson(p, "a", 0, at(1));
  p = P.finishLesson(p, "a", 2, at(1));
  assert.deepEqual(p.done, ["a"]);
  assert.equal(P.totalXp(p), 25);
  assert.equal(P.isUnlocked(p, ids, "a"), true);
  assert.equal(P.isUnlocked(p, ids, "b"), true);
  assert.equal(P.isUnlocked(p, ids, "c"), false);
});

test("dados salvos corrompidos voltam ao início", () => {
  for (const raw of [null, "", "{", "null", "[]", '{"done":1}', '{"done":[],"days":[]}']) {
    assert.equal(P.parseProgress(raw), P.initialProgress);
  }
  const saved = P.finishLesson(P.initialProgress, "a", 0, at(1));
  assert.deepEqual(P.parseProgress(JSON.stringify(saved)), saved);
});
