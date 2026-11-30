import type { AudioScript, ExamModule, MockExam, Teil } from "@/lib/exam-model";
import type { Skill } from "@/lib/types";

/**
 * TODO(#17): After https://github.com/sulosp/DeutscheProbe/pull/17 is on master,
 * delete the local fallback below and switch these three exports in one step:
 *
 * export { listMocks, getMock, teileForSkill } from "@/content/exams";
 * export type { MockListItem, TaggedTeil } from "@/content/exams";
 *
 * Do not import that module before the PR is merged. The functions are not there yet,
 * and a static import fails the Next build.
 */
const USE_DEV_DATA = false;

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

export type TeilSpeaker = { id: string; name: string; role?: "moderator" | "guest" };

export type Assignment = "A" | "B" | "choose" | "assigned";

type HoerenFields = {
  playCount?: 1 | 2;
  readingSeconds?: number;
  hasExample?: boolean;
  speakers?: TeilSpeaker[];
};

type WritingFields = {
  showBullets?: boolean;
  bullets: string[];
  post?: { author: string; date: string; time: string; text: string };
};

type SpeakingFields = {
  assignment?: Assignment;
  partnerPresentation?: string;
  topics?: { id: string; title: string; prompts: string[] }[];
};

type HoerenDefaults = { playCount: 1 | 2; readingSeconds: number; hasExample: boolean };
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

const TEIL_META: Record<string, { title: string; instruction: string }[]> = {
  hoeren: [
    { title: "Kurze Texte", instruction: "Sie hören fünf kurze Texte, jeden zweimal. Zu jedem Text gibt es eine Richtig-oder-falsch-Aufgabe und eine Aufgabe mit a, b oder c. Das Beispiel ist schon gelöst." },
    { title: "Monolog", instruction: "Sie hören einen Text einmal. Wählen Sie bei den Aufgaben 11 bis 15 die richtige Lösung a, b oder c." },
    { title: "Gespräch", instruction: "Sie hören ein Gespräch einmal. Entscheiden Sie, ob die Aussagen 16 bis 22 richtig oder falsch sind." },
    { title: "Diskussion", instruction: "Sie hören eine Diskussion im Radio zweimal. Wer sagt das? Wählen Sie bei den Aufgaben 23 bis 30 die passende Person. Das Beispiel ist schon gelöst." },
  ],
  lesen: [
    { title: "Blog", instruction: "Lesen Sie den Text und die Aufgaben 1 bis 6. Ist die Aussage richtig oder falsch? Das Beispiel ist schon gelöst." },
    { title: "Presse", instruction: "Lesen Sie die beiden Texte und wählen Sie bei den Aufgaben 7 bis 12 die richtige Lösung a, b oder c." },
    { title: "Anzeigen", instruction: "Lesen Sie die Situationen 13 bis 19 und die Anzeigen a bis j. Welche Anzeige passt? Manchmal passt keine. Das Beispiel ist schon gelöst." },
    { title: "Kommentare", instruction: "Lesen Sie die Frage und die Kommentare. Ist die Person für den Vorschlag? Das Beispiel ist schon gelöst." },
    { title: "Regeln", instruction: "Lesen Sie den Text und wählen Sie bei den Aufgaben 27 bis 30 die richtige Lösung a, b oder c." },
  ],
  schreiben: [
    { title: "E-Mail", instruction: "Schreiben Sie eine informelle E-Mail, etwa 80 Wörter. Gehen Sie auf alle drei Punkte ein." },
    { title: "Meinung", instruction: "Schreiben Sie Ihre Meinung ins Gästebuch, etwa 80 Wörter. Es gibt keine Leitpunkte." },
    { title: "Kurze Nachricht", instruction: "Schreiben Sie eine halbformelle Nachricht, etwa 40 Wörter. Gehen Sie auf die Punkte ein und vergessen Sie Anrede und Gruß nicht." },
  ],
  sprechen: [
    { title: "Gemeinsam planen", instruction: "Planen Sie mit Ihrer Partnerin etwa drei Minuten. Gehen Sie auf alle vier Punkte ein und reagieren Sie auf Ihre Partnerin." },
    { title: "Präsentation", instruction: "Sie bekommen ein festes Thema. Sprechen Sie etwa drei Minuten. Die fünf Folien geben die Reihenfolge vor." },
    { title: "Nachfragen", instruction: "Hören Sie den Vortrag Ihrer Partnerin. Geben Sie eine Rückmeldung, stellen Sie eine Frage und antworten Sie. Etwa zwei Minuten." },
  ],
};

