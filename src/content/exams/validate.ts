import { NARRATOR } from "@/content/exams/goethe-b1/speakers";
import {
  clipVoiceError,
  clipsForScript,
  scriptsInModule,
  teilSpeakers,
  voiceClash,
  type AudioScript,
  type ExamModule,
  type Item,
  type MockExam,
  type Speaker,
  type Teil,
} from "@/lib/exam-model";
import { wordCount } from "@/lib/format";

function numbers(module: ExamModule) {
  return module.teile.flatMap((teil) => teil.items.map((item) => item.number));
}

export function assertVoices(exam: MockExam, narrator: Speaker): string[] {
  const errors: string[] = [];
  for (const part of exam.modules) {
    for (const script of scriptsInModule(part)) {
      for (const clip of clipsForScript(script, narrator)) {
        const clash = clipVoiceError(clip);
        if (clash) errors.push(`${exam.id}: ${clash}`);
      }
    }
    for (const teil of part.teile) {
      const clash = voiceClash(teilSpeakers(teil, narrator));
      if (clash) errors.push(`${exam.id} ${part.skill} Teil ${teil.number}: ${clash}`);
    }
  }
  return errors;
}

export function assertTeilCounts(
  exam: MockExam,
  expect: { skill: string; counts: number[]; plays?: number[]; voices?: number[] }[],
): string[] {
  const errors: string[] = [];
  for (const spec of expect) {
    const part = exam.modules.find((entry) => entry.skill === spec.skill);
    if (!part) {
      errors.push(`${exam.id}: Modul ${spec.skill} fehlt`);
      continue;
    }
    const got = part.teile.map((teil) => teil.items.length);
    if (got.join(",") !== spec.counts.join(",")) errors.push(`${exam.id} ${spec.skill}: ${got.join(",")} statt ${spec.counts.join(",")}`);
    if (spec.plays) {
      const plays = part.teile.map((teil) => {
        const stimulus = teil.stimuli.find((entry) => entry.kind === "audio");
        return stimulus && stimulus.kind === "audio" ? stimulus.audio.plays : 0;
      });
      if (plays.join(",") !== spec.plays.join(",")) errors.push(`${exam.id} ${spec.skill} Plays ${plays.join(",")} statt ${spec.plays.join(",")}`);
    }
    if (spec.voices) {
      const voices = part.teile.map((teil) => {
        const stimulus = teil.stimuli.find((entry) => entry.kind === "audio");
        return stimulus && stimulus.kind === "audio" ? stimulus.audio.speakers.length : 0;
      });
      if (voices.join(",") !== spec.voices.join(",")) errors.push(`${exam.id} ${spec.skill} Stimmen ${voices.join(",")} statt ${spec.voices.join(",")}`);
    }
  }
  return errors;
}

