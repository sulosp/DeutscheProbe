import type { OralCue, OralEngine, Teil } from "@/lib/exam-model";

export const EXAMINER_NAME = "Frau Berger";
export const EXAMINER_ROLE = "Prüferin";
export const PARTNER_ROLE = "Prüfungspartnerin";

export function scriptedOral(cues: OralCue[]): OralEngine {
  return {
    lineAt(index) {
      return cues[index] ?? null;
    },
  };
}

export type OralContext = {
  topicId?: string;
  partnerTalk?: string[];
  partnerTopicTitle?: string;
};

export function assignedTopicId(seed: string, topics: { id: string }[]) {
  let hash = 0;
  for (const char of seed) hash = (hash * 33 + char.charCodeAt(0)) >>> 0;
  return topics[hash % topics.length]?.id ?? topics[0]?.id ?? "";
}

export function oralScript(teil: Teil, context: OralContext = {}): OralCue[] {
  const task = teil.speaking;
  if (!task) return [];
  if ((task.assignment === "assigned" || task.assignment === "A" || task.assignment === "B") && teil.number >= 2) return assignedScript(teil, context);
  if (task.cues?.length) return task.cues;

  const partnerName = task.partnerLines?.[0]?.name ?? "Nora";
  const solo = Boolean(task.topics) && !task.partnerLines?.length;
  const cues: OralCue[] = [];
  if (teil.number === 1) {
    cues.push({
      role: "examiner",
      name: EXAMINER_NAME,
      text: "Guten Tag. Ich bin Frau Berger und leite die mündliche Prüfung. Wir beginnen.",
    });
  }
  cues.push({
    role: "examiner",
    name: EXAMINER_NAME,
    text: `Teil ${teil.number}. ${teil.instruction} Bitte beginnen Sie.`,
    reply: solo,
  });
  if (!solo) {
    const opener = task.partnerLines?.[0]?.text ?? task.prompts[0] ?? task.situation;
    cues.push({ role: "partner", name: partnerName, text: opener, reply: true });
    const rest = task.partnerLines?.[0] ? task.prompts : task.prompts.slice(1);
    rest.forEach((prompt) => {
      const point = prompt.replace(/\?$/, "");
      cues.push({
        role: "partner",
        name: partnerName,
        text: `Einverstanden. Und ${point}? Was schlagen Sie vor?`,
        reply: true,
      });
    });
  } else {
    cues.push({
      role: "examiner",
      name: EXAMINER_NAME,
      text: "Danke. Was ist für Sie der wichtigste Punkt?",
      reply: true,
    });
  }
  cues.push({
    role: "examiner",
    name: EXAMINER_NAME,
    text: `Vielen Dank. Das war Teil ${teil.number}.`,
  });
  return cues;
}

function assignedScript(teil: Teil, context: OralContext): OralCue[] {
  const task = teil.speaking;
  if (!task?.topics?.length) return [];
  const fixed = task.assignment === "A" ? task.topics[0] : task.assignment === "B" ? task.topics[1] : undefined;
  const topic = task.topics.find((entry) => entry.id === context.topicId) ?? fixed ?? task.topics[0];
  const partner = task.partnerLines?.[0]?.name ?? "Nora";
  if (teil.number === 2) {
    return [
      {
        role: "examiner",
        name: EXAMINER_NAME,
        text: `Teil 2. Ihr Thema ist: ${topic.title} Sprechen Sie etwa drei Minuten. Die Folien geben die Reihenfolge vor. Bitte beginnen Sie.`,
        reply: true,
      },
      { role: "examiner", name: EXAMINER_NAME, text: "Danke. Was ist für Sie der wichtigste Punkt?", reply: true },
      { role: "examiner", name: EXAMINER_NAME, text: "Vielen Dank. Das war Teil 2." },
    ];
  }
  const cues: OralCue[] = [
    {
      role: "examiner",
      name: EXAMINER_NAME,
      text: `Teil 3. Sie hören zuerst den Vortrag Ihrer Partnerin${context.partnerTopicTitle ? ` zum Thema ${context.partnerTopicTitle}` : ""}. Danach geben Sie eine Rückmeldung und stellen Sie eine Frage.`,
    },
  ];
  const talk = context.partnerTalk ?? [];
  if (talk.length === 0) {
    cues.push({ role: "partner", name: partner, text: "Ich habe meinen Vortrag beendet." });
  } else {
    talk.forEach((paragraph) => cues.push({ role: "partner", name: partner, text: paragraph }));
  }
  cues.push({
    role: "examiner",
    name: EXAMINER_NAME,
    text: "Bitte geben Sie eine kurze Rückmeldung und stellen Sie eine Frage.",
    reply: true,
  });
  const followup = task.followupByTopic?.[topic.id] ?? "Was war für Sie der wichtigste Punkt in Ihrem Vortrag?";
  cues.push({ role: "partner", name: partner, text: followup, reply: true });
  cues.push({ role: "examiner", name: EXAMINER_NAME, text: "Vielen Dank. Das war Teil 3." });
  return cues;
}

export function hasPartner(teil: Teil, context?: OralContext) {
  return oralScript(teil, context).some((cue) => cue.role === "partner");
}

export function partnerName(teil: Teil, context?: OralContext) {
  return oralScript(teil, context).find((cue) => cue.role === "partner")?.name ?? "Nora";
}
