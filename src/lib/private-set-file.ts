import type { ExamModule, MockExam, Teil } from "@/lib/exam-model";
import type { Skill } from "@/lib/types";
import { validateGoetheB1 } from "@/content/exams/validate";

const SKILLS: Skill[] = ["hoeren", "lesen", "schreiben", "sprechen", "sprachbausteine"];

export type PrivateAudioRef = {
  clipId: string;
  file: string;
  kind?: "clip" | "cue";
  skill?: Skill;
  teil?: number;
};

export type PrivateSetFile = {
  n: number;
  trackId: string;
  title: string;
  exam: MockExam;
  parts: Array<{ skill: Skill; teil: number; payload: Teil }>;
  audio?: PrivateAudioRef[];
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isSkill(value: unknown): value is Skill {
  return typeof value === "string" && SKILLS.includes(value as Skill);
}

function relativeFile(value: string) {
  if (!value || value.startsWith("/") || value.includes("\\") || value.split("/").includes("..")) return false;
  return true;
}

export function assemblePrivateExam(file: PrivateSetFile): MockExam {
  const exam = structuredClone(file.exam);
  const grouped = new Map<Skill, Teil[]>();
  const parts = [...file.parts].sort((left, right) => left.teil - right.teil);
  for (const part of parts) {
    const list = grouped.get(part.skill) ?? [];
    list.push(structuredClone(part.payload));
    grouped.set(part.skill, list);
  }
  if (grouped.size === 0) return exam;
  for (const examModule of exam.modules) {
    const teile = grouped.get(examModule.skill);
    if (teile && teile.length > 0) examModule.teile = teile;
  }
  return exam;
}

function looksLikeCompleteGoetheB1(exam: MockExam) {
  if (exam.provider !== "goethe" || exam.level !== "B1") return false;
  const count = (skill: Skill) => exam.modules.find((module) => module.skill === skill)?.teile.length ?? 0;
  return count("lesen") >= 5 && count("hoeren") >= 4 && count("schreiben") >= 3 && count("sprechen") >= 3;
}

export function validatePrivateSetFile(value: unknown): string[] {
  const errors: string[] = [];
  const fail = (message: string) => errors.push(message);
  if (!isRecord(value)) return ["Die Datei ist kein JSON-Objekt."];
  const n = value.n;
  const trackId = value.trackId;
  const title = value.title;
  if (typeof n !== "number" || !Number.isInteger(n) || n < 1) fail("n muss eine positive ganze Zahl sein.");
  if (typeof trackId !== "string" || trackId.trim().length === 0) fail("trackId fehlt.");
  if (typeof title !== "string" || title.trim().length === 0) fail("title fehlt.");
  if (!isRecord(value.exam)) {
    fail("exam fehlt.");
    return errors;
  }
  const exam = value.exam;
  if (exam.label !== "Beispieldaten") fail("exam.label muss Beispieldaten sein.");
  if (typeof exam.id !== "string" || exam.id.length === 0) fail("exam.id fehlt.");
  if (exam.trackId !== trackId) fail("exam.trackId und trackId müssen übereinstimmen.");
  if (exam.provider !== "goethe" && exam.provider !== "telc") fail("exam.provider muss goethe oder telc sein.");
  if (!["A1", "A2", "B1", "B2"].includes(String(exam.level))) fail("exam.level muss A1, A2, B1 oder B2 sein.");
  if (!Array.isArray(exam.modules)) fail("exam.modules fehlt.");
  if (!Array.isArray(value.parts)) {
    fail("parts muss eine Liste sein.");
    return errors;
  }
  const moduleSkills = new Set<string>();
  if (Array.isArray(exam.modules)) {
    for (const examModule of exam.modules as ExamModule[]) {
      if (!isRecord(examModule) || !isSkill(examModule.skill)) fail("Jedes Modul braucht eine bekannte Fertigkeit.");
      else moduleSkills.add(examModule.skill);
    }
  }
  const seen = new Set<string>();
  for (const part of value.parts) {
    if (!isRecord(part) || !isSkill(part.skill) || typeof part.teil !== "number" || !Number.isInteger(part.teil) || part.teil < 1) {
      fail("Jeder Teil braucht skill und eine positive teil-Nummer.");
      continue;
    }
    const key = `${part.skill}:${part.teil}`;
    if (seen.has(key)) fail(`Teil ${key} ist doppelt.`);
    seen.add(key);
    if (moduleSkills.size > 0 && !moduleSkills.has(part.skill)) fail(`Für ${part.skill} gibt es kein Modul.`);
    if (!isRecord(part.payload) || typeof part.payload.id !== "string" || typeof part.payload.title !== "string") {
      fail(`Teil ${key} hat kein payload mit id und title.`);
      continue;
    }
    if (part.payload.number !== part.teil) fail(`Teil ${key}: payload.number muss ${part.teil} sein.`);
  }
  const audio = value.audio ?? [];
  if (!Array.isArray(audio)) fail("audio muss eine Liste sein.");
  else {
    for (const item of audio) {
      if (!isRecord(item) || typeof item.clipId !== "string" || typeof item.file !== "string" || !relativeFile(item.file)) {
        fail("Jede Audiodatei braucht clipId und einen relativen Pfad ohne '..'.");
        continue;
      }
      if (item.kind !== undefined && item.kind !== "clip" && item.kind !== "cue") fail(`${item.clipId}: kind ist clip oder cue.`);
    }
  }
  if (errors.length > 0) return errors;
  const assembled = assemblePrivateExam(value as PrivateSetFile);
  if (looksLikeCompleteGoetheB1(assembled)) errors.push(...validateGoetheB1(assembled));
  return errors;
}
