"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { MockListItem } from "@/content/exams";
import { useFullExamSession } from "@/lib/full-exam-session";
import type { Attempt } from "@/lib/types";

export function SetPicker({ summaries, attempts }: { summaries: MockListItem[]; attempts: Attempt[] }) {
  const router = useRouter();
  const { session } = useFullExamSession();
  const [pendingId, setPendingId] = useState<string | null>(null);
  const done = new Map<string, Attempt>();
  for (const attempt of attempts) {
    if (attempt.mode !== "exam" || !attempt.result.mockId) continue;
    if (!done.has(attempt.result.mockId)) done.set(attempt.result.mockId, attempt);
  }
  const recommended = summaries.find((summary) => summary.available && !done.has(summary.id)) ?? summaries.find((summary) => summary.available);

  function open(summary: MockListItem) {
    if (!summary.available) return;
    if (session?.status === "active" && session.mockId !== summary.id) {
      setPendingId(summary.id);
      return;
    }
    router.push(`/probe?satz=${summary.n}`);
  }

  return (
    <div className="space-y-5">
      <div>
        <p className="text-small font-semibold text-brand-text">Probeprüfung · Goethe-Zertifikat B1</p>
        <h1 className="mt-2 text-h1 font-semibold tracking-tight">Modellsatz wählen</h1>
        <p className="mt-2 max-w-2xl text-muted">Fünfzehn Sätze. Sätze ohne Texte stehen auf „in Vorbereitung“ und starten noch nicht.</p>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {summaries.map((summary) => {
          const attempt = done.get(summary.id);
          const running = session?.status === "active" && session.mockId === summary.id;
          const passed = attempt?.result.feedback.summary === "Alle Module bestanden";
          return (
            <Card key={summary.id} className={summary.id === recommended?.id ? "border-brand p-4" : "p-4"}>
              <p className="text-micro font-semibold text-brand-text">
                Modellsatz {summary.n}
                {summary.id === recommended?.id ? " · Empfehlung" : ""}
              </p>
              <h2 className="mt-1 text-h3 font-semibold">Satz {summary.n}</h2>
              {summary.available && summary.topics ? <p className="mt-2 text-small text-muted">{summary.topics}</p> : null}
              <p className="mt-3 text-small font-semibold">
                {!summary.available ? "in Vorbereitung" : running ? "läuft" : attempt ? `Ergebnis ${attempt.result.feedback.percent} % · ${passed ? "bestanden" : "nicht bestanden"}` : "neu"}
              </p>
              <Button className="mt-3" variant={summary.available ? "primary" : "secondary"} disabled={!summary.available} onClick={() => open(summary)}>
                {summary.available ? (running ? "Fortsetzen" : "Starten") : "in Vorbereitung"}
              </Button>
            </Card>
          );
        })}
      </div>
      {pendingId ? (
        <Card className="space-y-3 border-brand p-4">
          <p className="font-semibold">Es läuft schon ein anderer Modellsatz.</p>
          <p className="text-small text-muted">In diesem Tab gibt es nur eine Prüfung. Wenn Sie wechseln, bleibt der laufende Satz hier nicht gespeichert.</p>
          <div className="flex flex-wrap gap-2">
            <Button
              onClick={() => {
                const summary = summaries.find((entry) => entry.id === pendingId);
                if (summary) router.push(`/probe?satz=${summary.n}`);
              }}
            >
              Trotzdem starten
            </Button>
            <Button variant="secondary" onClick={() => setPendingId(null)}>
              Zurück
            </Button>
          </div>
        </Card>
      ) : null}
    </div>
  );
}
