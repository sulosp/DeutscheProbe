"use client";

import { useState } from "react";
import { EmptyExams } from "@/components/empty-exams";
import { FullExamStart } from "@/components/full-exam/runner";
import { usePrivateCatalog } from "@/components/private-exams";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { findTrack } from "@/content";
import { useAppState } from "@/lib/storage";

export default function ProbePage() {
  const { profile } = useAppState();
  const catalog = usePrivateCatalog();
  const [picked, setPicked] = useState<string | null>(null);
  if (!profile) return null;
  const track = findTrack(profile.exam, profile.level);
  if (!catalog.ready) return <p className="text-muted">Prüfungen werden geladen …</p>;
  const exams = catalog.examsFor(track.id);
  if (exams.length === 0) {
    return (
      <div className="space-y-4">
        <h1 className="text-h1 font-extrabold">Probeprüfung</h1>
        <EmptyExams />
      </div>
    );
  }
  const exam = exams.find((item) => item.id === picked) ?? (exams.length === 1 ? exams[0] : null);
  if (!exam) {
    return (
      <div className="space-y-4">
        <h1 className="text-h1 font-extrabold">Probeprüfung</h1>
        <p className="text-muted">Wähle einen importierten Satz.</p>
        {exams.map((item) => (
          <Card key={item.id} className="flex flex-wrap items-center gap-3 p-4">
            <div className="min-w-0 flex-1">
              <h2 className="font-semibold">{item.title}</h2>
              <p className="text-small text-muted">{item.modules.length} Module</p>
            </div>
            <Button onClick={() => setPicked(item.id)}>Öffnen</Button>
          </Card>
        ))}
      </div>
    );
  }
  return <FullExamStart exam={exam} />;
}
