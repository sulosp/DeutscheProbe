"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useFullExamSession } from "@/lib/full-exam-session";
import { percentOf } from "@/lib/format";
import { listMocks, type MockListItem } from "@/lib/sets-adapter";
import { useAppState } from "@/lib/storage";

function statusFor(item: MockListItem, attempts: { createdAt: string; result: { taskId: string; feedback: { score: number; maxScore: number } } }[], activeId: string | null) {
  if (!item.available) return { kind: "soon" as const, label: "Inhalt folgt" };
  if (activeId === item.id) return { kind: "active" as const, label: "In Bearbeitung" };
  const latest = attempts
    .filter((attempt) => attempt.result.taskId === item.id)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))[0];
  if (latest) {
    const pct = percentOf(latest.result.feedback.score, latest.result.feedback.maxScore);
    return { kind: "done" as const, label: `Zuletzt ${pct} %` };
  }
  return { kind: "open" as const, label: "Nicht begonnen" };
}

export function SetPicker() {
  const { attempts } = useAppState();
  const { session } = useFullExamSession();
  const activeId = session?.status === "active" ? session.mockId : null;
  const sets = listMocks();
  const fixtures = sets.filter((item) => item.fixture);
  const pending = sets.filter((item) => !item.available).length;
  const fixtureNames = fixtures.map((item) => `Satz ${item.n}`).join(" und ");

  return (
    <div className="space-y-6">
      <div>
        <p className="text-small font-semibold text-brand-text">Goethe-Zertifikat B1</p>
        <h1 className="mt-2 text-h1 font-semibold tracking-tight">Satz wählen</h1>
        <p className="mt-2 max-w-2xl text-muted">
          {sets.length} Modellsätze.
          {fixtures.length ? ` ${fixtureNames} ${fixtures.length === 1 ? "ist eine Fixture" : "sind Fixtures"}.` : ""}
          {pending ? ` ${pending} ohne Inhalt bleiben geschlossen.` : ""}
        </p>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {sets.map((item) => {
          const status = statusFor(item, attempts, activeId);
          const ready = item.available;
          return (
            <Card key={item.id} className="flex flex-col gap-3 p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-micro font-semibold text-muted">Satz {item.n}</p>
                  <h2 className="mt-1 text-h3 font-semibold">Modellsatz {item.n}</h2>
                </div>
                <Badge tone={status.kind === "done" ? "success" : status.kind === "active" ? "warn" : "neutral"}>{status.label}</Badge>
              </div>
              <p className="text-small text-muted">{ready ? (item.fixture ? "Fixture · Beispieldaten" : item.topics ?? "Beispieldaten") : "Wird ergänzt"}</p>
              <div className="mt-auto flex flex-wrap gap-2">
                {ready ? (
                  <Button href={`/probe?satz=${item.n}`} size="sm">
                    {status.kind === "done" ? "Nochmal" : "Öffnen"}
                  </Button>
                ) : (
                  <Button size="sm" disabled>
                    Inhalt folgt
                  </Button>
                )}
                {status.kind === "active" ? (
                  <Button href="/probe/pruefung" variant="secondary" size="sm">
                    Fortsetzen
                  </Button>
                ) : null}
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
