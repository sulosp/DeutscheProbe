import type { ExamModule, MockExam, Teil } from "@/lib/exam-model";
import type { Skill } from "@/lib/types";

export const EMPTY_EXAMS_MESSAGE =
  "Noch keine Prüfungen importiert. Führe das Import-Skript aus (siehe README: Privater Zugang & Inhalte).";

export function examsToShow(remote: MockExam[], trackId: string, builtin: MockExam[] = []): MockExam[] {
  const own = remote.filter((exam) => exam.trackId === trackId);
  const extra = builtin.filter((exam) => exam.trackId === trackId && !own.some((item) => item.id === exam.id));
  return [...own, ...extra];
}

export function partsForSkill(exams: MockExam[], skill: Skill): Array<{ exam: MockExam; module: ExamModule; teil: Teil }> {
  const found: Array<{ exam: MockExam; module: ExamModule; teil: Teil }> = [];
  for (const exam of exams) {
    for (const examModule of exam.modules) {
      if (examModule.skill !== skill) continue;
      for (const teil of examModule.teile) found.push({ exam, module: examModule, teil });
    }
  }
  return found;
}

export function findInExams(exams: MockExam[], teilId: string) {
  for (const exam of exams) {
    for (const examModule of exam.modules) {
      const teil = examModule.teile.find((entry) => entry.id === teilId);
      if (teil) return { exam, module: examModule, teil };
    }
  }
  return null;
}
