import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { readFile } from "node:fs/promises";
import { EMPTY_EXAMS_MESSAGE, examsToShow, partsForSkill } from "./exam-catalog";
import { findTeil, getMock, getMockForTrack } from "../content/exams/index";
import { getTask, tasksFor } from "../content/index";
import { validatePrivateSetFile, assemblePrivateExam } from "./private-set-file";

describe("exam catalog", { concurrency: 1 }, () => {
test("an empty private catalog shows no builtin exam", () => {
  delete process.env.NEXT_PUBLIC_SHOW_BUILTIN_SETS;
  assert.equal(getMockForTrack("goethe-b1"), null);
  assert.equal(getMock("goethe-b1-mock-1"), null);
  assert.deepEqual(examsToShow([], "goethe-b1"), []);
  assert.deepEqual(partsForSkill([], "lesen"), []);
  assert.equal(tasksFor("goethe", "B1", "lesen").length, 0);
  assert.equal(getTask("goethe-b1-lesen"), null);
  assert.match(EMPTY_EXAMS_MESSAGE, /Noch keine Prüfungen importiert/);
});

test("a direct builtin teil id resolves only when the flag is on", () => {
  process.env.NEXT_PUBLIC_SHOW_BUILTIN_SETS = "true";
  const exam = getMockForTrack("goethe-b1");
  assert.ok(exam);
  const teilId = exam.modules.flatMap((module) => module.teile)[0]?.id;
  assert.ok(teilId);
  assert.ok(findTeil(teilId));
  assert.ok(examsToShow([], "goethe-b1", [exam]).some((entry) => entry.id === exam.id));
  delete process.env.NEXT_PUBLIC_SHOW_BUILTIN_SETS;
  assert.equal(findTeil(teilId), null);
  assert.equal(getMock(exam.id), null);
  assert.deepEqual(examsToShow([], exam.trackId), []);
});

test("the dummy private set is valid and is not a builtin exam", async () => {
  delete process.env.NEXT_PUBLIC_SHOW_BUILTIN_SETS;
  const raw = JSON.parse(await readFile(new URL("../../docs/private-set.example.json", import.meta.url), "utf8")) as unknown;
  const errors = validatePrivateSetFile(raw);
  assert.deepEqual(errors, []);
  const exam = assemblePrivateExam(raw as Parameters<typeof assemblePrivateExam>[0]);
  assert.equal(exam.modules[0]?.teile[0]?.title, "Beispieltext 1");
  assert.equal(getMock(exam.id), null);
});
});
