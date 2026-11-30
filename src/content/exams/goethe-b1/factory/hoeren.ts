import { REPEAT_CUE, RF_OPTIONS, type AudioScript, type Item, type Speaker, type Teil } from "@/lib/exam-model";
import { NARRATOR } from "@/content/exams/goethe-b1/speakers";
import { setPrefix, teilId } from "@/content/exams/goethe-b1/ids";
import { TEIL_META } from "@/content/exams/goethe-b1/meta";
import { bindSpeakers } from "@/content/exams/goethe-b1/people";
import type { HoerenSet, McDef, PersonDef, RfDef, ScriptLineDef, T1Text, WhoDef } from "@/content/exams/goethe-b1/types";

function narrate(id: string, lines: string[]): AudioScript {
  return {
    id,
    plays: 1,
    readSeconds: 0,
    betweenPlaysSeconds: 0,
    answerSeconds: 0,
    speakers: [NARRATOR],
    lines: lines.map((text) => ({ speaker: NARRATOR.id, text, rate: "-12%" })),
  };
}

function rfItem(id: string, number: number, def: RfDef, stimulusId?: string): Item {
  return {
    id,
    number,
    type: "rf",
    prompt: def.prompt,
    options: RF_OPTIONS,
    correct: def.correct,
    points: 1,
    explanation: def.explanation,
    glossary: def.glossary,
    stimulusId,
  };
}

function mcItem(id: string, number: number, def: McDef, stimulusId?: string): Item {
  return {
    id,
    number,
    type: "mc3",
    prompt: def.prompt,
    options: [
      { id: "a", label: def.a },
      { id: "b", label: def.b },
      { id: "c", label: def.c },
    ],
    correct: def.correct,
    points: 1,
    explanation: def.explanation,
    glossary: def.glossary,
    stimulusId,
  };
}

function whoItem(id: string, number: number, def: WhoDef, options: { id: string; label: string }[]): Item {
  return {
    id,
    number,
    type: "mc3",
    prompt: def.prompt,
    options,
    correct: def.correct,
    points: 1,
    explanation: def.explanation,
  };
}

function spoken(id: string, speaker: Speaker, lines: string[], extra: Partial<AudioScript>): AudioScript {
  return {
    id,
    plays: 2,
    readSeconds: 10.5,
    betweenPlaysSeconds: 3.8,
    answerSeconds: 6.5,
    repeatCue: REPEAT_CUE,
    speakers: [speaker],
    lines: lines.map((text) => ({ speaker: speaker.id, text })),
    ...extra,
  };
}

function dialogue(id: string, speakers: Speaker[], lines: ScriptLineDef[], extra: Partial<AudioScript>): AudioScript {
  const byLocal = new Map(speakers.map((speaker) => [speaker.id.split("-").pop() ?? speaker.id, speaker]));
  return {
    id,
    plays: 1,
    readSeconds: 60.8,
    betweenPlaysSeconds: 0,
    answerSeconds: 10,
    speakers,
    lines: lines.map((line) => {
      const speaker = speakers.find((entry) => entry.id.endsWith(`-${line.speaker}`)) ?? byLocal.get(line.speaker);
      if (!speaker) throw new Error(`${id}: unbekannter Sprecher ${line.speaker}`);
      return { speaker: speaker.id, text: line.text };
    }),
    ...extra,
  };
}

function textAudio(id: string, speaker: Speaker, text: T1Text, readCue?: string): AudioScript {
  return spoken(id, speaker, text.lines, {
    situation: text.situation,
    scene: text.scene,
    readCue,
  });
}

