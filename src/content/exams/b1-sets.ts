import { goetheB1Listings, goetheB1Summaries } from "@/content/exams/goethe-b1/catalog";
import { loadGoetheB1Mock } from "@/content/exams/goethe-b1/load";
import type { MockExam } from "@/lib/exam-model";
import type { Skill } from "@/lib/types";

/** Sets whose texts are in the repo. The rest stay selectable but empty. */
const READY = new Set([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15]);

export type MockListItem = {
  n: number;
  id: string;
  title: string;
  topics?: string;
  available: boolean;
};

export type TaggedTeil = {
  n: number;
  id: string;
  number: number;
  title: string;
  instruction: string;
  skill: Skill;
  available: boolean;
};

export function listMocks(): MockListItem[] {
  return goetheB1Summaries.map((summary) => ({
    n: summary.setNumber,
    id: summary.id,
    title: summary.title,
    topics: summary.topics
      ? [summary.topics.hoeren, summary.topics.lesen, summary.topics.schreiben, summary.topics.sprechen].filter(Boolean).join(" · ")
      : undefined,
    available: READY.has(summary.setNumber),
  }));
}

/** Lazy Goethe-B1 set. Returns null while that set has no content yet. */
export function getMock(n: number): Promise<MockExam | null> {
  if (!READY.has(n)) return Promise.resolve(null);
  return loadGoetheB1Mock(n);
}

export function teileForSkill(skill: Skill): TaggedTeil[] {
  return goetheB1Listings
    .filter((teil) => teil.skill === skill)
    .map((teil) => ({
      n: teil.setNumber,
      id: teil.id,
      number: teil.number,
      title: teil.title,
      instruction: teil.instruction,
      skill,
      available: READY.has(teil.setNumber),
    }));
}
