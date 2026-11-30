import type { AudioScript, ExamModule, Item, MockExam, Speaker, Teil } from "@/lib/exam-model";

const narrator: Speaker = {
  id: "fixture-narr",
  name: "Erzählerin",
  role: "narrator",
  gender: "f",
  voice: "de-DE-f",
};

function audio(id: string, plays: 1 | 2, readSeconds: number, situation: string): AudioScript {
  return {
    id,
    plays,
    readSeconds,
    betweenPlaysSeconds: 0,
    answerSeconds: 0,
    situation,
    speakers: [narrator],
    lines: [{ speaker: narrator.id, text: situation }],
  };
}

function rf(id: string, number: number, prompt: string, stimulusId: string): Item {
  return {
    id,
    number,
    type: "rf",
    prompt,
    correct: "richtig",
    points: 1,
    explanation: "Fixture.",
    stimulusId,
    options: [
      { id: "richtig", label: "Richtig" },
      { id: "falsch", label: "Falsch" },
    ],
  };
}

function mc(id: string, number: number, prompt: string, stimulusId?: string): Item {
  return {
    id,
    number,
    type: "mc3",
    prompt,
    correct: "a",
    points: 1,
    explanation: "Fixture.",
    stimulusId,
    options: [
      { id: "a", label: "Antwort a" },
      { id: "b", label: "Antwort b" },
      { id: "c", label: "Antwort c" },
    ],
  };
}

function hoeren(n: number): ExamModule {
  const prefix = `gb1-m${String(n).padStart(2, "0")}`;
  const text = (index: number) => `${prefix}-h-t1-${index}`;
  const teil1: Teil = {
    id: `${prefix}-hoeren-1`,
    number: 1,
    title: "Kurze Texte",
    instruction: "Sie hören fünf kurze Texte. Zu jedem Text gibt es zwei Aufgaben. Fixture.",
    maxRaw: 4,
    stimuli: [1, 2].map((index) => ({
      kind: "audio" as const,
      id: text(index),
      audio: audio(text(index), 2, 10, `Kurzer Text ${index}. Fixture, kein Prüfungstext.`),
      itemIds: [`${prefix}-h-${index}a`, `${prefix}-h-${index}b`],
    })),
    example: rf(`${prefix}-h-bsp`, 0, "Beispiel: Der Text nennt einen Ort.", text(1)),
    items: [
      rf(`${prefix}-h-1a`, 1, "Der Termin ist am Samstag.", text(1)),
      mc(`${prefix}-h-1b`, 2, "Was soll mitgebracht werden?", text(1)),
      rf(`${prefix}-h-2a`, 3, "Die Ansage gilt für alle Züge.", text(2)),
      mc(`${prefix}-h-2b`, 4, "Wohin fährt der Zug?", text(2)),
    ],
  };
  const teil4: Teil = {
    id: `${prefix}-hoeren-4`,
    number: 4,
    title: "Radiodiskussion",
    instruction: "Wer sagt was? Fixture einer Radiodiskussion.",
    maxRaw: 3,
    options: [
      { id: "mod", label: "Moderator" },
      { id: "g1", label: "Frau Adler" },
      { id: "g2", label: "Herr Bode" },
    ],
    stimuli: [
      {
        kind: "audio",
        id: `${prefix}-h-t4`,
        audio: audio(`${prefix}-h-t4`, 2, 60, "Radiodiskussion über Schulhöfe. Fixture."),
        itemIds: [`${prefix}-h-23`, `${prefix}-h-24`, `${prefix}-h-25`],
      },
    ],
    example: {
      id: `${prefix}-h-bsp-4`,
      number: 0,
      type: "mc3",
      prompt: "Beispiel: Begrüßt die Hörerinnen und Hörer.",
      correct: "mod",
      points: 0,
      explanation: "Fixture.",
    },
    items: ["Findet mehr Pausen wichtig.", "Sorgt sich um die Kosten.", "Schlägt einen Kompromiss vor."].map((prompt, index) => ({
      id: `${prefix}-h-${23 + index}`,
      number: 23 + index,
      type: "mc3" as const,
      prompt,
      correct: index === 1 ? "g2" : index === 2 ? "mod" : "g1",
      points: 1,
      explanation: "Fixture.",
    })),
  };
  const stub = (number: number, title: string): Teil => ({
    id: `${prefix}-hoeren-${number}`,
    number,
    title,
    instruction: "Fixture.",
    maxRaw: 1,
    stimuli: [],
    items: [],
  });
  return {
    id: "hoeren",
    skill: "hoeren",
    title: "Hören",
    minutes: 40,
    transferMinutes: 5,
    intro: { text: "Fixture-Modul Hören." },
    teile: [teil1, stub(2, "Führung oder Vortrag"), stub(3, "Gespräch"), teil4],
  };
}

