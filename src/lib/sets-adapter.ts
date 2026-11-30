import type { ExamModule, MockExam, Teil } from "@/lib/exam-model";
import type { Skill } from "@/lib/types";
import { fixtureExtras, fixtureSet2, fixtureSet3, fixtureTopics } from "@/lib/__fixtures__/goethe-b1-sets";

/**
 * Until Dev exports listMocks, getMock and teileForSkill, these functions serve the
 * current Goethe-B1 mock plus two fixtures. Replace the bodies in one place when that
 * module exists. Do not import it before it is on master: Next would fail the build.
 */

export type MockListItem = { n: number; id: string; title: string; topics?: string; fixture?: boolean };

export type TaggedTeil = {
  n: number;
  id: string;
  number: number;
  title: string;
  available: boolean;
  fixture?: boolean;
};

export type TeilExtras = {
  playCount?: 1 | 2;
  readingSeconds?: number;
  hasExample?: boolean;
  speakers?: { id: string; name: string }[];
  showBullets?: boolean;
  post?: { author: string; date: string; time: string; text: string };
  assignment?: "A" | "B";
  partnerPresentation?: string;
};

const GROUP_TITLES: Record<string, Record<number, string>> = {
  hoeren: { 1: "Kurze Texte", 2: "Führung oder Vortrag", 3: "Gespräch", 4: "Diskussion" },
  lesen: { 1: "Blog", 2: "Pressetexte", 3: "Anzeigen", 4: "Kommentare", 5: "Regeln" },
  schreiben: { 1: "E-Mail", 2: "Gästebuch", 3: "Nachricht" },
  sprechen: { 1: "Gemeinsam planen", 2: "Präsentation", 3: "Rückmeldung" },
};

const COUNTS: Record<string, number> = { hoeren: 4, lesen: 5, schreiben: 3, sprechen: 3 };

function setId(n: number) {
  return `goethe-b1-mock-${n}`;
}

function teilId(n: number, skill: string, number: number) {
  if (n === 1) return `gb1-${skill}-${number}`;
  return `gb1-m${String(n).padStart(2, "0")}-${skill}-${number}`;
}

const fixtureByN: Record<number, MockExam> = { 2: fixtureSet2, 3: fixtureSet3 };

export function listMocks(): MockListItem[] {
  return Array.from({ length: 15 }, (_, index) => {
    const n = index + 1;
    const fixture = n === 2 || n === 3;
    return {
      n,
      id: setId(n),
      title: n === 1 ? "Goethe-Zertifikat B1 · Modellsatz 1" : `Goethe-Zertifikat B1 · Modellsatz ${n}${fixture ? " · Fixture" : ""}`,
      topics: fixture ? fixtureTopics[n] : n === 1 ? "Aktueller Modellsatz" : undefined,
      fixture,
    };
  });
}

export async function getMock(n: number): Promise<MockExam> {
  if (process.env.NODE_ENV !== "production" && typeof window !== "undefined" && window.localStorage.getItem("dp-fixture-delay") === "1") {
    await new Promise((resolve) => window.setTimeout(resolve, 1600));
  }
  if (n === 1) {
    const mod = await import("@/content/exams/goethe-b1/mock-1");
    return mod.goetheB1Mock;
  }
  const fixture = fixtureByN[n];
  if (!fixture) throw new Error(`Modellsatz ${n} ist noch nicht geladen.`);
  await import("@/lib/__fixtures__/goethe-b1-sets");
  return fixture;
}

export function teileForSkill(skill: Skill): TaggedTeil[] {
  const count = COUNTS[skill];
  if (!count) return [];
  const titles = GROUP_TITLES[skill] ?? {};
  const rows: TaggedTeil[] = [];
  for (let number = 1; number <= count; number += 1) {
    for (let n = 1; n <= 15; n += 1) {
      rows.push({
        n,
        id: teilId(n, skill, number),
        number,
        title: titles[number] ?? `Teil ${number}`,
        available: n <= 3,
        fixture: n === 2 || n === 3,
      });
    }
  }
  return rows;
}

export function groupTeile(rows: TaggedTeil[]) {
  const groups = new Map<number, TaggedTeil[]>();
  for (const row of rows) {
    const list = groups.get(row.number) ?? [];
    list.push(row);
    groups.set(row.number, list);
  }
  return [...groups.entries()]
    .sort((a, b) => a[0] - b[0])
    .map(([number, items]) => ({ number, title: items[0]?.title ?? `Teil ${number}`, items }));
}

export async function resolveTeil(teilId: string): Promise<{ n: number; exam: MockExam; module: ExamModule; teil: Teil } | null> {
  const listed = teileForSkill("hoeren")
    .concat(teileForSkill("lesen"), teileForSkill("schreiben"), teileForSkill("sprechen"))
    .find((row) => row.id === teilId);
  if (!listed || !listed.available) return null;
  const exam = await getMock(listed.n);
  for (const part of exam.modules) {
    const teil = part.teile.find((entry) => entry.id === teilId);
    if (teil) return { n: listed.n, exam, module: part, teil };
  }
  return null;
}

export function hoerenPresentation(teil: Teil) {
  const extra = fixtureExtras[teil.id];
  return {
    playCount: (extra?.playCount ?? (teil.number === 1 || teil.number === 4 ? 2 : 1)) as 1 | 2,
    readingSeconds: extra?.readingSeconds ?? (teil.number === 1 ? 10 : 60),
    hasExample: extra?.hasExample ?? (teil.number === 1 || teil.number === 4),
    speakers:
      extra?.speakers ??
      (teil.number === 4 ? teil.options?.map((option) => ({ id: option.id, name: option.label })) : undefined),
  };
}

export function schreibenPresentation(teil: Teil) {
  const extra = fixtureExtras[teil.id];
  const task = teil.writing;
  return {
    showBullets: extra?.showBullets ?? teil.number !== 2,
    minutes: teil.suggestedMinutes ?? (teil.number === 1 ? 20 : teil.number === 2 ? 25 : 15),
    post: extra?.post,
    targetWords: task?.targetWords ?? (teil.number === 3 ? 40 : 80),
  };
}

export function sprechenPresentation(teil: Teil, seed: string) {
  const extra = fixtureExtras[teil.id];
  const topics = teil.speaking?.topics ?? [];
  let assignment = extra?.assignment;
  if (!assignment && teil.number === 2 && topics.length > 1) {
    const hash = [...seed].reduce((sum, char) => sum + char.charCodeAt(0), 0);
    assignment = hash % 2 === 0 ? "A" : "B";
  }
  return { assignment, partnerPresentation: extra?.partnerPresentation };
}

export function isWhoSays(teil: Teil) {
  return teil.number === 4 && (hoerenPresentation(teil).speakers?.length ?? 0) >= 3;
}