const TOPICS: Record<number, string> = {
  1: "Stadtwerke · Eisenbahnmuseum · Hofgarten · Handys in der Schule · Umzug nach Kirchfeld · Bibliothek verleiht Werkzeug · Marktstraße · Essen bei Mira · Bildschirmzeit · Absage Sprachkurs · Abschiedsfeier · Homeoffice oder Verkehr",
  2: "Zahnarzt · Schokoladenmanufaktur · WG-Suche · Nachbarschaftslärm · Freiwilligenjahr im Tierheim · Repair-Café · Reste im Restaurant · Dank für die Umzugshilfe · Leben ohne Auto · Heizung kaputt · Picknick für den Kurs · Offline-Urlaub oder WG",
  3: "Fahrradverleih · Bootsfahrt · Ferienjob · Ausbildung oder Studium · Umzug aufs Land · Stadtimkerei · Tempolimit 30 · Kochkurs · Schulbeginn · verpasste Kurstermine · Besuch im Krankenhaus · Instrument oder Bargeld",
  4: "Stadtfest · Radiostudio · Smartphone lernen · Digitale Hilfe · Erster Job im Café · Saatgutbibliothek · Schuluniform · Prüfung bestanden · Haustiere in der Wohnung · freier Vormittag · Flohmarkt im Hof · Landleben oder Schuluniform",
  5: "Internet-Hotline · Sprachreise · Hund im Mietshaus · Autofreie Innenstadt · Sprachkurs in Wien · Kletterboom · Handyfreie Restaurants · Festival · Online-Shopping · Party ankündigen · Radausflug · Online-Lernen oder regionale Lebensmittel",
  6: "Hotel · Hafenrundfahrt · Geschenk für die Mutter · Lesen Jugendliche noch? · Fahrradreise an der Donau · Wochenmarkt · Hunde im Büro · Neuer Job · Smartphones für Kinder · Kurs wechseln · Geburtstagsüberraschung · Nebenjob oder autofreie Innenstadt",
  7: "Brücke gesperrt · Bio-Bauernhof · Schüleraustausch · Hausaufgaben · Ein Jahr ohne Auto · Lesepaten · Kostenloser Nahverkehr · Geburtstag verpasst · Freiwilliges Jahr · Vertrag pausieren · Nachbarschaftsfest · Teilzeit oder Haustiere",
  8: "Werkstatt · Glasbläserei · Klassenfahrt · Leistungssport · Neue Nachbarn · Secondhand · Zuckersteuer · Fahrrad repariert · Fleisch in der Kantine · Danke an die Lehrerin · Umzugshilfe · Wählen mit 16 oder Sport im Verein",
  9: "Gewinnspiel · Stadionführung · Wohnen für Hilfe · Untermiete · Austausch in der Schweiz · Kino im Park · Hausaufgaben · Deutsch lernen · Sonntags einkaufen · voller Fahrradkeller · Sprachcafé · Soziale Medien oder kostenlose Museen",
  10: "Kino-Hotline · Plastik vermeiden · Meer oder Berge · Fleisch ja oder nein · Hochzeit im Dorf · Sprachlern-Apps · Feuerwerk an Silvester · Wohnung gefunden · Stars als Vorbilder · verlorenes Buch · Kurzurlaub · Auslandsjahr oder täglich kochen",
  11: "Bergrettung · Salzbergwerk · Homeoffice · Vier-Tage-Woche · Nachtdienst · Foodsharing · Wahlrecht ab 16 · Gastfamilie · Prüfungen · Abschied vom Verein · Kochabend · Großeltern oder Homeoffice",
  12: "Tierarzt-Notdienst · Kletterhalle · Taschengeld · Bargeld oder Karte · Neuer Chor · E-Sport · Mehr Homeoffice · Vergessener Geburtstag · Erreichbar im Urlaub · Termin absagen · Hilfe für den Nachbarn · Gebrauchte Kleidung oder Ganztagsschule",
  13: "Verkehrsfunk · Stadtrundfahrt · Konzertkarten · Musikunterricht · Rückkehr in die Heimatstadt · Leihläden · Plastikfreie Supermärkte · Straßenfest · Kostenloser Nahverkehr · Referat verschieben · Ausflug mit Kindern · Handy im Restaurant oder eigenes Auto",
  14: "Reisebüro · Dampferfahrt · Studium im Ausland · E-Sport · Studium mit 40 · Bücherschrank · Tiere im Zirkus · Tanzkurs · Mehr Grün · Waschmaschine defekt · Wohnung renovieren · Papier oder Verantwortung im Haushalt",
  15: "Stadtbibliothek · Zeppelin-Museum · Führerschein mit 17 · Begleitetes Fahren · Ferien auf dem Bauernhof · Schwimmkurse · Sonntagsfahrverbot · Freund zieht weg · Lernen mit Programmen · Weiterbildung · Spendenlauf · Senioren-WG oder Zug statt Flug",
};

function defined<T>(value: T | undefined): value is T {
  return value !== undefined;
}

function firstDefined<T>(...values: (T | undefined)[]): T | undefined {
  return values.find(defined);
}

function mockId(n: number) {
  return `goethe-b1-mock-${n}`;
}

function teilId(n: number, skill: string, number: number) {
  if (n === 1) return `gb1-${skill}-${number}`;
  return `gb1-m${String(n).padStart(2, "0")}-${skill}-${number}`;
}

function unavailable(message: string): never {
  throw new Error(message);
}