function schreiben(n: number): ExamModule {
  const prefix = `gb1-m${String(n).padStart(2, "0")}`;
  const base = {
    signals: [["meinung"]],
    rubric: [{ id: "erfuellung", label: "Aufgabenerfüllung", max: 40 }],
  };
  const teil = (number: number, title: string, minutes: number, words: number, situation: string, bullets: string[]): Teil => ({
    id: `${prefix}-schreiben-${number}`,
    number,
    title,
    instruction: situation,
    suggestedMinutes: minutes,
    maxRaw: number === 3 ? 20 : 40,
    stimuli: [],
    items: [],
    writing: {
      id: `${prefix}-schreiben-${number}`,
      situation,
      bullets,
      minWords: Math.round(words * 0.75),
      maxWords: Math.round(words * 1.25),
      targetWords: words,
      register: number === 1 ? "informell" : "halbformell",
      ...base,
      rubric: [{ id: "erfuellung", label: "Aufgabenerfüllung", max: number === 3 ? 20 : 40 }],
    },
  });
  return {
    id: "schreiben",
    skill: "schreiben",
    title: "Schreiben",
    minutes: 60,
    intro: { text: "Fixture-Modul Schreiben." },
    teile: [
      teil(1, "E-Mail", 20, 80, "Schreiben Sie eine E-Mail an eine Freundin. Fixture.", ["Bedanken Sie sich.", "Beschreiben Sie den Abend.", "Machen Sie einen Vorschlag."]),
      teil(2, "Gästebuch", 25, 80, "Schreiben Sie Ihre Meinung zu dem Eintrag. Fixture.", []),
      teil(3, "Nachricht", 15, 40, "Schreiben Sie eine Nachricht an Ihre Kursleiterin. Fixture.", ["Entschuldigen Sie sich.", "Nennen Sie den Grund.", "Schlagen Sie einen neuen Termin vor."]),
    ],
  };
}

function sprechen(n: number): ExamModule {
  const prefix = `gb1-m${String(n).padStart(2, "0")}`;
  const slides = ["Folie 1: Thema vorstellen", "Folie 2: eigene Erfahrung", "Folie 3: Situation bei Ihnen", "Folie 4: Vorteile, Nachteile, Meinung", "Folie 5: Schluss und Dank"];
  return {
    id: "sprechen",
    skill: "sprechen",
    title: "Sprechen",
    minutes: 15,
    prepMinutes: 15,
    intro: { text: "Fixture-Modul Sprechen." },
    teile: [
      {
        id: `${prefix}-sprechen-1`,
        number: 1,
        title: "Gemeinsam planen",
        instruction: "Planen Sie gemeinsam. Fixture.",
        maxRaw: 28,
        stimuli: [],
        items: [],
        speaking: {
          id: `${prefix}-sprechen-1`,
          minutes: 3,
          situation: "Sie planen ein Picknick. Fixture.",
          prompts: ["Wann?", "Wo?", "Essen?", "Bei Regen?"],
          checklist: ["Zeit genannt"],
          rubric: [{ id: "erfuellung", label: "Aufgabenerfüllung", max: 28 }],
        },
      },
      {
        id: `${prefix}-sprechen-2`,
        number: 2,
        title: "Thema präsentieren",
        instruction: "Präsentieren Sie Ihr Thema anhand der Folien. Fixture.",
        suggestedMinutes: 3,
        maxRaw: 40,
        stimuli: [],
        items: [],
        speaking: {
          id: `${prefix}-sprechen-2`,
          minutes: 3,
          situation: "Sie halten einen kurzen Vortrag.",
          prompts: slides,
          topics: [
            { id: "a", title: "Thema A: Sollte man im Urlaub offline sein?", prompts: slides },
            { id: "b", title: "Thema B: Ist eine WG besser als allein wohnen?", prompts: slides },
          ],
          checklist: ["Thema genannt", "Schluss"],
          rubric: [{ id: "erfuellung", label: "Aufgabenerfüllung", max: 40 }],
        },
      },
      {
        id: `${prefix}-sprechen-3`,
        number: 3,
        title: "Rückmeldung",
        instruction: "Reagieren Sie auf die Präsentation. Fixture.",
        suggestedMinutes: 2,
        maxRaw: 16,
        stimuli: [],
        items: [],
        speaking: {
          id: `${prefix}-sprechen-3`,
          minutes: 2,
          situation: "Ihre Partnerin hat einen Vortrag gehalten.",
          prompts: ["Geben Sie eine Rückmeldung.", "Stellen Sie eine Frage."],
          checklist: ["Rückmeldung", "Frage"],
          rubric: [{ id: "erfuellung", label: "Aufgabenerfüllung", max: 16 }],
          cues: [
            { role: "examiner", name: "Frau Berger", text: "Teil 3. Sie haben die Präsentation gehört. Geben Sie eine Rückmeldung und stellen Sie eine Frage." },
            {
              role: "partner",
              name: "Nora",
              text: "Ich finde, man sollte im Urlaub offline sein. Ich erzähle von einer Woche ohne Handy, von der Situation bei uns, von Vorteilen und Nachteilen, und danke euch.",
              reply: true,
            },
            { role: "examiner", name: "Frau Berger", text: "Vielen Dank. Das war Teil 3." },
          ],
        },
      },
    ],
  };
}

