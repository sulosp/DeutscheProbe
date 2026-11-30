import type { AudioScript, ExamModule, Teil, WritingTask } from "@/lib/exam-model";
import type { OverviewCard } from "@/components/exam-shell/overview";

type TeilExtras = Teil & {
  playCount?: 1 | 2;
  readingSeconds?: number;
  hasExample?: boolean;
  speakers?: { id: string; name: string; role?: "moderator" | "guest" }[];
};

type WritingExtras = WritingTask & {
  showBullets?: boolean;
  post?: { author: string; date: string; time: string; text: string };
};

export function workMinutes(teil: Teil, module: Pick<ExamModule, "minutes">) {
  return teil.workMinutes ?? teil.suggestedMinutes ?? module.minutes;
}

export function hoerenTiming(teil: Teil, audio?: Pick<AudioScript, "plays" | "readSeconds"> | null) {
  const extra = teil as TeilExtras;
  return {
    playCount: (extra.playCount ?? audio?.plays ?? 1) as 1 | 2,
    readingSeconds: extra.readingSeconds ?? audio?.readSeconds ?? 0,
    hasExample: extra.hasExample ?? Boolean(teil.example),
    speakers: extra.speakers,
  };
}

export function writingExtras(task: WritingTask): WritingExtras {
  return task;
}

export function overviewCards(module: ExamModule, answers: Record<string, string>, currentId: string, texts: Record<string, string> = {}): OverviewCard[] {
  return module.teile.map((teil) => ({
    id: teil.id,
    title: `${module.title} ${teil.number}`.toUpperCase(),
    current: teil.id === currentId,
    tasks: teil.writing
      ? [{ id: teil.id, label: "Aufgabe 1", done: (texts[teil.id] ?? "").trim().length > 0 }]
      : teil.items.map((item) => ({ id: item.id, label: `Aufgabe ${item.number}`, done: Boolean(answers[item.id]) })),
  }));
}

export function playPhrase(count: number) {
  if (count === 1) return "einmal";
  if (count === 2) return "zweimal";
  return `${count} Mal`;
}
