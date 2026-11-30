"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ExamStart } from "@/components/exam/exam-flow";
import { ExamSkeleton } from "@/components/full-exam/exam-skeleton";
import { FullExamStart } from "@/components/full-exam/runner";
import { SetPicker } from "@/components/full-exam/set-picker";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { findTrack } from "@/content";
import { getMockForTrack } from "@/content/exams";
import type { MockExam } from "@/lib/exam-model";
import { getMock, listMocks } from "@/lib/sets-adapter";
import { useAppState } from "@/lib/storage";

function GoetheProbe() {
  const params = useSearchParams();
  const raw = params.get("satz");
  const satz = raw ? Number(raw) : null;
  const [exam, setExam] = useState<MockExam | null>(null);
  const [error, setError] = useState("");
  const selected = satz && Number.isInteger(satz) && listMocks().some((item) => item.n === satz) ? satz : null;

  useEffect(() => {
    if (!selected) return;
    let cancel = false;
    setExam(null);
    setError("");
    const listed = listMocks().find((item) => item.n === selected);
    if (listed && !listed.available) {
      setError("in Vorbereitung");
      return;
    }
    getMock(selected)
      .then((next) => {
        if (cancel) return;
        if (!next) setError("in Vorbereitung");
        else setExam(next);
      })
      .catch(() => {
        if (!cancel) setError("in Vorbereitung");
      });
    return () => {
      cancel = true;
    };
  }, [selected]);

  const listed = selected ? listMocks().find((item) => item.n === selected) : undefined;
  if (!selected) return <SetPicker />;
  if ((listed && !listed.available) || error) {
    return (
      <Card className="space-y-3 p-5 text-muted">
        <h1 className="text-h2 font-semibold">Satz {selected}</h1>
        <p>{error || "in Vorbereitung"}</p>
        <Button href="/probe">Anderen Satz wählen</Button>
      </Card>
    );
  }
  if (!exam) return <ExamSkeleton label={`Satz ${selected} wird geladen …`} />;
  return <FullExamStart exam={exam} backHref="/probe" />;
}

export default function ProbePage() {
  const { profile } = useAppState();
  if (!profile) return null;
  const track = findTrack(profile.exam, profile.level);
  if (track.id === "goethe-b1" && listMocks().length > 1) {
    return (
      <Suspense fallback={<ExamSkeleton />}>
        <GoetheProbe />
      </Suspense>
    );
  }
  const mock = getMockForTrack(track.id);
  if (mock) return <FullExamStart exam={mock} />;
  return <ExamStart track={track} />;
}