export function validateGoetheB1(exam: MockExam): string[] {
  const errors: string[] = [];
  const fail = (message: string) => errors.push(message);

  if (exam.label !== "Beispieldaten") fail("Modellsatz muss als Beispieldaten gekennzeichnet sein.");
  if (exam.scoring.kind !== "goethe-modular" || exam.scoring.pass !== 60 || exam.scoring.perModuleMax !== 100) {
    fail("Goethe B1 wird pro Modul auf 100 Punkte gewertet, bestanden ab 60.");
  }

  const skills = exam.modules.map((module) => module.skill).join(",");
  if (skills !== "lesen,hoeren,schreiben,sprechen") fail(`Reihenfolge ist ${skills}.`);

  const minutes = exam.modules.map((module) => module.minutes);
  if (minutes.join(",") !== "65,40,60,15") fail(`Modulzeiten ${minutes.join(",")} stimmen nicht.`);

  const hoeren = exam.modules.find((module) => module.skill === "hoeren");
  const sprechen = exam.modules.find((module) => module.skill === "sprechen");
  if (hoeren?.transferMinutes !== 5) fail("Hören braucht 5 Minuten Übertragung.");
  if (sprechen?.prepMinutes !== 15) fail("Sprechen braucht 15 Minuten Vorbereitung.");

  const expectCounts: Record<string, number[]> = {
    lesen: [6, 6, 7, 7, 4],
    hoeren: [10, 5, 7, 8],
  };
  for (const [skill, counts] of Object.entries(expectCounts)) {
    const part = exam.modules.find((entry) => entry.skill === skill);
    if (!part) continue;
    const got = part.teile.map((teil) => teil.items.length);
    if (got.join(",") !== counts.join(",")) fail(`${skill}: Aufgabenzahl ${got.join(",")} statt ${counts.join(",")}.`);
    const raw = part.teile.reduce((sum, teil) => sum + teil.maxRaw, 0);
    if (raw !== 30) fail(`${skill}: ${raw} Rohpunkte statt 30.`);
    const seq = numbers(part);
    const want = Array.from({ length: 30 }, (_, index) => index + 1);
    if (seq.join(",") !== want.join(",")) fail(`${skill}: Nummerierung ist nicht 1 bis 30.`);
  }

  const plays = hoeren?.teile.map((teil) => {
    const stimulus = teil.stimuli.find((entry) => entry.kind === "audio");
    return stimulus && stimulus.kind === "audio" ? stimulus.audio.plays : 0;
  });
  if (plays?.join(",") !== "2,1,1,2") fail(`Hören-Wiederholungen ${plays?.join(",")} statt 2,1,1,2.`);

  const voiceCounts = hoeren?.teile.map((teil) => {
    const stimulus = teil.stimuli.find((entry) => entry.kind === "audio");
    return stimulus && stimulus.kind === "audio" ? stimulus.audio.speakers.length : 0;
  });
  if (voiceCounts && (voiceCounts[0] !== 1 || voiceCounts[1] !== 1 || voiceCounts[2] < 2 || voiceCounts[2] > 4 || voiceCounts[3] < 3 || voiceCounts[3] > 4)) {
    fail(`Hören-Stimmen ${voiceCounts?.join(",")} — erwartet 1, 1, 2–4, 3–4.`);
  }

  hoeren?.teile[0]?.stimuli.forEach((stimulus) => {
    if (stimulus.kind === "audio" && stimulus.audio.speakers.length !== 1) {
      fail(`${stimulus.id} soll eine Stimme haben.`);
    }
  });

  const schreiben = exam.modules.find((module) => module.skill === "schreiben");
  const writeRaw = schreiben?.teile.map((teil) => teil.maxRaw).join(",");
  if (writeRaw !== "40,40,20") fail(`Schreiben-Punkte ${writeRaw} statt 40,40,20.`);
  if (schreiben?.teile.some((teil) => !teil.writing)) fail("Schreiben ohne Schreibaufgabe.");

  const speakRaw = sprechen?.teile.map((teil) => teil.maxRaw).join(",");
  if (speakRaw !== "28,40,16") fail(`Sprechen-Punkte ${speakRaw} statt 28,40,16.`);
  const aussprache = sprechen?.moduleRubric?.find((criterion) => criterion.id === "aussprache")?.max;
  if (aussprache !== 16) fail("Aussprache muss 16 Punkte haben.");

  for (const part of exam.modules) {
    for (const script of scriptsInModule(part)) {
      for (const clip of clipsForScript(script, NARRATOR)) {
        const clash = clipVoiceError(clip);
        if (clash) fail(clash);
      }
    }
    for (const teil of part.teile) {
      const clash = voiceClash(teilSpeakers(teil, NARRATOR));
      if (clash) fail(`Teil ${part.skill} ${teil.number}: ${clash}`);
    }
  }

  if (exam.checkBlueprint) errors.push(...validateGoetheB1Blueprint(exam));

  return errors;
}

