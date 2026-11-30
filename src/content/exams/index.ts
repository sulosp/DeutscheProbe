import type { ExamModule, MockExam, Teil } from "@/lib/exam-model";

type Builtin = typeof import("./builtin");

function enabled() {
  return process.env.NEXT_PUBLIC_SHOW_BUILTIN_SETS === "true";
}

function loadBuiltin(): Builtin {
  // Loaded only when the public flag is exactly "true", so the client bundle can omit it otherwise.
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  return require("./builtin") as Builtin;
}

export function getMock(id: string) {
  if (!enabled()) return null;
  return loadBuiltin().getMock(id);
}

export function getMockForTrack(trackId: string) {
  if (!enabled()) return null;
  return loadBuiltin().getMockForTrack(trackId);
}

export function findTeil(teilId: string): { exam: MockExam; module: ExamModule; teil: Teil } | null {
  if (!enabled()) return null;
  return loadBuiltin().findTeil(teilId);
}
