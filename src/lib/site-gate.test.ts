import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { passwordMatches, signGateToken, verifyGateToken } from "./site-gate";

describe("site gate", { concurrency: 1 }, () => {
test("sign and verify a gate token", async () => {
  process.env.SITE_PASSWORD = "beispiel-passwort";
  process.env.SITE_GATE_SECRET = "beispiel-geheimnis";
  const token = await signGateToken();
  assert.equal(typeof token, "string");
  assert.equal(await verifyGateToken(token), true);
  assert.equal(await passwordMatches("beispiel-passwort"), true);
  assert.equal(await passwordMatches("falsch"), false);
});

test("a changed token or secret does not verify", async () => {
  process.env.SITE_PASSWORD = "beispiel-passwort";
  process.env.SITE_GATE_SECRET = "beispiel-geheimnis";
  const token = await signGateToken();
  assert.ok(token);
  const [body, signature] = token.split(".");
  assert.equal(await verifyGateToken(`${body}x.${signature}`), false);
  assert.equal(await verifyGateToken(`${body}.${signature.slice(0, 8)}aaaa${signature.slice(12)}`), false);
  process.env.SITE_GATE_SECRET = "anderes-geheimnis";
  assert.equal(await verifyGateToken(token), false);
});

test("an expired token is refused", async () => {
  process.env.SITE_PASSWORD = "beispiel-passwort";
  process.env.SITE_GATE_SECRET = "beispiel-geheimnis";
  const token = await signGateToken(Date.now() - 40 * 24 * 60 * 60 * 1000);
  assert.equal(await verifyGateToken(token), false);
});

test("without SITE_PASSWORD every login and token is refused", async () => {
  delete process.env.SITE_PASSWORD;
  delete process.env.SITE_GATE_SECRET;
  assert.equal(await passwordMatches("irgendwas"), false);
  assert.equal(await signGateToken(), null);
  assert.equal(await verifyGateToken("a.b"), false);
});
});