function fixtureExam(n: number): MockExam {
  return {
    id: `goethe-b1-mock-${n}`,
    trackId: "goethe-b1",
    provider: "goethe",
    level: "B1",
    title: `Goethe-Zertifikat B1 · Modellsatz ${n} · Fixture`,
    isFree: true,
    label: "Beispieldaten",
    scoring: { kind: "goethe-modular", perModuleMax: 100, pass: 60, convert: { lesen: "x100/30", hoeren: "x100/30" } },
    breaks: [
      { afterModuleId: "lesen", minutes: 15, kind: "pause" },
      { afterModuleId: "hoeren", minutes: 15, kind: "pause" },
    ],
    modules: [
      {
        id: "lesen",
        skill: "lesen",
        title: "Lesen",
        minutes: 65,
        intro: { text: "Fixture." },
        teile: [1, 2, 3, 4, 5].map((number) => ({
          id: `gb1-m${String(n).padStart(2, "0")}-lesen-${number}`,
          number,
          title: ["Blog", "Pressetexte", "Anzeigen", "Kommentare", "Regeln"][number - 1],
          instruction: "Fixture.",
          maxRaw: 1,
          stimuli: [],
          items: [],
        })),
      },
      hoeren(n),
      schreiben(n),
      sprechen(n),
    ],
  };
}

export const fixtureSet2 = fixtureExam(2);
export const fixtureSet3 = fixtureExam(3);

export const fixtureTopics: Record<number, string> = {
  2: "Fixture · Picknick · Urlaub offline",
  3: "Fixture · Schulhof · Radiodiskussion",
};

export const fixtureExtras: Record<
  string,
  {
    playCount?: 1 | 2;
    readingSeconds?: number;
    hasExample?: boolean;
    speakers?: { id: string; name: string; role?: "moderator" | "guest" }[];
    bullets?: string[];
    showBullets?: boolean;
    post?: { author: string; date: string; time: string; text: string };
    assignment?: "A" | "B";
    partnerPresentation?: string;
  }
> = {};

for (const n of [2, 3]) {
  const prefix = `gb1-m${String(n).padStart(2, "0")}`;
  fixtureExtras[`${prefix}-hoeren-1`] = { playCount: 2, readingSeconds: 10, hasExample: true };
  fixtureExtras[`${prefix}-hoeren-2`] = { playCount: 1, readingSeconds: 60, hasExample: false };
  fixtureExtras[`${prefix}-hoeren-3`] = { playCount: 1, readingSeconds: 60, hasExample: false };
  fixtureExtras[`${prefix}-hoeren-4`] = {
    playCount: 2,
    readingSeconds: 60,
    hasExample: true,
    speakers: [
      { id: "mod", name: "Moderator", role: "moderator" },
      { id: "g1", name: "Frau Adler", role: "guest" },
      { id: "g2", name: "Herr Bode", role: "guest" },
    ],
  };
  fixtureExtras[`${prefix}-schreiben-2`] = {
    showBullets: false,
    post: {
      author: "Mara K.",
      date: "12. März",
      time: "18:40",
      text: "Ich finde, ein Urlaub ohne Internet ist heute kaum noch möglich. Familien brauchen das Handy für Tickets und Nachrichten. Fixture-Eintrag, etwa fünfzig Wörter, damit die Karte wie ein Gästebuch wirkt.",
    },
  };
  fixtureExtras[`${prefix}-schreiben-3`] = { showBullets: true };
  fixtureExtras[`${prefix}-sprechen-2`] = { assignment: "A" };
  fixtureExtras[`${prefix}-sprechen-3`] = {
    partnerPresentation: "Ich finde, man sollte im Urlaub offline sein. Ich erzähle von einer Woche ohne Handy, von der Situation bei uns, von Vorteilen und Nachteilen, und danke euch.",
  };
}
