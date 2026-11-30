import type { RubricCriterion, Teil } from "@/lib/exam-model";
import { setPrefix, teilId } from "@/content/exams/goethe-b1/ids";
import { TEIL_META } from "@/content/exams/goethe-b1/meta";
import type { SchreibenSet } from "@/content/exams/goethe-b1/types";

const rubric40: RubricCriterion[] = [
  { id: "erfuellung", label: "Aufgabenerfüllung", max: 10 },
  { id: "kohaerenz", label: "Kohärenz", max: 10 },
  { id: "wortschatz", label: "Wortschatz", max: 10 },
  { id: "strukturen", label: "Strukturen", max: 10 },
];

const rubric20: RubricCriterion[] = [
  { id: "erfuellung", label: "Aufgabenerfüllung", max: 5 },
  { id: "kohaerenz", label: "Kohärenz", max: 5 },
  { id: "wortschatz", label: "Wortschatz", max: 5 },
  { id: "strukturen", label: "Strukturen", max: 5 },
];

export function buildSchreiben(setNumber: number, set: SchreibenSet): Teil[] {
  const prefix = setPrefix(setNumber);
  const meta = TEIL_META.schreiben;
  const id = (teil: number) => teilId(setNumber, "schreiben", teil);
  return [
    {
      id: id(1),
      number: 1,
      title: set.t1.title || meta[0].title,
      suggestedMinutes: 20,
      maxRaw: 40,
      instruction: meta[0].instruction,
      stimuli: [],
      items: [],
      writing: {
        id: `${prefix}-schreiben-1`,
        register: "informell",
        targetWords: 80,
        minWords: 60,
        maxWords: 110,
        rubric: rubric40,
        situation: set.t1.situation,
        bullets: [...set.t1.bullets],
        signals: set.t1.signals,
        showBullets: true,
        structureHint: set.t1.structureHint,
      },
    },
    {
      id: id(2),
      number: 2,
      title: set.t2.title || meta[1].title,
      suggestedMinutes: 25,
      maxRaw: 40,
      instruction: meta[1].instruction,
      stimuli: [],
      items: [],
      writing: {
        id: `${prefix}-schreiben-2`,
        register: "halbformell, Gästebuch",
        targetWords: 80,
        minWords: 60,
        maxWords: 120,
        rubric: rubric40,
        situation: set.t2.situation,
        bullets: [],
        signals: set.t2.signals,
        showBullets: false,
        post: set.t2.post,
      },
    },
    {
      id: id(3),
      number: 3,
      title: set.t3.title || meta[2].title,
      suggestedMinutes: 15,
      maxRaw: 20,
      instruction: meta[2].instruction,
      stimuli: [],
      items: [],
      writing: {
        id: `${prefix}-schreiben-3`,
        register: "halbformell",
        targetWords: 40,
        minWords: 30,
        maxWords: 70,
        rubric: rubric20,
        situation: set.t3.situation,
        bullets: set.t3.bullets,
        signals: set.t3.signals,
        showBullets: true,
        structureHint: "Vergessen Sie nicht die Anrede und den Gruß am Schluss.",
      },
    },
  ];
}
