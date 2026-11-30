"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ExamShell } from "@/components/exam-shell/shell";
import { ExamQuestions } from "@/components/exam-shell/questions";
import { ProgressRing } from "@/components/exam-shell/hoeren-stage";
import { hoerenTiming, overviewCards, playPhrase, workMinutes } from "@/components/exam-shell/fields";
import { Button } from "@/components/ui/button";
import { audioManifest } from "@/content/exams/manifest-data";
import { buildHoerenTimeline } from "@/lib/hoeren-timeline";
import type { HoerenPlayback } from "@/lib/full-exam-session";
import type { ExamModule } from "@/lib/exam-model";
import { useCountdown } from "@/lib/use-countdown";

export function HoerenPlayer({
  module,
  playback,
  mode,
  answers,
  onAnswer,
  onPlayback,
  onDone,
  onRequestFinish,
}: {
  module: ExamModule;
  playback: HoerenPlayback;
  mode: "exam" | "training";
  answers: Record<string, string>;
  onAnswer: (itemId: string, optionId: string) => void;
  onPlayback: (next: HoerenPlayback) => void;
  onDone: () => void;
  onRequestFinish?: () => void;
}) {
  const timeline = useMemo(() => buildHoerenTimeline(module, audioManifest), [module]);
  const step = timeline[playback.stepIndex];
  const audioRef = useRef<HTMLAudioElement>(null);
  const advancing = useRef(false);
  const [blocked, setBlocked] = useState(false);
  const [missing, setMissing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [viewTeil, setViewTeil] = useState<number | null>(null);
  const pauseLeft = useCountdown(step?.kind === "pause" ? playback.pauseEndsAt : null);
  const strict = mode === "exam";

  function go(index: number) {
    if (index >= timeline.length) {
      onDone();
      return;
    }
    const next = timeline[index];
    onPlayback({
      stepIndex: index,
      pauseEndsAt: next?.kind === "pause" ? Date.now() + (next.seconds ?? 0) * 1000 : null,
    });
  }

  useEffect(() => {
    advancing.current = false;
    setBlocked(false);
    setMissing(false);
    setProgress(0);
    setViewTeil(null);
  }, [playback.stepIndex]);

  useEffect(() => {
    if (!step || step.kind !== "pause" || !playback.pauseEndsAt) return;
    const wait = Math.max(0, playback.pauseEndsAt - Date.now());
    const id = window.setTimeout(() => {
      if (advancing.current) return;
      advancing.current = true;
      go(playback.stepIndex + 1);
    }, wait);
    return () => window.clearTimeout(id);
    // The timeout is keyed to this pause only.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playback.stepIndex, playback.pauseEndsAt]);

  useEffect(() => {
    if (!step || step.kind !== "audio") return;
    const audio = audioRef.current;
    if (!audio) return;
    if (!step.src) {
      setMissing(true);
      return;
    }
    audio.src = step.src;
    const onEnded = () => {
      if (advancing.current) return;
      advancing.current = true;
      go(playback.stepIndex + 1);
    };
    const onTime = () => {
      if (audio.duration && Number.isFinite(audio.duration)) setProgress(audio.currentTime / audio.duration);
    };
    const onError = () => setMissing(true);
    audio.addEventListener("ended", onEnded);
    audio.addEventListener("timeupdate", onTime);
    audio.addEventListener("error", onError);
    void audio.play().then(() => setBlocked(false)).catch(() => setBlocked(true));
    return () => {
      audio.pause();
      audio.removeEventListener("ended", onEnded);
      audio.removeEventListener("timeupdate", onTime);
      audio.removeEventListener("error", onError);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playback.stepIndex, step?.kind, step?.src]);

  useEffect(() => {
    const upcoming = timeline[playback.stepIndex + 1];
    if (upcoming?.kind !== "audio" || !upcoming.src) return;
    const preload = new Audio();
    preload.preload = "auto";
    preload.src = upcoming.src;
  }, [playback.stepIndex, timeline]);

  if (!step) return <p className="text-muted">Hören ist vorbereitet …</p>;

  const teil = module.teile[viewTeil ?? step.teilIndex] ?? module.teile[0];
  const clip = teil?.stimuli.find((stimulus) => stimulus.kind === "audio");
  const timing = teil ? hoerenTiming(teil, clip && clip.kind === "audio" ? clip.audio : null) : null;
  const ring = step.kind === "pause" && step.seconds ? 1 - (pauseLeft ?? step.seconds) / step.seconds : progress;
  const viewIndex = viewTeil ?? step.teilIndex;

  return (
    <ExamShell
      title={`Hören ${teil?.number ?? 1}`}
      instruction={
        teil && timing
          ? `${teil.instruction} Der Text läuft ${playPhrase(timing.playCount)}. Zuerst haben Sie ${Math.round(timing.readingSeconds)} Sekunden Zeit, die Aufgaben zu lesen.`
          : ""
      }
      workMinutes={teil ? workMinutes(teil, module) : module.minutes}
      page={teil?.number ?? 1}
      total={module.teile.length}
      onPrev={viewIndex > 0 ? () => setViewTeil(viewIndex - 1) : undefined}
      onNext={viewIndex < module.teile.length - 1 ? () => setViewTeil(viewIndex + 1) : onRequestFinish}
      cards={overviewCards(module, answers, teil?.id ?? "")}
      onJump={(cardId) => {
        const index = module.teile.findIndex((entry) => entry.id === cardId);
        if (index >= 0) setViewTeil(index);
      }}
      stimulus={
        <div>
          <ProgressRing
            progress={ring}
            label={step.kind === "pause" ? `Noch ${pauseLeft ?? 0} Sekunden zum Lesen` : `Wiedergabe ${Math.round(progress * 100)} Prozent`}
            live={step.kind === "pause" && pauseLeft !== null ? `Noch ${pauseLeft} Sekunden` : undefined}
          />
          <p className="mt-3 text-center text-small font-bold text-brand-text">{step.kind === "pause" ? "Aufgaben lesen" : "Wiedergabe"}</p>
          <audio ref={audioRef} preload="auto" className="hidden" />
          {blocked ? (
            <Button className="mt-4" onClick={() => audioRef.current?.play().then(() => setBlocked(false)).catch(() => setBlocked(true))}>
              Start Hören
            </Button>
          ) : null}
          {missing ? (
            <Button className="mt-4" variant="secondary" onClick={() => go(playback.stepIndex + 1)}>
              Weiter
            </Button>
          ) : null}
          {!strict && step.kind === "audio" && !missing ? (
            <div className="mt-4 flex justify-center">
              <Button
                variant="secondary"
                size="sm"
                onClick={() => {
                  const audio = audioRef.current;
                  if (!audio) return;
                  if (audio.paused) void audio.play();
                  else audio.pause();
                }}
              >
                Pause
              </Button>
            </div>
          ) : null}
        </div>
      }
      questions={teil ? <ExamQuestions teil={teil} answers={answers} onAnswer={onAnswer} /> : null}
    />
  );
}