/** Stricter length, example and balance checks. Runs only when `exam.checkBlueprint` is set. */
export function validateGoetheB1Blueprint(exam: MockExam): string[] {
  const errors: string[] = [];
  const hoeren = exam.modules.find((module) => module.skill === "hoeren");
  const lesen = exam.modules.find((module) => module.skill === "lesen");
  const schreiben = exam.modules.find((module) => module.skill === "schreiben");
  const sprechen = exam.modules.find((module) => module.skill === "sprechen");
  if (hoeren) errors.push(...validateHoerenShape(exam.id, hoeren.teile));
  if (lesen) errors.push(...validateLesenShape(exam.id, lesen.teile));
  if (schreiben) errors.push(...validateSchreibenShape(exam.id, schreiben.teile));
  if (sprechen) errors.push(...validateSprechenShape(exam.id, sprechen.teile));
  return errors;
}

function scriptWords(audio: AudioScript) {
  return wordCount(audio.lines.map((line) => line.text).join(" "));
}

function audioOf(teil: Teil, index = 0): AudioScript | null {
  const stimulus = teil.stimuli.filter((entry) => entry.kind === "audio")[index];
  return stimulus && stimulus.kind === "audio" ? stimulus.audio : null;
}

const OPTION_STOP = new Set([
  "soll", "eine", "einer", "einem", "einen", "nicht", "oder", "und", "für", "fuer", "mit", "von", "auf", "das", "die", "der", "den", "dem",
  "ist", "sind", "wird", "werden", "hat", "haben", "kann", "man", "sich", "auch", "nur", "noch", "schon", "nach", "über", "ueber", "beim",
  "aber", "dass", "wenn", "dann", "wie", "was", "wer", "wo", "bis", "aus", "vor", "zum", "zur",
]);

function optionMentioned(label: string, text: string) {
  const hay = text.toLocaleLowerCase("de");
  const words = label
    .toLocaleLowerCase("de")
    .split(/[^a-z0-9äöüß]+/)
    .filter((word) => word.length >= 4 && !OPTION_STOP.has(word));
  if (words.length === 0) return hay.includes(label.toLocaleLowerCase("de").trim());
  const hits = words.filter((word) => {
    const stem = word.length > 5 ? word.slice(0, word.length - 2) : word;
    return hay.includes(word) || hay.includes(stem);
  });
  return hits.length >= Math.max(1, Math.ceil(words.length / 2));
}

function letterSpread(items: Item[]) {
  const counts = { a: 0, b: 0, c: 0 };
  for (const item of items) {
    const letter = String(item.correct);
    if (letter === "a" || letter === "b" || letter === "c") counts[letter] += 1;
  }
  return counts;
}

function between(value: number, min: number, max: number) {
  return value >= min && value <= max;
}

