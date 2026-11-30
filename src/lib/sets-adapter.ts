import type { AudioScript, ExamModule, MockExam, Teil } from "@/lib/exam-model";
import type { Skill } from "@/lib/types";
import { goetheB1Mock } from "@/content/exams/goethe-b1/mock-1";
import { fixtureExtras, fixtureSet2, fixtureSet3, fixtureTopics } from "@/lib/__fixtures__/goethe-b1-sets";

/**
 * Until Dev exports listMocks, getMock and teileForSkill, these functions serve the
 * current Goethe-B1 mock plus two fixtures. Replace the bodies in one place when that
 * module exists. Do not import it before it is on master: Next would fail the build.
 *
 * Screens read listMocks() and the Teil arrays. They do not assume a set count,
 * a part count, or how many texts, items, or speakers a Teil contains.
 */

export type MockListItem = {
  n: number;
  id: string;
  title: string;
  topics?: string;
  fixture?: boolean;
  available: boolean;
};

export type TaggedTeil = {
  n: number;
  id: string;
  number: number;
  title: string;
  available: boolean;
  fixture?: boolean;
};

export type TeilSpeaker = { id: string; name: string; role?: "moderator" | "guest" };

export type TeilExtras = {
  playCount?: number;
  readingSeconds?: number;
  hasExample?: boolean;
  speakers?: TeilSpeaker[];
  showBullets?: boolean;
  bullets?: string[];
  post?: { author: string; date: string; time: string; text: string };
  assignment?: "A" | "B";
  partnerPresentation?: string;
};

type HoerenDefaults = { playCount: number; readingSeconds: number; hasExample: boolean };
type SchreibenDefaults = { minutes: number; targetWords: number; showBullets: boolean };

/** Used only when the matching field is missing on the Teil and on the clip. */
export const teilDefaults = {
  hoeren: {
    1: { playCount: 2, readingSeconds: 10, hasExample: true },
    2: { playCount: 1, readingSeconds: 60, hasExample: false },
    3: { playCount: 1, readingSeconds: 60, hasExample: false },
    4: { playCount: 2, readingSeconds: 60, hasExample: true },
  } as Record<number, HoerenDefaults>,
  schreiben: {
    1: { minutes: 20, targetWords: 80, showBullets: true },
    2: { minutes: 25, targetWords: 80, showBullets: false },
    3: { minutes: 15, targetWords: 40, showBullets: true },
  } as Record<number, SchreibenDefaults>,
  timers: { speakingMinutes: 3, transferMinutes: 5 },
};

const hoerenFallback: HoerenDefaults = { playCount: 1, readingSeconds: 0, hasExample: false };
const schreibenFallback: SchreibenDefaults = { minutes: 0, targetWords: 0, showBullets: true };

function defined<T>(value: T | undefined): value is T {
  return value !== undefined;
}

function firstDefined<T>(...values: (T | undefined)[]): T | undefined {
  return values.find(defined);
}

function setId(n: number) {
  return `goethe-b1-mock-${n}`;
}

const fixtureByN: Record<number, MockExam> = { 2: fixtureSet2, 3: fixtureSet3 };

function loadedExam(n: number): MockExam | null {
  if (n === 1) return goetheB1Mock;
  return fixtureByN[n] ?? null;
}

/** Stand-in catalog. The picker and the chips follow this array; they do not hardcode its length. */
const FALLBACK_LAST_N = 15;

export function listMocks(): MockListItem[] {
  const loaded: MockListItem[] = [1, 2, 3].flatMap((n) => {
    const exam = loadedExam(n);
    if (!exam) return [];
    const fixture = n === 2 || n === 3;
    return [
      {
        n,
        id: exam.id,
        title: exam.title,
        topics: fixture ? fixtureTopics[n] : "Aktueller Modellsatz",
        fixture,
        available: true,
      },
    ];
  });
  const rest: MockListItem[] = [];
  for (let n = loaded.length + 1; n <= FALLBACK_LAST_N; n += 1) {
    rest.push({
      n,
      id: setId(n),
      title: `Goethe-Zertifikat B1 · Modellsatz ${n}`,
      available: false,
    });
  }
  return [...loaded, ...rest];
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
  return fixture;
}