export function listMocks(): MockListItem[] {
  if (USE_DEV_DATA) unavailable("Switch listMocks to the re-export from @/content/exams.");
  return Array.from({ length: 15 }, (_, index) => {
    const n = index + 1;
    return {
      n,
      id: mockId(n),
      title: `Goethe-Zertifikat B1 · Modellsatz ${n}`,
      topics: TOPICS[n],
      available: n === 1,
    };
  });
}

export async function getMock(n: number): Promise<MockExam | null> {
  if (USE_DEV_DATA) unavailable("Switch getMock to the re-export from @/content/exams.");
  if (process.env.NODE_ENV !== "production" && typeof window !== "undefined" && window.localStorage.getItem("dp-fixture-delay") === "1") {
    await new Promise((resolve) => window.setTimeout(resolve, 1600));
  }
  if (n !== 1) return null;
  const mod = await import("@/content/exams/goethe-b1/mock-1");
  return mod.goetheB1Mock;
}

export function teileForSkill(skill: Skill): TaggedTeil[] {
  if (USE_DEV_DATA) unavailable("Switch teileForSkill to the re-export from @/content/exams.");
  const parts = TEIL_META[skill] ?? [];
  const rows: TaggedTeil[] = [];
  parts.forEach((part, index) => {
    const number = index + 1;
    for (let n = 1; n <= listMocks().length; n += 1) {
      rows.push({
        n,
        id: teilId(n, skill, number),
        number,
        title: part.title,
        instruction: part.instruction,
        skill,
        available: n === 1,
      });
    }
  });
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
  if (!exam) return null;
  for (const part of exam.modules) {
    const teil = part.teile.find((entry) => entry.id === teilId);
    if (teil) return { n: listed.n, exam, module: part, teil };
  }
  return null;
}

function hoerenFields(teil: Teil): HoerenFields {
  return teil as Teil & HoerenFields;
}

function speakersFor(teil: Teil): TeilSpeaker[] | undefined {
  const listed = hoerenFields(teil).speakers;
  if (listed?.length) return listed;
  const voiced = teil.stimuli.flatMap((stimulus) => (stimulus.kind === "audio" ? stimulus.audio.speakers : []));
  const people = voiced.filter((speaker) => speaker.role === "moderator" || speaker.role === "guest");
  if (!people.length || !teil.options?.length) return undefined;
  const unique = new Map<string, (typeof people)[number]>();
  for (const speaker of people) unique.set(speaker.id, speaker);
  const roster = [...unique.values()];
  return teil.options.map((option, index) => {
    const match = roster.find((speaker) => option.label.includes(speaker.name) || speaker.name.includes(option.label)) ?? roster[index];
    const role = match?.role === "moderator" || match?.role === "guest" ? match.role : undefined;
    return { id: option.id, name: option.label, role };
  });
}

export function hoerenPresentation(teil: Teil, audio?: Pick<AudioScript, "plays" | "readSeconds"> | null) {
  const fields = hoerenFields(teil);
  const defaults = teilDefaults.hoeren[teil.number] ?? hoerenFallback;
  return {
    playCount: firstDefined(fields.playCount, audio?.plays, defaults.playCount) ?? defaults.playCount,
    readingSeconds: firstDefined(fields.readingSeconds, audio?.readSeconds, defaults.readingSeconds) ?? defaults.readingSeconds,
    hasExample: firstDefined(fields.hasExample, defaults.hasExample) ?? defaults.hasExample,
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
  const task = teil.writing as (NonNullable<Teil["writing"]> & WritingFields) | undefined;
  const defaults = teilDefaults.schreiben[teil.number] ?? schreibenFallback;
  return {
    showBullets: firstDefined(task?.showBullets, defaults.showBullets) ?? defaults.showBullets,
    minutes: firstDefined(teil.suggestedMinutes, defaults.minutes) ?? defaults.minutes,
    post: task?.post,
    targetWords: firstDefined(task?.targetWords, defaults.targetWords) ?? defaults.targetWords,
    bullets: task?.bullets ?? [],
  };
}

export function sprechenPresentation(teil: Teil, seed: string) {
  const task = teil.speaking as (NonNullable<Teil["speaking"]> & SpeakingFields) | undefined;
  const topics = task?.topics ?? [];
  const raw = task?.assignment;
  const partnerPresentation = task?.partnerPresentation;
  if (raw === "choose") return { choose: true as const, assignment: undefined, partnerPresentation };
  if (raw === "A" || raw === "B") return { choose: false as const, assignment: raw, partnerPresentation };
  if (topics.length > 1) {
    const hash = [...seed].reduce((sum, char) => sum + char.charCodeAt(0), 0);
    return { choose: false as const, assignment: hash % 2 === 0 ? ("A" as const) : ("B" as const), partnerPresentation };
  }
  return { choose: false as const, assignment: undefined, partnerPresentation };
}

export function isWhoSays(teil: Teil) {
  return (hoerenPresentation(teil).speakers?.length ?? 0) >= 2;
}