function validateHoerenShape(examId: string, teile: Teil[]): string[] {
  const errors: string[] = [];
  const fail = (message: string) => errors.push(`${examId}: ${message}`);
  const [t1, t2, t3, t4] = teile;
  if (!t1 || !t2 || !t3 || !t4) return ["Hören unvollständig."];

  if ((t1.exampleItems?.length ?? 0) !== 2) fail("Hören Teil 1 braucht zwei Beispielaufgaben (richtig/falsch und a/b/c).");
  const exampleTypes = (t1.exampleItems ?? []).map((item) => item.type).sort().join(",");
  if (exampleTypes !== "mc3,rf") fail("Hören Teil 1 Beispiel ist nicht richtig/falsch plus a/b/c.");
  if (t2.example || t2.exampleItems?.length || t3.example || t3.exampleItems?.length) fail("Hören Teil 2 und 3 haben kein Beispiel.");
  if (!t4.example) fail("Hören Teil 4 braucht ein Beispiel.");

  const exampleAudio = t1.exampleStimulus?.kind === "audio" ? t1.exampleStimulus.audio : null;
  if (!exampleAudio) fail("Hören Teil 1 ohne Beispieltext.");
  else {
    const count = scriptWords(exampleAudio);
    if (!between(count, 60, 200)) fail(`Hören Teil 1 Beispiel hat ${count} Wörter (60–200).`);
  }
  t1.stimuli.forEach((stimulus, index) => {
    if (stimulus.kind !== "audio") return;
    const count = scriptWords(stimulus.audio);
    if (!between(count, 60, 180)) fail(`Hören Teil 1 Text ${index + 1} hat ${count} Wörter (60–180).`);
    if (stimulus.audio.plays !== 2) fail(`Hören Teil 1 Text ${index + 1} wird nicht zweimal gespielt.`);
    const body = stimulus.audio.lines.map((line) => line.text).join(" ");
    const mc = t1.items.find((item) => item.number === index * 2 + 2);
    mc?.options?.forEach((option) => {
      if (!optionMentioned(option.label, body)) fail(`Hören Teil 1 Text ${index + 1}: Option „${option.label}“ kommt im Text nicht vor.`);
    });
  });

  const monologue = audioOf(t2);
  if (!monologue) fail("Hören Teil 2 ohne Text.");
  else {
    const count = scriptWords(monologue);
    if (!between(count, 360, 540)) fail(`Hören Teil 2 hat ${count} Wörter (360–540).`);
    const body = monologue.lines.map((line) => line.text).join(" ");
    t2.items.forEach((item) => {
      item.options?.forEach((option) => {
        if (!optionMentioned(option.label, body)) fail(`Hören Teil 2: Option „${option.label}“ kommt im Text nicht vor.`);
      });
    });
  }

  const talk = audioOf(t3);
  if (!talk) fail("Hören Teil 3 ohne Gespräch.");
  else {
    const count = scriptWords(talk);
    if (!between(count, 420, 560)) fail(`Hören Teil 3 hat ${count} Wörter (420–560).`);
    const richtig = t3.items.filter((item) => item.correct === "richtig").length;
    if (richtig < 2 || richtig > 5) fail(`Hören Teil 3 hat ${richtig} mal Richtig (2–5).`);
  }

  const discussion = audioOf(t4);
  if (!discussion) fail("Hören Teil 4 ohne Diskussion.");
  else {
    const count = scriptWords(discussion);
    if (!between(count, 850, 1100)) fail(`Hören Teil 4 hat ${count} Wörter (850–1100).`);
    const spread = letterSpread(t4.items);
    if (spread.a < 1 || spread.b < 1 || spread.c < 1 || spread.a > 4) fail(`Hören Teil 4 Verteilung a/b/c ist ${spread.a}/${spread.b}/${spread.c}.`);
  }

  const t1Letters = letterSpread(t1.items.filter((item) => item.type === "mc3"));
  const t2Letters = letterSpread(t2.items);
  if (Math.max(t1Letters.a, t1Letters.b, t1Letters.c) >= 4) fail("Hören Teil 1: ein Lösungsbuchstabe kommt viermal vor.");
  if (Math.max(t2Letters.a, t2Letters.b, t2Letters.c) >= 4) fail("Hören Teil 2: ein Lösungsbuchstabe kommt viermal vor.");
  return errors;
}

function textBody(teil: Teil, index = 0) {
  const stimulus = teil.stimuli.filter((entry) => entry.kind === "text")[index];
  return stimulus && stimulus.kind === "text" ? stimulus.body : "";
}