export function teileForSkill(skill: Skill): TaggedTeil[] {
  const sets = listMocks();
  const titles = new Map<number, string>();
  for (const set of sets) {
    const part = loadedExam(set.n)?.modules.find((module) => module.skill === skill);
    for (const teil of part?.teile ?? []) {
      if (!titles.has(teil.number)) titles.set(teil.number, teil.title);
    }
  }
  const rows: TaggedTeil[] = [];
  for (const [number, title] of [...titles.entries()].sort((a, b) => a[0] - b[0])) {
    for (const set of sets) {
      const teil = loadedExam(set.n)
        ?.modules.find((module) => module.skill === skill)
        ?.teile.find((entry) => entry.number === number);
      rows.push({
        n: set.n,
        id: teil?.id ?? `${set.id}-${skill}-${number}`,
        number,
        title: teil?.title ?? title,
        available: Boolean(teil),
        fixture: set.fixture,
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
    .find((row) => row.id === teilId && row.available);
  if (!listed) return null;
  const exam = await getMock(listed.n);
  for (const part of exam.modules) {
    const teil = part.teile.find((entry) => entry.id === teilId);
    if (teil) return { n: listed.n, exam, module: part, teil };
  }
  return null;
}

function speakersFor(teil: Teil): TeilSpeaker[] | undefined {
  const extra = fixtureExtras[teil.id];
  if (extra?.speakers?.length) return extra.speakers;
  const voiced = teil.stimuli.flatMap((stimulus) => (stimulus.kind === "audio" ? stimulus.audio.speakers : []));
  const people = voiced.filter((speaker) => speaker.role === "moderator" || speaker.role === "guest");
  if (!people.length || !teil.options?.length) return undefined;
  const unique = new Map<string, (typeof people)[number]>();
  for (const speaker of people) unique.set(speaker.id, speaker);
  const roster = [...unique.values()];
  return teil.options.map((option, index) => {
    const match =
      roster.find((speaker) => option.label.includes(speaker.name) || speaker.name.includes(option.label)) ?? roster[index];
    const role = match?.role === "moderator" || match?.role === "guest" ? match.role : undefined;
    return { id: option.id, name: option.label, role };
  });
}

export function hoerenPresentation(teil: Teil, audio?: Pick<AudioScript, "plays" | "readSeconds"> | null) {
  const extra = fixtureExtras[teil.id];
  const defaults = teilDefaults.hoeren[teil.number] ?? hoerenFallback;
  return {
    playCount: firstDefined(extra?.playCount, audio?.plays, defaults.playCount) ?? defaults.playCount,
    readingSeconds: firstDefined(extra?.readingSeconds, audio?.readSeconds, defaults.readingSeconds) ?? defaults.readingSeconds,
    hasExample: firstDefined(extra?.hasExample, defaults.hasExample) ?? defaults.hasExample,
    speakers: speakersFor(teil),
  };
}

export function playCountLabel(count: number) {
  if (count === 1) return "Sie hören den Text einmal";
  if (count === 2) return "Sie hören den Text zweimal";
  return `Sie hören den Text ${count} Mal`;
}

export function speakerColumnLabel(speaker: TeilSpeaker) {
  if (speaker.role !== "moderator") return speaker.name;
  if (/moderator/i.test(speaker.name)) return speaker.name;
  return `Moderator · ${speaker.name}`;
}

export function schreibenPresentation(teil: Teil) {
  const extra = fixtureExtras[teil.id];
  const task = teil.writing;
  const defaults = teilDefaults.schreiben[teil.number] ?? schreibenFallback;
  return {
    showBullets: firstDefined(extra?.showBullets, defaults.showBullets) ?? defaults.showBullets,
    minutes: firstDefined(teil.suggestedMinutes, defaults.minutes) ?? defaults.minutes,
    post: extra?.post,
    targetWords: firstDefined(task?.targetWords, defaults.targetWords) ?? defaults.targetWords,
    bullets: extra?.bullets ?? task?.bullets ?? [],
  };
}

export function sprechenPresentation(teil: Teil, seed: string) {
  const extra = fixtureExtras[teil.id];
  const topics = teil.speaking?.topics ?? [];
  let assignment = extra?.assignment;
  if (!assignment && topics.length > 1) {
    const hash = [...seed].reduce((sum, char) => sum + char.charCodeAt(0), 0);
    assignment = hash % 2 === 0 ? "A" : "B";
  }
  return { assignment, partnerPresentation: extra?.partnerPresentation };
}

export function isWhoSays(teil: Teil) {
  return (hoerenPresentation(teil).speakers?.length ?? 0) >= 2;
}
