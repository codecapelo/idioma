import assert from "node:assert/strict";
import { test } from "node:test";
import * as P from "../src/lib/progress.ts";

const at = (d: number, h = 10) => new Date(2026, 0, d, h).getTime();
const fresh = P.newProgress("a1");
const day = 24 * 60 * 60 * 1000;

test("sequência conta dias seguidos e tolera hoje em branco", () => {
  let p = fresh;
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
  let p = P.loseHeart(fresh, t);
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
  let p = fresh;
  for (let i = 0; i < 7; i++) p = P.loseHeart(p, t);
  assert.equal(P.hearts(p, t), 0);
  assert.equal(P.hearts(P.finishPractice(p, t), t), 1);
  assert.equal(P.hearts(P.finishPractice(fresh, t), t), 5);
});

test("repetição espaçada: sobe só na hora certa e volta ao zero no erro", () => {
  const t = at(1);
  let p = P.recordAnswer(fresh, "a", true, t);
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

test("lições: refazer não duplica", () => {
  let p = fresh;
  p = P.finishLesson(p, "a", 0, at(1));
  p = P.finishLesson(p, "a", 2, at(1));
  assert.deepEqual(p.done, ["a"]);
  assert.equal(P.totalXp(p), 25);
});

test("lição sugerida: segue de onde a pessoa parou e volta às que pulou", () => {
  const ids = ["a", "b", "c", "d"];
  const after = (...done: string[]) => P.currentLessonId({ ...fresh, done }, ids);
  assert.equal(after(), "a");
  assert.equal(after("a"), "b");
  assert.equal(after("c"), "d");
  assert.equal(after("c", "d"), "a");
  assert.equal(after("a", "b", "c", "d"), undefined);
  assert.equal(after("lição-antiga"), "a");
});

test("leitura: formato errado é recusado, entradas ruins são descartadas", () => {
  for (const data of [null, 1, "x", [], { done: 1 }, { done: [], days: [] }]) {
    assert.equal(P.readProgress(data, "a1", at(1)), null);
  }
  const saved = P.finishLesson(P.recordAnswer(fresh, "ola:w0", true, at(1)), "ola", 0, at(1));
  assert.deepEqual(P.readProgress(JSON.parse(JSON.stringify(saved)), "zz", at(1)), saved);

  const dirty = JSON.parse(
    `{"done":["ola",3,"<b>"],"days":{"2026-01-01":{"a1":10,"__proto__":5,"b":-1},"x":{"a1":1}},
      "items":{"ola:w0":{"level":99,"due":1},"ola:s1":{"level":1,"due":5},"__proto__":{"level":1,"due":1}},
      "hearts":50,"heartsAt":9e15,"heartsRev":9e15}`,
  );
  const clean = P.readProgress(dirty, "a1", at(1))!;
  assert.deepEqual(clean.done, ["ola"]);
  assert.deepEqual(clean.days, { "2026-01-01": { a1: 10 } });
  assert.deepEqual(clean.items, { "ola:s1": { level: 1, due: 5 } });
  assert.equal(clean.hearts, P.MAX_HEARTS);
  assert.equal(clean.heartsRev, at(1));
});

test("leitura: aceita o formato da primeira versão", () => {
  const old = { done: ["ola"], days: { "2026-01-01": 10 }, hearts: 3, heartsAt: 7, items: {} };
  const p = P.readProgress(old, "a1", at(1))!;
  assert.deepEqual(p.days, { "2026-01-01": { a1: 10 } });
  assert.equal(p.heartsRev, 7);
  assert.equal(P.totalXp(p), 10);
});

test("fusão: soma XP de aparelhos diferentes e não dobra ao repetir", () => {
  const phone = P.finishLesson(fresh, "a", 0, at(1));
  const laptop = P.finishLesson(P.newProgress("b2"), "b", 1, at(1));
  const once = P.mergeProgress(phone, laptop);
  assert.equal(P.totalXp(once), 25);
  assert.deepEqual(once.done, ["a", "b"]);
  assert.deepEqual(P.mergeProgress(once, laptop), once);
  assert.equal(P.totalXp(P.finishPractice(once, at(1))), 30);
});

test("fusão: vale a resposta e a mudança de vidas mais recentes", () => {
  const right = P.recordAnswer(fresh, "a:w0", true, at(1));
  const wrong = P.recordAnswer(P.newProgress("b2"), "a:w0", false, at(1, 12));
  assert.equal(P.mergeProgress(right, wrong).items["a:w0"].level, 0);
  assert.equal(P.mergeProgress(wrong, right).items["a:w0"].level, 0);

  const hurt = P.loseHeart(fresh, at(2));
  const older = P.finishPractice(P.newProgress("b2"), at(1));
  assert.equal(P.hearts(P.mergeProgress(older, hurt), at(2)), 4);
});

test("fusão: ordem, agrupamento e repetição não mudam o resultado", () => {
  let seed = 7;
  const rng = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const int = (n: number) => Math.floor(rng() * n);
  const play = (device: string) => {
    let p = P.newProgress(device);
    for (let i = 0; i < 12; i++) {
      const t = at(1 + int(4), int(24)) + int(3);
      const kind = int(4);
      if (kind === 0) p = P.finishLesson(p, `l${int(4)}`, int(2), t);
      if (kind === 1) p = P.finishPractice(p, t);
      if (kind === 2) p = P.loseHeart(p, t);
      if (kind === 3) p = P.recordAnswer(p, `l${int(2)}:w${int(3)}`, rng() < 0.6, t);
    }
    return p;
  };
  const view = (p: P.Progress) => ({ ...p, device: "", done: [...p.done].sort() });
  for (let round = 0; round < 300; round++) {
    const [a, b, c] = [play("a"), play("b"), play("c")];
    const m = P.mergeProgress;
    assert.deepEqual(view(m(a, b)), view(m(b, a)));
    assert.deepEqual(view(m(m(a, b), c)), view(m(a, m(b, c))));
    assert.deepEqual(m(a, a), a);
    assert.deepEqual(m(m(a, b), b), m(a, b));
  }
});
