import { mockExamId, teilId } from "@/content/exams/goethe-b1/ids";
import { TEIL_META } from "@/content/exams/goethe-b1/meta";
import { GOETHE_B1_TOPICS } from "@/content/exams/goethe-b1/topics";
import type { Skill } from "@/lib/types";

export type MockSummary = {
  id: string;
  trackId: string;
  setNumber: number;
  title: string;
  isFree: boolean;
  topics?: Partial<Record<Skill, string>>;
};

export type TeilListing = {
  id: string;
  number: number;
  title: string;
  instruction: string;
  examId: string;
  setNumber: number;
  trackId: string;
  skill: Skill;
  maxRaw: number;
};

const RAW: Record<string, number[]> = {
  hoeren: [10, 5, 7, 8],
  lesen: [6, 6, 7, 7, 4],
  schreiben: [40, 40, 20],
  sprechen: [28, 40, 16],
};

export const goetheB1Summaries: MockSummary[] = Array.from({ length: 15 }, (_, index) => {
  const setNumber = index + 1;
  return {
    id: mockExamId(setNumber),
    trackId: "goethe-b1",
    setNumber,
    title: `Goethe-Zertifikat B1 · Modellsatz ${setNumber}`,
    isFree: true,
    topics: GOETHE_B1_TOPICS[setNumber],
  };
});

export const goetheB1Listings: TeilListing[] = goetheB1Summaries.flatMap((summary) =>
  (Object.keys(TEIL_META) as (keyof typeof TEIL_META)[]).flatMap((skill) =>
    TEIL_META[skill].map((teil, index) => ({
      id: teilId(summary.setNumber, skill, index + 1),
      number: index + 1,
      title: teil.title,
      instruction: teil.instruction,
      examId: summary.id,
      setNumber: summary.setNumber,
      trackId: "goethe-b1",
      skill,
      maxRaw: RAW[skill][index] ?? 0,
    })),
  ),
);

const byId = new Map(goetheB1Listings.map((teil) => [teil.id, teil]));

export function goetheB1Teil(id: string) {
  return byId.get(id) ?? null;
}
