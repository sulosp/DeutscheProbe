"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { PracticeTeil } from "@/components/full-exam/practice";
import { Button } from "@/components/ui/button";
import { findTeilListing, loadTeil } from "@/content/exams";
import type { ExamModule, MockExam, Teil } from "@/lib/exam-model";

export default function TeilPracticePage() {
  const params = useParams<{ skill: string; teilId: string }>();
  const [found, setFound] = useState<{ exam: MockExam; module: ExamModule; teil: Teil } | null>(null);
  const [state, setState] = useState<"loading" | "ready" | "missing" | "preparing">("loading");

  useEffect(() => {
    let live = true;
    setState("loading");
    void loadTeil(params.teilId).then((next) => {
      if (!live) return;
      if (!next || next.module.skill !== params.skill) {
        setFound(null);
        setState(findTeilListing(params.teilId) ? "preparing" : "missing");
        return;
      }
      setFound(next);
      setState("ready");
    });
    return () => {
      live = false;
    };
  }, [params.skill, params.teilId]);

  if (state === "loading") return <p className="text-muted">Teil wird geladen …</p>;
  if (state === "preparing") {
    return (
      <div>
        <p className="text-muted">Dieser Satz ist in Vorbereitung.</p>
        <Button href={`/ueben/${params.skill}`} className="mt-4">
          Zurück zur Übersicht
        </Button>
      </div>
    );
  }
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
  return <PracticeTeil exam={found.exam} module={found.module} teil={found.teil} />;
}
