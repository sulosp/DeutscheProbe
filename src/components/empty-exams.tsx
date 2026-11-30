import { Card } from "@/components/ui/card";
import { EMPTY_EXAMS_MESSAGE } from "@/lib/exam-catalog";

export function EmptyExams({ title }: { title?: string }) {
  return (
    <Card className="p-5">
      {title ? <h1 className="text-h2 font-extrabold">{title}</h1> : null}
      <p className={title ? "mt-2 text-muted" : "text-muted"}>{EMPTY_EXAMS_MESSAGE}</p>
    </Card>
  );
}
