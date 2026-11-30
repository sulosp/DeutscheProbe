import { goetheA1Mock } from "@/content/exams/goethe-a1/mock-1";
import { goetheA2Mock } from "@/content/exams/goethe-a2/mock-1";
import { goetheB1Teil } from "@/content/exams/goethe-b1/catalog";
import { getMock } from "@/content/exams/b1-sets";
import { loadAllGoetheB1Mocks } from "@/content/exams/goethe-b1/load";
import { goetheB2Mock } from "@/content/exams/goethe-b2/mock-1";
import { telcA1Mock } from "@/content/exams/telc-a1/mock-1";
import { telcA2Mock } from "@/content/exams/telc-a2/mock-1";
import { telcB1Mock } from "@/content/exams/telc-b1/mock-1";
import { telcB2Mock } from "@/content/exams/telc-b2/mock-1";
import type { ExamModule, MockExam, Teil } from "@/lib/exam-model";
import type { Skill } from "@/lib/types";

export { getMock, listMocks, teileForSkill } from "@/content/exams/b1-sets";
export type { MockListItem, TaggedTeil } from "@/content/exams/b1-sets";

/** Single model set per track, except Goethe B1, which loads through `getMock(n)`. */
export const mocks: MockExam[] = [goetheA1Mock, goetheA2Mock, goetheB2Mock, telcA1Mock, telcA2Mock, telcB1Mock, telcB2Mock];

export function getMockForTrack(trackId: string) {
  return mocks.find((exam) => exam.trackId === trackId) ?? null;
}

export function getMockById(id: string) {
  return mocks.find((exam) => exam.id === id) ?? null;
}

/** Resolves a stored session id, including a Goethe-B1 set that may still be empty. */
export async function loadMock(id: string): Promise<MockExam | null> {
  const ready = getMockById(id);
  if (ready) return ready;
  const match = /^goethe-b1-mock-(\d+)$/.exec(id);
  if (!match) return null;
  return getMock(Number(match[1]));
}

export async function loadAllMocks() {
  const b1 = await loadAllGoetheB1Mocks();
  return [...mocks, ...b1];
}

export function findTeil(teilId: string): { exam: MockExam; module: ExamModule; teil: Teil } | null {
  for (const exam of mocks) {
    for (const part of exam.modules) {
      const teil = part.teile.find((entry) => entry.id === teilId);
      if (teil) return { exam, module: part, teil };
    }
  }
  return null;
}

export function findTeilListing(teilId: string) {
  const b1 = goetheB1Teil(teilId);
  if (b1) return b1;
  for (const exam of mocks) {
    for (const part of exam.modules) {
      const teil = part.teile.find((entry) => entry.id === teilId);
      if (!teil) continue;
      return {
        id: teil.id,
        number: teil.number,
        title: teil.title,
        instruction: teil.instruction,
        examId: exam.id,
        setNumber: exam.setNumber ?? 1,
        trackId: exam.trackId,
        skill: part.skill as Skill,
        maxRaw: teil.maxRaw,
      };
    }
  }
  return null;
}

export async function loadTeil(teilId: string): Promise<{ exam: MockExam; module: ExamModule; teil: Teil } | null> {
  const staticTeil = findTeil(teilId);
  if (staticTeil) return staticTeil;
  const listing = goetheB1Teil(teilId);
  if (!listing) return null;
  const exam = await getMock(listing.setNumber);
  if (!exam) return null;
  for (const part of exam.modules) {
    const teil = part.teile.find((entry) => entry.id === teilId);
    if (teil) return { exam, module: part, teil };
  }
  return null;
}

export { goetheA1Mock, goetheA2Mock, goetheB2Mock, telcA1Mock, telcA2Mock, telcB1Mock, telcB2Mock };
