import type { MockExam } from "@/lib/exam-model";
import { mockExamId } from "@/content/exams/goethe-b1/ids";
import { buildHoeren } from "@/content/exams/goethe-b1/factory/hoeren";
import { buildLesen } from "@/content/exams/goethe-b1/factory/lesen";
import { buildSchreiben } from "@/content/exams/goethe-b1/factory/schreiben";
import { buildSprechen } from "@/content/exams/goethe-b1/factory/sprechen";
import type { GoetheB1Set } from "@/content/exams/goethe-b1/types";

export function buildGoetheB1Mock(setNumber: number, set: GoetheB1Set): MockExam {
  const hoeren = buildHoeren(setNumber, set.hoeren);
  return {
    id: mockExamId(setNumber),
    trackId: "goethe-b1",
    provider: "goethe",
    level: "B1",
    title: `Goethe-Zertifikat B1 · Modellsatz ${setNumber}`,
    isFree: true,
    label: "Beispieldaten",
    setNumber,
    checkBlueprint: true,
    topics: set.topics,
    scoring: {
      kind: "goethe-modular",
      perModuleMax: 100,
      pass: 60,
      convert: { lesen: "x100/30", hoeren: "x100/30" },
    },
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
        intro: {
          text: "Das Modul Lesen hat fünf Teile und dauert 65 Minuten. Sie können zwischen den Teilen wechseln. Ein Wörterbuch ist nicht erlaubt.",
        },
        teile: buildLesen(setNumber, set.lesen),
      },
      {
        id: "hoeren",
        skill: "hoeren",
        title: "Hören",
        minutes: 40,
        transferMinutes: 5,
        intro: {
          text: "Das Modul Hören hat vier Teile. Die Texte starten von selbst. In der Prüfung können Sie nicht pausieren und nicht zurückspulen. Am Ende haben Sie fünf Minuten für den Antwortbogen.",
          audio: hoeren.intro,
        },
        teile: hoeren.teile,
      },
      {
        id: "schreiben",
        skill: "schreiben",
        title: "Schreiben",
        minutes: 60,
        intro: {
          text: "Das Modul Schreiben dauert 60 Minuten: etwa 20 Minuten für die E-Mail, 25 Minuten für die Meinung und 15 Minuten für die kurze Nachricht.",
        },
        teile: buildSchreiben(setNumber, set.schreiben),
      },
      {
        id: "sprechen",
        skill: "sprechen",
        title: "Sprechen",
        minutes: 15,
        prepMinutes: 15,
        intro: {
          text: "Das Modul Sprechen dauert etwa 15 Minuten, dazu 15 Minuten Vorbereitung. Sie planen, halten einen kurzen Vortrag zu einem festen Thema und reagieren auf den Vortrag Ihrer Partnerin.",
        },
        teile: buildSprechen(setNumber, set.sprechen),
        moduleRubric: [{ id: "aussprache", label: "Aussprache", max: 16 }],
      },
    ],
  };
}