function validateLesenShape(examId: string, teile: Teil[]): string[] {
  const errors: string[] = [];
  const fail = (message: string) => errors.push(`${examId}: ${message}`);
  const [t1, t2, t3, t4, t5] = teile;
  if (!t1 || !t2 || !t3 || !t4 || !t5) return [`${examId}: Lesen unvollständig.`];
  const blog = wordCount(textBody(t1));
  if (!between(blog, 280, 420)) fail(`Lesen Teil 1 hat ${blog} Wörter (280–420).`);
  const articles = t2.stimuli.filter((entry) => entry.kind === "text");
  articles.forEach((article, index) => {
    if (article.kind !== "text") return;
    const count = wordCount(article.body);
    if (!between(count, 220, 340)) fail(`Lesen Teil 2 Text ${index + 1} hat ${count} Wörter (220–340).`);
  });
  const ads = t3.stimuli.filter((entry) => entry.kind === "text");
  if (ads.length !== 10) fail(`Lesen Teil 3 hat ${ads.length} Anzeigen statt 10.`);
  ads.forEach((ad, index) => {
    if (ad.kind !== "text") return;
    const count = wordCount(ad.body);
    if (!between(count, 35, 80)) fail(`Lesen Teil 3 Anzeige ${index + 1} hat ${count} Wörter (35–80).`);
  });
  const none = t3.items.filter((item) => item.correct === "0").length;
  if (none !== 1) fail(`Lesen Teil 3 hat ${none} mal Lösung 0 (genau eine).`);
  const comments = t4.stimuli.filter((entry) => entry.kind === "text" && entry.genre === "comment");
  comments.forEach((comment, index) => {
    if (comment.kind !== "text") return;
    const count = wordCount(comment.body);
    if (!between(count, 50, 110)) fail(`Lesen Teil 4 Kommentar ${index + 1} hat ${count} Wörter (50–110).`);
  });
  const yes = t4.items.filter((item) => item.correct === "ja").length;
  if (yes < 3 || yes > 4) fail(`Lesen Teil 4 hat ${yes} mal Ja (3–4).`);
  const rules = wordCount(textBody(t5));
  if (!between(rules, 250, 400)) fail(`Lesen Teil 5 hat ${rules} Wörter (250–400).`);
  return errors;
}

function validateSchreibenShape(examId: string, teile: Teil[]): string[] {
  const errors: string[] = [];
  const fail = (message: string) => errors.push(`${examId}: ${message}`);
  const [a1, a2, a3] = teile;
  if (!a1?.writing || !a2?.writing || !a3?.writing) return [`${examId}: Schreiben unvollständig.`];
  if (a1.writing.bullets.length !== 3 || a1.writing.showBullets === false) fail("Schreiben Aufgabe 1 braucht drei sichtbare Leitpunkte.");
  if (a2.writing.showBullets !== false || a2.writing.bullets.length > 0) fail("Schreiben Aufgabe 2 hat keine Leitpunkte.");
  if (!a2.writing.post || wordCount(a2.writing.post.text) < 35) fail("Schreiben Aufgabe 2 braucht einen Gästebucheintrag.");
  if (a3.writing.showBullets === false || a3.writing.bullets.length < 2) fail("Schreiben Aufgabe 3 braucht eine Punktliste.");
  return errors;
}

function validateSprechenShape(examId: string, teile: Teil[]): string[] {
  const errors: string[] = [];
  const fail = (message: string) => errors.push(`${examId}: ${message}`);
  const presentation = teile[1]?.speaking;
  const reaction = teile[2]?.speaking;
  if (!presentation || !reaction) return [`${examId}: Sprechen unvollständig.`];
  if (presentation.assignment !== "assigned" || (presentation.topics?.length ?? 0) !== 2) fail("Sprechen Teil 2 teilt ein festes Thema zu.");
  for (const topic of presentation.topics ?? []) {
    if (!topic.title.includes("?")) fail(`Sprechen-Thema „${topic.title}“ ist keine Frage.`);
    const talk = presentation.partnerTalk?.[topic.id] ?? [];
    const count = wordCount(talk.join(" "));
    if (count < 160) fail(`Partnervortrag ${topic.id} hat ${count} Wörter.`);
  }
  if (reaction.assignment !== "assigned") fail("Sprechen Teil 3 reagiert auf den Vortrag der Partnerin.");
  return errors;
}
