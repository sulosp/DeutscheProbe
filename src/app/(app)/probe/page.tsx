"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ExamStart } from "@/components/exam/exam-flow";
import { SetPicker } from "@/components/full-exam/set-picker";
import { FullExamStart } from "@/components/full-exam/runner";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { findTrack } from "@/content";
import { getMock, getMockForTrack, listMocks } from "@/content/exams";
import type { MockExam } from "@/lib/exam-model";
import { useAppState } from "@/lib/storage";

export default function ProbePage() {
  return (
    <Suspense fallback={<p className="text-muted">Modellsatz wird geladen …</p>}>
      <ProbeChooser />
    </Suspense>
  );
}

function ProbeChooser() {
  const params = useSearchParams();
  const { profile, attempts } = useAppState();
  const [exam, setExam] = useState<MockExam | null>(null);
  const [missing, setMissing] = useState(false);
  const track = profile ? findTrack(profile.exam, profile.level) : null;
  const summaries = track?.id === "goethe-b1" ? listMocks() : [];
  const requested = Number(params.get("satz"));
  const summary = Number.isInteger(requested) ? summaries.find((entry) => entry.n === requested) : undefined;
  const summaryKey = summary ? `${summary.n}:${summary.available ? 1 : 0}` : "";

  useEffect(() => {
    if (!summaryKey) {
      setExam(null);
      setMissing(false);
      return;
    }
    const [raw, ready] = summaryKey.split(":");
    if (ready !== "1") {
      setExam(null);
      setMissing(false);
      return;
    }
    let live = true;
    setMissing(false);
    void getMock(Number(raw)).then((next) => {
      if (!live) return;
      setExam(next);
      setMissing(!next);
    });
    return () => {
      live = false;
    };
  }, [summaryKey]);

  if (!profile || !track) return null;
  if (track.id === "goethe-b1" && summary && !summary.available) {
    return (
      <Card className="space-y-3 p-5">
        <h1 className="text-h2 font-semibold">Modellsatz {summary.n}</h1>
        <p className="text-muted">Dieser Satz ist in Vorbereitung. Die Texte folgen später.</p>
        <Button href="/probe" variant="secondary">
          Anderen Satz wählen
        </Button>
      </Card>
    );
  }
  if (summaries.length > 1 && !summary) {
    return <SetPicker summaries={summaries} attempts={attempts.filter((attempt) => attempt.trackId === track.id)} />;
  }
  if (summary && !exam) {
    return <p className="text-muted">{missing ? "Diesen Modellsatz gibt es nicht." : `Modellsatz ${summary.n} wird geladen …`}</p>;
  }
  if (exam) return <FullExamStart exam={exam} backHref={summaries.length > 1 ? "/probe" : undefined} />;
  const single = getMockForTrack(track.id);
  if (single) return <FullExamStart exam={single} />;
  return <ExamStart track={track} />;
}
