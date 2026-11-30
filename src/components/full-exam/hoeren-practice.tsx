"use client";

import { useEffect, useRef, useState } from "react";
import { SolvedExample, TeilQuestions } from "@/components/full-exam/items";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { audioManifest } from "@/content/exams/manifest-data";
import type { Teil } from "@/lib/exam-model";
import { formatClock } from "@/lib/format";
import { hoerenPresentation, playCountLabel } from "@/lib/sets-adapter";

export function HoerenPractice({
  teil,
  answers,
  onAnswer,
  reveal,
}: {
  teil: Teil;
  answers: Record<string, string>;
  onAnswer?: (itemId: string, optionId: string) => void;
  reveal?: boolean;
}) {
  const clips = teil.stimuli.filter((stimulus) => stimulus.kind === "audio");
  const firstAudio = clips[0]?.kind === "audio" ? clips[0].audio : null;
  const [clipIndex, setClipIndex] = useState(0);
  const [left, setLeft] = useState(() => Math.round(hoerenPresentation(teil, firstAudio).readingSeconds));
  const [phase, setPhase] = useState<"read" | "buffer" | "play" | "error" | "done">("read");
  const [paused, setPaused] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const playNumber = useRef(1);
  const current = clips[clipIndex];
  const clipAudio = current && current.kind === "audio" ? current.audio : null;
  const presentation = hoerenPresentation(teil, clipAudio);
  const src = clipAudio ? audioManifest.clips[clipAudio.id]?.src : undefined;

  useEffect(() => {
    if (phase !== "read") return;
    if (left <= 0) return;
    const id = window.setTimeout(() => setLeft((value) => value - 1), 1000);
    return () => window.clearTimeout(id);
  }, [phase, left]);

  useEffect(() => {
    if (left > 0) return;
    const audio = audioRef.current;
    if (!audio || !src) {
      setPhase("error");
      return;
    }
    setPhase("buffer");
    playNumber.current = 1;
    audio.src = src;
    const onPlaying = () => setPhase("play");
    const onError = () => setPhase("error");
    const onEnded = () => {
      if (playNumber.current < presentation.playCount) {
        playNumber.current += 1;
        audio.currentTime = 0;
        void audio.play().catch(() => setPhase("error"));
        return;
      }
      if (clipIndex + 1 < clips.length) {
        setClipIndex((index) => index + 1);
        setLeft(Math.round(presentation.readingSeconds));
        setPhase("read");
        return;
      }
      setPhase("done");
    };
    audio.addEventListener("playing", onPlaying);
    audio.addEventListener("error", onError);
    audio.addEventListener("ended", onEnded);
    void audio.play().catch(() => setPhase("error"));
    return () => {
      audio.pause();
      audio.removeEventListener("playing", onPlaying);
      audio.removeEventListener("error", onError);
      audio.removeEventListener("ended", onEnded);
    };
  }, [left, src, clipIndex, clips.length, presentation.playCount, presentation.readingSeconds, attempt]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <Badge>{playCountLabel(presentation.playCount)}</Badge>
        <Badge tone="warn">Training</Badge>
        {clips.length > 1 ? (
          <span className="text-small text-muted">
            Text {clipIndex + 1} von {clips.length}
          </span>
        ) : null}
      </div>
      <div className="rounded-2xl border border-border bg-raised p-4">
        {phase === "read" ? (
          <div>
            <p className="text-small font-semibold">Lesen Sie die Aufgaben</p>
            <p className="mt-1 font-mono text-h2 tabular-nums">{formatClock(left)}</p>
          </div>
        ) : null}
        {phase === "buffer" ? <p className="text-small text-muted">Audio wird geladen…</p> : null}
        {phase === "play" ? <p className="text-small font-semibold">{paused ? "Pause" : "Wiedergabe"}</p> : null}
        {phase === "done" ? <p className="text-small text-muted">Der Text ist zu Ende.</p> : null}
        {phase === "error" ? (
          <div className="space-y-3">
            <p className="text-small text-danger">Audio konnte nicht geladen werden.</p>
            <Button
              variant="secondary"
              onClick={() => {
                setLeft(0);
                setPhase("read");
                setAttempt((value) => value + 1);
              }}
            >
              Erneut versuchen
            </Button>
          </div>
        ) : null}
        {phase === "play" || phase === "done" ? (
          <div className="mt-3 flex gap-2">
            {phase === "play" ? (
              <Button
                variant="secondary"
                size="sm"
                onClick={() => {
                  const audio = audioRef.current;
                  if (!audio) return;
                  if (audio.paused) {
                    void audio.play();
                    setPaused(false);
                  } else {
                    audio.pause();
                    setPaused(true);
                  }
                }}
              >
                {paused ? "Weiter" : "Pause"}
              </Button>
            ) : null}
            <Button
              variant="secondary"
              size="sm"
              onClick={() => {
                const audio = audioRef.current;
                if (!audio || !src) return;
                audio.src = src;
                audio.currentTime = 0;
                setPaused(false);
                setPhase("buffer");
                void audio.play().then(() => setPhase("play")).catch(() => setPhase("error"));
              }}
            >
              Nochmal
            </Button>
          </div>
        ) : null}
        <audio ref={audioRef} preload="none" className="hidden" />
      </div>
      {presentation.hasExample ? <SolvedExample teil={teil} /> : null}
      <TeilQuestions teil={teil} answers={answers} onAnswer={onAnswer} reveal={reveal} locked={reveal} />
    </div>
  );
}
