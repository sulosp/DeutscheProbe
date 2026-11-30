import { findTrack, getTrack, tracks } from "@/content/tracks";
import type { ExamId, Level, Skill, Task } from "@/lib/types";

let cached: Task[] | null = null;
let ready = process.env.NEXT_PUBLIC_SHOW_BUILTIN_SETS !== "true";

export function builtinTasksReady() {
  return ready;
}

export function installBuiltinTasks(tasks: Task[]) {
  cached = tasks;
  ready = true;
}

function list() {
  if (process.env.NEXT_PUBLIC_SHOW_BUILTIN_SETS !== "true") return [];
  return cached ?? [];
}

export function getTask(id: string): Task | null {
  return list().find((task) => task.id === id) ?? null;
}

export function tasksFor(exam: ExamId, level: Level, skill?: Skill): Task[] {
  return list().filter((task) => task.exam === exam && task.level === level && (!skill || task.skill === skill));
}

export { findTrack, getTrack, tracks };
