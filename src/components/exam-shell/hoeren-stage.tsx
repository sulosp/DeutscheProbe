"use client";

import { useEffect, useRef, useState } from "react";
import { audioManifest } from "@/content/exams/manifest-data";
import type { Teil } from "@/lib/exam-model";
import { formatClock } from "@/lib/format";
import { hoerenTiming, playPhrase } from "@/components/exam-shell/fields";

export function HoerenStage({ teil, strict = false }: { teil: Teil; strict?: boolean }) {
  const clips = teil.stimuli.filter((stimulus) => stimulus.kind === "audio");
  const [index, setIndex] = useState(0);
  const clip = clips[index];
  const audioScript = clip && clip.kind === "audio" ? clip.audio : null;
  const timing = hoerenTiming(teil, audioScript);
  const [left, setLeft] = useState(Math.round(timing.readingSeconds));
  const [phase, setPhase] = useState<"read" | "buffer" | "play" | "error" | "done">(timing.readingSeconds > 0 ? "read" : "buffer");
  const [progress, setProgress] = useState(0);
  const [attempt, setAttempt] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const playNumber = useRef(1);
  const src = audioScript ? audioManifest.clips[audioScript.id]?.src : undefined;
  const numbers = (clip && clip.kind === "audio" ? clip.itemIds : [])
    .map((id) => teil.items.find((item) => item.id === id)?.number)
    .filter((value): value is number => typeof value === "number");
  const label = numbers.length > 1 ? `Aufgabe ${numbers[0]} bis ${numbers[numbers.length - 1]}` : numbers.length === 1 ? `Aufgabe ${numbers[0]}` : teil.title;

  useEffect(() => {
    if (phase !== "read" || left <= 0) return;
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
    setPhase("play");
    playNumber.current = 1;
    audio.src = src;
    const onTime = () => {
      if (!audio.duration) return;
      setProgress(audio.currentTime / audio.duration);
    };
    const onEnded = () => {
      if (playNumber.current < timing.playCount) {
        playNumber.current += 1;
        audio.currentTime = 0;
        void audio.play().catch(() => setPhase("error"));
        return;
      }
      if (index + 1 < clips.length) {
        const next = clips[index + 1];
        const seconds = next && next.kind === "audio" ? Math.round(hoerenTiming(teil, next.audio).readingSeconds) : 0;
        setIndex((value) => value + 1);
        setProgress(0);
        setLeft(seconds);
        setPhase(seconds > 0 ? "read" : "play");
        return;
      }
      setPhase("done");
      setProgress(1);
    };
    audio.addEventListener("timeupdate", onTime);
    audio.addEventListener("ended", onEnded);
    audio.addEventListener("error", () => setPhase("error"));
    void audio.play().catch(() => setPhase("error"));
    return () => {
      audio.pause();
      audio.removeEventListener("timeupdate", onTime);
      audio.removeEventListener("ended", onEnded);
    };
    // clips is recreated each render; index and src identify the current text.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [left, src, attempt, index, clips.length, timing.playCount, teil]);

  const readTotal = Math.max(1, Math.round(timing.readingSeconds));
  const ring = phase === "read" ? 1 - left / readTotal : progress;

  return (
    <div className="flex flex-col items-center justify-center py-8">
      <ProgressRing progress={ring} label={phase === "read" ? `Noch ${formatClock(left)} zum Lesen` : `Wiedergabe ${Math.round(ring * 100)} Prozent`} live={phase === "read" ? `Noch ${left} Sekunden` : undefined} />
      <p className="mt-4 text-h2 font-bold tabular-nums">{phase === "read" ? formatClock(left) : phase === "play" ? "Wiedergabe" : phase === "error" ? "Audio fehlt" : "Fertig"}</p>
      <p className="mt-2 text-small font-bold text-brand-text">{label}</p>
      <p className="mt-1 text-micro text-muted">
        Der Text läuft <span className="font-bold text-foreground">{playPhrase(timing.playCount)}</span>.
      </p>
      {phase === "error" ? (
        <button
          type="button"
          className="mt-4 text-small font-semibold text-brand-text"
          onClick={() => {
            setAttempt((value) => value + 1);
            setPhase("buffer");
          }}
        >
          Erneut versuchen
        </button>
      ) : null}
      {!strict && phase === "play" ? (
        <button
          type="button"
          className="mt-4 text-small font-semibold text-brand-text"
          onClick={() => {
            const audio = audioRef.current;
            if (!audio) return;
            if (audio.paused) void audio.play();
            else audio.pause();
          }}
        >
          Pause
        </button>
      ) : null}
      <audio ref={audioRef} preload="none" className="hidden" />
    </div>
  );
}

export function ProgressRing({ progress, label, live }: { progress: number; label: string; live?: string }) {
  const radius = 54;
  const circ = 2 * Math.PI * radius;
  const amount = Math.max(0, Math.min(1, progress)) * circ;
  return (
    <div className="relative grid h-40 w-40 place-items-center" role="img" aria-label={label}>
      <svg viewBox="0 0 140 140" className="h-full w-full -rotate-90">
        <circle cx="70" cy="70" r={radius} fill="none" strokeWidth="8" className="stroke-border" />
        <circle
          cx="70"
          cy="70"
          r={radius}
          fill="none"
          strokeWidth="8"
          strokeLinecap="round"
          className="stroke-brand-vivid"
          strokeDasharray={`${amount} ${circ}`}
        />
      </svg>
      <div className="absolute grid place-items-center text-brand-text">
        <SpeakerIcon />
        <LevelMeter />
      </div>
      {live ? <span className="sr-only" aria-live="polite">{live}</span> : null}
    </div>
  );
}

function SpeakerIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-8 w-8" aria-hidden="true">
      <path fill="currentColor" d="M4 9h4l5-4v14l-5-4H4V9zm12.5 3a3.5 3.5 0 0 0-1.8-3.1v6.2A3.5 3.5 0 0 0 16.5 12z" />
    </svg>
  );
}

function LevelMeter() {
  return (
    <span className="mt-1 flex h-3 items-end gap-0.5" aria-hidden="true">
      {[2, 4, 3, 5, 2].map((height, index) => (
        <span key={index} className="w-0.5 rounded-full bg-brand-vivid" style={{ height: `${height * 2}px` }} />
      ))}
    </span>
  );
}
