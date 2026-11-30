import { REPEAT_CUE, type AudioScript, type RubricCriterion, type Teil } from "@/lib/exam-model";
import { NARRATOR, PARTNERIN } from "@/content/exams/goethe-b1/speakers";
import { setPrefix, teilId } from "@/content/exams/goethe-b1/ids";
import { SLIDES, TEIL_META } from "@/content/exams/goethe-b1/meta";
import type { SprechenSet } from "@/content/exams/goethe-b1/types";

const rubric1: RubricCriterion[] = [
  { id: "erfuellung", label: "Aufgabenerfüllung", max: 8 },
  { id: "interaktion", label: "Interaktion", max: 4 },
  { id: "wortschatz", label: "Wortschatz", max: 8 },
  { id: "strukturen", label: "Strukturen", max: 8 },
];

const rubric2: RubricCriterion[] = [
  { id: "erfuellung", label: "Aufgabenerfüllung", max: 12 },
  { id: "interaktion", label: "Interaktion", max: 4 },
  { id: "wortschatz", label: "Wortschatz", max: 12 },
  { id: "strukturen", label: "Strukturen", max: 12 },
];

const rubric3: RubricCriterion[] = [
  { id: "erfuellung", label: "Aufgabenerfüllung", max: 4 },
  { id: "interaktion", label: "Interaktion", max: 4 },
  { id: "wortschatz", label: "Wortschatz", max: 4 },
  { id: "strukturen", label: "Strukturen", max: 4 },
];

function duo(id: string, lines: { speaker: "narrator" | "partnerin"; text: string }[]): AudioScript {
  return {
    id,
    plays: 1,
    readSeconds: 0,
    betweenPlaysSeconds: 0,
    answerSeconds: 0,
    repeatCue: REPEAT_CUE,
    speakers: [NARRATOR, PARTNERIN],
    lines: lines.map((line) => ({
      speaker: line.speaker === "narrator" ? NARRATOR.id : PARTNERIN.id,
      text: line.text,
    })),
  };
}

export function buildSprechen(setNumber: number, set: SprechenSet): Teil[] {
  const prefix = setPrefix(setNumber);
  const meta = TEIL_META.sprechen;
  const id = (teil: number) => teilId(setNumber, "sprechen", teil);
  const topicA = set.t2.topicA;
  const topicB = set.t2.topicB;

  return [
    {
      id: id(1),
      number: 1,
      title: meta[0].title,
      suggestedMinutes: 3,
      maxRaw: 28,
      instruction: meta[0].instruction,
      stimuli: [],
      items: [],
      speaking: {
        id: `${prefix}-sprechen-1`,
        minutes: 3,
        rubric: rubric1,
        situation: set.t1.situation,
        boxTitle: set.t1.boxTitle,
        prompts: [...set.t1.prompts],
        partnerLines: [{ name: set.t1.partnerName, text: set.t1.opener }],
        cues: [
          { role: "examiner", name: "Frau Berger", text: "Guten Tag. Ich bin Frau Berger und leite die mündliche Prüfung. Wir beginnen." },
          {
            role: "examiner",
            name: "Frau Berger",
            text: `Teil 1. ${set.t1.boxTitle}. Planen Sie gemeinsam. Gehen Sie auf alle Punkte ein. Sie haben etwa drei Minuten. Bitte beginnen Sie.`,
          },
          { role: "partner", name: set.t1.partnerName, text: set.t1.opener, reply: true },
          ...set.t1.prompts.slice(1).map((prompt) => ({
            role: "partner" as const,
            name: set.t1.partnerName,
            text: `Einverstanden. ${prompt}`,
            reply: true,
          })),
          { role: "examiner", name: "Frau Berger", text: "Vielen Dank. Das war Teil 1." },
        ],
        checklist: ["alle vier Punkte angesprochen", "Vorschlag gemacht", "auf die Partnerin reagiert", "gemeinsam entschieden"],
        examinerAudio: duo(`${prefix}-s-t1`, [
          { speaker: "narrator", text: "Teil 1. Sie planen gemeinsam. Sie haben etwa drei Minuten." },
          { speaker: "partnerin", text: set.t1.opener },
        ]),
      },
    },
    {
      id: id(2),
      number: 2,
      title: meta[1].title,
      suggestedMinutes: 3,
      maxRaw: 40,
      instruction: meta[1].instruction,
      stimuli: [],
      items: [],
      speaking: {
        id: `${prefix}-sprechen-2`,
        minutes: 3,
        rubric: rubric2,
        assignment: "assigned",
        situation: "Sie halten einen kurzen Vortrag. Ihr Thema ist fest zugeteilt. Die Partnerin hört zu und präsentiert danach das andere Thema.",
        prompts: SLIDES,
        topics: [
          { id: topicA.id, title: topicA.title, prompts: SLIDES },
          { id: topicB.id, title: topicB.title, prompts: SLIDES },
        ],
        partnerTalk: { [topicA.id]: topicA.talk, [topicB.id]: topicB.talk },
        checklist: ["Thema genannt", "eigene Erfahrung", "Situation vor Ort", "Vorteile oder Nachteile und Meinung", "Schluss"],
        examinerAudio: duo(`${prefix}-s-t2`, [
          { speaker: "narrator", text: "Teil 2. Ihr Thema ist fest. Halten Sie einen kurzen Vortrag. Sie haben etwa drei Minuten." },
          { speaker: "narrator", text: "Sprechen Sie zum Thema, zu Ihrer Erfahrung, zur Situation bei Ihnen, zu Vorteilen und Nachteilen, und schließen Sie kurz." },
        ]),
      },
    },
    {
      id: id(3),
      number: 3,
      title: meta[2].title,
      suggestedMinutes: 2,
      maxRaw: 16,
      instruction: meta[2].instruction,
      stimuli: [],
      items: [],
      speaking: {
        id: `${prefix}-sprechen-3`,
        minutes: 2,
        rubric: rubric3,
        assignment: "assigned",
        situation: `${set.t1.partnerName} hat einen Vortrag gehalten. Reagieren Sie auf das, was Sie gehört haben.`,
        prompts: ["Sagen Sie, was Sie am Vortrag interessant fanden.", "Stellen Sie eine Frage zum Vortrag.", "Antworten Sie auf die Frage Ihrer Partnerin."],
        topics: [
          { id: topicA.id, title: topicA.title, prompts: SLIDES },
          { id: topicB.id, title: topicB.title, prompts: SLIDES },
        ],
        partnerTalk: { [topicA.id]: topicA.talk, [topicB.id]: topicB.talk },
        followupByTopic: set.t3.followups,
        partnerLines: [{ name: set.t1.partnerName, text: "Ich habe meinen Vortrag beendet." }],
        checklist: ["auf den Vortrag reagiert", "eine Frage gestellt", "die Frage beantwortet"],
        examinerAudio: duo(`${prefix}-s-t3`, [
          { speaker: "narrator", text: "Teil 3. Geben Sie eine Rückmeldung zum Vortrag Ihrer Partnerin und stellen Sie eine Frage." },
        ]),
        followupAudio: {
          [topicA.id]: duo(`${prefix}-s-t3-${topicA.id}`, [{ speaker: "partnerin", text: set.t3.followups[topicA.id] ?? "Was war für Sie der wichtigste Punkt?" }]),
          [topicB.id]: duo(`${prefix}-s-t3-${topicB.id}`, [{ speaker: "partnerin", text: set.t3.followups[topicB.id] ?? "Was war für Sie der wichtigste Punkt?" }]),
        },
      },
    },
  ];
}
