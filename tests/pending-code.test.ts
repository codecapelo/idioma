import assert from "node:assert/strict";
import test from "node:test";
import { CODE_MS, parsePendingCode } from "../src/lib/pending-code.ts";

const raw = JSON.stringify({ email: "ana@example.com", at: 1000 });

test("a etapa do código volta enquanto ele vale", () => {
  assert.deepEqual(parsePendingCode(raw, 1000), { email: "ana@example.com", at: 1000 });
  assert.ok(parsePendingCode(raw, 1000 + CODE_MS - 1));
  const named = { email: "ana@example.com", at: 1000, name: "Ana" };
  assert.deepEqual(parsePendingCode(JSON.stringify(named), 1000), named);
});

test("código vencido, do futuro ou ilegível volta para o e-mail", () => {
  assert.equal(parsePendingCode(raw, 1000 + CODE_MS), null);
  assert.equal(parsePendingCode(raw, 999), null);
  for (const bad of [null, "", "{", "[]", '{"email":1,"at":2}', '{"email":"a@b.c"}']) {
    assert.equal(parsePendingCode(bad, 1000), null);
  }
});