export function buildHoeren(setNumber: number, set: HoerenSet): { intro: AudioScript; teile: Teil[] } {
  const prefix = setPrefix(setNumber);
  const meta = TEIL_META.hoeren;

  const t1People = bindSpeakers([set.t1.example.speaker, ...set.t1.texts.map((text) => text.speaker)], `${prefix}-t1`);
  const person = (id: string) => {
    const speaker = t1People.get(id);
    if (!speaker) throw new Error(`Sprecher ${id} fehlt in Teil 1.`);
    return speaker;
  };
  const exampleAudio = textAudio(`${prefix}-h-bsp`, person(set.t1.example.speaker.id), set.t1.example);
  const texts = set.t1.texts.map((text, index) =>
    textAudio(
      `${prefix}-h-t1-${index + 1}`,
      person(text.speaker.id),
      text,
      `Lesen Sie nun die Aufgaben ${index * 2 + 1} und ${index * 2 + 2}. Dazu haben Sie zehn Sekunden Zeit.`,
    ),
  );

  const t2People = bindSpeakers([set.t2.speaker], `${prefix}-h-t2`);
  const t2Speaker = t2People.get(set.t2.speaker.id);
  if (!t2Speaker) throw new Error("Teil 2 ohne Sprecher");

  const t3People = bindSpeakers(set.t3.speakers, `${prefix}-h-t3`);
  const t4People = bindSpeakers(set.t4.speakers, `${prefix}-h-t4`);
  const t3Speakers = set.t3.speakers.map((person) => {
    const speaker = t3People.get(person.id);
    if (!speaker) throw new Error(person.id);
    return speaker;
  });
  const t4Speakers = set.t4.speakers.map((person) => {
    const speaker = t4People.get(person.id);
    if (!speaker) throw new Error(person.id);
    return speaker;
  });

  const t1Items: Item[] = [];
  set.t1.texts.forEach((text, index) => {
    const stimulusId = `${prefix}-h-t1-${index + 1}`;
    const left = index * 2 + 1;
    t1Items.push(rfItem(`${prefix}-h-${left}`, left, text.rf, stimulusId));
    t1Items.push(mcItem(`${prefix}-h-${left + 1}`, left + 1, text.mc, stimulusId));
  });

  const teil1: Teil = {
    id: teilId(setNumber, "hoeren", 1),
    number: 1,
    title: meta[0].title,
    instruction: meta[0].instruction,
    maxRaw: 10,
    playCount: 2,
    readingSeconds: 10,
    hasExample: true,
    introAudio: narrate(`${prefix}-h-t1-intro`, [
      "Teil 1.",
      "Sie hören nun fünf kurze Texte.",
      "Sie hören jeden Text zweimal.",
      "Zu jedem Text lösen Sie zwei Aufgaben.",
      "Wählen Sie bei jeder Aufgabe die richtige Lösung.",
      "Lesen Sie zuerst das Beispiel.",
      "Dazu haben Sie zehn Sekunden Zeit.",
    ]),
    endAudio: narrate(`${prefix}-h-t1-ende`, ["Ende von Hören, Teil 1."]),
    exampleItems: [
      rfItem(`${prefix}-h-bsp-1`, 0, set.t1.example.rf, `${prefix}-h-bsp`),
      mcItem(`${prefix}-h-bsp-2`, 0, set.t1.example.mc, `${prefix}-h-bsp`),
    ],
    exampleStimulus: { kind: "audio", id: `${prefix}-h-bsp`, itemIds: [`${prefix}-h-bsp-1`, `${prefix}-h-bsp-2`], audio: exampleAudio },
    stimuli: texts.map((audio, index) => ({
      kind: "audio" as const,
      id: `${prefix}-h-t1-${index + 1}`,
      itemIds: [`${prefix}-h-${index * 2 + 1}`, `${prefix}-h-${index * 2 + 2}`],
      audio,
    })),
    items: t1Items,
  };

  const teil2: Teil = {
    id: teilId(setNumber, "hoeren", 2),
    number: 2,
    title: meta[1].title,
    instruction: meta[1].instruction,
    maxRaw: 5,
    playCount: 1,
    readingSeconds: 60,
    hasExample: false,
    introAudio: narrate(`${prefix}-h-t2-intro`, [
      "Teil 2.",
      "Sie hören einen Text.",
      "Sie hören den Text einmal.",
      "Dazu lösen Sie fünf Aufgaben.",
      "Lesen Sie jetzt die Aufgaben 11 bis 15.",
      "Dazu haben Sie sechzig Sekunden Zeit.",
    ]),
    endAudio: narrate(`${prefix}-h-t2-ende`, ["Ende von Hören, Teil 2."]),
    stimuli: [
      {
        kind: "audio",
        id: `${prefix}-h-t2`,
        itemIds: [11, 12, 13, 14, 15].map((number) => `${prefix}-h-${number}`),
        audio: spoken(`${prefix}-h-t2`, t2Speaker, set.t2.lines, {
          plays: 1,
          readSeconds: 60.8,
          betweenPlaysSeconds: 0,
          answerSeconds: 10,
          repeatCue: undefined,
          situation: set.t2.situation,
          scene: "museum",
        }),
      },
    ],
    items: set.t2.items.map((item, index) => mcItem(`${prefix}-h-${11 + index}`, 11 + index, item, `${prefix}-h-t2`)),
  };

  const teil3: Teil = {
    id: teilId(setNumber, "hoeren", 3),
    number: 3,
    title: meta[2].title,
    instruction: meta[2].instruction,
    maxRaw: 7,
    playCount: 1,
    readingSeconds: 60,
    hasExample: false,
    introAudio: narrate(`${prefix}-h-t3-intro`, [
      "Teil 3.",
      "Sie hören ein Gespräch.",
      "Sie hören das Gespräch einmal.",
      "Dazu lösen Sie sieben Aufgaben.",
      "Entscheiden Sie, ob die Aussage richtig oder falsch ist.",
      "Lesen Sie jetzt die Aufgaben 16 bis 22.",
      "Dazu haben Sie sechzig Sekunden Zeit.",
    ]),
    endAudio: narrate(`${prefix}-h-t3-ende`, ["Ende von Hören, Teil 3."]),
    stimuli: [
      {
        kind: "audio",
        id: `${prefix}-h-t3`,
        itemIds: [16, 17, 18, 19, 20, 21, 22].map((number) => `${prefix}-h-${number}`),
        audio: dialogue(`${prefix}-h-t3`, t3Speakers, set.t3.lines, {
          situation: set.t3.situation,
          scene: "street",
        }),
      },
    ],
    items: set.t3.items.map((item, index) => rfItem(`${prefix}-h-${16 + index}`, 16 + index, item, `${prefix}-h-t3`)),
  };

  const options = set.t4.options.map((option) => ({ id: option.id, label: option.label }));
  const teil4: Teil = {
    id: teilId(setNumber, "hoeren", 4),
    number: 4,
    title: meta[3].title,
    instruction: meta[3].instruction,
    maxRaw: 8,
    playCount: 2,
    readingSeconds: 60,
    hasExample: true,
    speakers: options.map((option) => {
      const person = set.t4.speakers.find((entry) => option.label.includes(entry.name));
      const role = person?.role === "moderator" || person?.role === "guest" ? person.role : undefined;
      return { id: option.id, name: option.label, role };
    }),
    options,
    introAudio: narrate(`${prefix}-h-t4-intro`, [
      "Teil 4.",
      "Sie hören eine Diskussion im Radio.",
      "Sie hören die Diskussion zweimal.",
      "Dazu lösen Sie acht Aufgaben.",
      "Wer sagt das?",
      "Lesen Sie jetzt die Aufgaben 23 bis 30.",
      "Dazu haben Sie sechzig Sekunden Zeit.",
    ]),
    endAudio: narrate(`${prefix}-h-t4-ende`, [
      "Ende von Hören, Teil 4.",
      "Sie haben nun fünf Minuten Zeit, Ihre Ergebnisse auf den Antwortbogen zu übertragen.",
    ]),
    example: whoItem(`${prefix}-h-bsp-4`, 0, set.t4.example, options),
    stimuli: [
      {
        kind: "audio",
        id: `${prefix}-h-t4`,
        itemIds: [23, 24, 25, 26, 27, 28, 29, 30].map((number) => `${prefix}-h-${number}`),
        audio: dialogue(`${prefix}-h-t4`, t4Speakers, set.t4.lines, {
          plays: 2,
          readSeconds: 60.8,
          betweenPlaysSeconds: 3.8,
          answerSeconds: 10,
          repeatCue: REPEAT_CUE,
          situation: set.t4.situation,
          scene: "radio",
        }),
      },
    ],
    items: set.t4.items.map((item, index) => whoItem(`${prefix}-h-${23 + index}`, 23 + index, item, options)),
  };

  return {
    intro: narrate(`${prefix}-h-intro`, [
      "Zertifikat B1, Modul Hören.",
      "Das Modul hat vier Teile.",
      "Sie hören mehrere Texte und lösen Aufgaben dazu.",
      "Vor den Aufgaben haben Sie Zeit, die Aufgaben zu lesen.",
      "Am Ende jeder Pause hören Sie dieses Signal.",
      "Übertragen Sie Ihre Lösungen danach auf den Antwortbogen.",
      "Dafür haben Sie am Ende des Hörverstehens fünf Minuten Zeit.",
    ]),
    teile: [teil1, teil2, teil3, teil4],
  };
}

export function hoerenPeople(set: HoerenSet): PersonDef[] {
  return [set.t1.example.speaker, ...set.t1.texts.map((text) => text.speaker), set.t2.speaker, ...set.t3.speakers, ...set.t4.speakers];
}
