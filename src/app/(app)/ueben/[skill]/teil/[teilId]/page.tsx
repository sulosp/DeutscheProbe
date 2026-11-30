"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { ExamSkeleton } from "@/components/full-exam/exam-skeleton";
import { PracticeTeil } from "@/components/full-exam/practice";
import { Button } from "@/components/ui/button";
import { findTeil } from "@/content/exams";
import type { ExamModule, MockExam, Teil } from "@/lib/exam-model";
import { resolveTeil } from "@/lib/sets-adapter";

type Found = { exam: MockExam; module: ExamModule; teil: Teil };

export default function TeilPracticePage() {
  const params = useParams<{ skill: string; teilId: string }>();
  const [found, setFound] = useState<Found | null>(null);
  const [pending, setPending] = useState(true);

  useEffect(() => {
    const known = findTeil(params.teilId);
    if (known && known.module.skill === params.skill) {
      setFound(known);
      setPending(false);
      return;
    }
    let cancel = false;
    setPending(true);
    setFound(null);
    resolveTeil(params.teilId).then((next) => {
      if (cancel) return;
      setFound(next && next.module.skill === params.skill ? next : null);
      setPending(false);
    });
    return () => {
      cancel = true;
    };
  }, [params.skill, params.teilId]);

  if (pending) return <ExamSkeleton label="Teil wird geladen …" />;
  if (!found) {
    return (
      <div>
        <p className="text-muted">Diesen Teil gibt es nicht.</p>
        <Button href="/uebersicht" className="mt-4">
          Zur Übersicht
        </Button>
      </div>
    );
  }
  return <PracticeTeil examId={found.exam.id} module={found.module} teil={found.teil} />;
}
