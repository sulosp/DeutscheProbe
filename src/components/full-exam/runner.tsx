"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { BrowserText, ExamShell } from "@/components/exam-shell/shell";
import { ExamQuestions } from "@/components/exam-shell/questions";
import { overviewCards, workMinutes, writingExtras } from "@/components/exam-shell/fields";
import { HoerenPlayer } from "@/components/full-exam/hoeren-player";
import { TeilQuestions } from "@/components/full-exam/items";
import { SpeakingSheet } from "@/components/full-exam/productive";
import { OralRoom } from "@/components/full-exam/oral-room";
import { wordCount } from "@/lib/format";
import { ExamResults } from "@/components/full-exam/results";
import { SkillBadge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/input";
import { Modal } from "@/components/ui/modal";
import { Timer } from "@/components/ui/timer";
import { getMock } from "@/content/exams";
import { audioManifest } from "@/content/exams/manifest-data";
import { emptySpeaking, useFullExamSession, type FullExamPhase, type FullExamSession, type HoerenPlayback } from "@/lib/full-exam-session";
import type { ExamModule, MockExam } from "@/lib/exam-model";
import { useCountdown } from "@/lib/use-countdown";
import { useIsClient } from "@/lib/use-is-client";
import { cn } from "@/lib/cn";

export function FullExamStart({ exam }: { exam: MockExam }) {
  const router = useRouter();
  const { session, start } = useFullExamSession();
  const [mode, setMode] = useState<"exam" | "training">("exam");
  const [heard, setHeard] = useState(false);
  const work = exam.modules.reduce((sum, module) => sum + (module.sharedClockWith ? 0 : module.minutes), 0);
  const prep = exam.modules.reduce((sum, module) => sum + (module.prepMinutes ?? 0), 0);

  function checkHeadphones() {
    const voiceSrc = audioManifest.cues.headphone?.src;
    const gongSrc = audioManifest.cues.gong?.src;
    if (!voiceSrc) return;
    const voice = new Audio(voiceSrc);
    voice.onended = () => {
      if (!gongSrc) {
        setHeard(true);
        return;
      }
      void new Audio(gongSrc).play().then(() => setHeard(true)).catch(() => setHeard(true));
    };
    voice.onerror = () => setHeard(false);
    void voice.play().catch(() => setHeard(false));
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="text-small font-semibold text-brand-text">Probeprüfung · {exam.title}</p>
        <h1 className="mt-2 text-h1 font-semibold tracking-tight">Komplette Prüfung</h1>
        <p className="mt-2 max-w-2xl text-muted">
          {exam.modules.map((module) => module.title).join(", ")} in der Reihenfolge des Prüfungstags. Alle Texte sind Beispieldaten.
        </p>
      </div>
      <Card className="divide-y divide-border">
        {exam.modules.map((module, index) => (
          <div key={module.id} className="flex flex-wrap items-center gap-3 p-4">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-brand-soft text-small font-bold text-brand-text">{index + 1}</span>
            <SkillBadge skill={module.skill} />
            <div className="min-w-0 flex-1">
              <div className="font-semibold">{module.title}</div>
              <div className="text-small text-muted">
                {module.teile.length} {module.teile.length === 1 ? "Teil" : "Teile"}
                {module.transferMinutes ? ` · ${module.transferMinutes} Min. Antwortbogen` : ""}
                {module.prepMinutes ? ` · ${module.prepMinutes} Min. Vorbereitung` : ""}
              </div>
            </div>
            <div className="text-small font-semibold tabular-nums">{module.sharedClockWith ? "gemeinsame Uhr" : `${module.minutes} Min.`}</div>
          </div>
        ))}
      </Card>
      <Card className="space-y-3 p-4">
        <h2 className="font-semibold">Vor dem Start</h2>
        <ul className="list-disc space-y-1 pl-5 text-small text-muted">
          <li>Kein Wörterbuch. Die Zeit läuft pro Modul weiter, auch nach einem Neuladen dieses Tabs.</li>
          <li>Im Prüfungsmodus startet Hören von selbst: keine Pause, kein Zurückspulen, die Texte laufen so oft wie in der Prüfung.</li>
          <li>Antworten bleiben in diesem Tab gespeichert.</li>
        </ul>
        <div className="flex flex-wrap gap-2">
          <Button variant="secondary" onClick={checkHeadphones}>
            Kopfhörer prüfen
          </Button>
          {heard ? <span className="self-center text-small text-brand-text">Signal gehört.</span> : null}
        </div>
      </Card>
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setMode("exam")}
          className={cn("rounded-full px-4 py-2 text-small font-semibold", mode === "exam" ? "bg-brand text-brand-foreground" : "bg-sunken")}
        >
          Prüfungsmodus
        </button>
        <button
          type="button"
          onClick={() => setMode("training")}
          className={cn("rounded-full px-4 py-2 text-small font-semibold", mode === "training" ? "bg-brand text-brand-foreground" : "bg-sunken")}
        >
          Training mit Pause
        </button>
      </div>
      <p className="text-small text-muted">
        Arbeitszeit etwa {work} Minuten{prep ? `, dazu ${prep} Minuten Vorbereitung` : ""}
        {exam.formalities ? `, dazu ${exam.formalities.minutes} Minuten für den Antwortbogen` : ""}.
        {exam.breaks.length > 0 ? " Pausen zwischen den Modulen kannst du überspringen." : " Die Module folgen direkt aufeinander."}
      </p>
      {session?.mockId === exam.id && session.status === "active" ? (
        <Button href="/probe/pruefung" variant="secondary">
          Laufende Prüfung fortsetzen
        </Button>
      ) : null}
      {session?.mockId === exam.id && session.status === "review" ? (
        <Button href="/probe/pruefung" variant="secondary">
          Letztes Ergebnis ansehen
        </Button>
      ) : null}
      <Button
        onClick={() => {
          const phase = exam.formalities ? "formalities" : "module-intro";
          const endsAt = exam.formalities ? Date.now() + exam.formalities.minutes * 60 * 1000 : null;
          start(exam.id, mode, phase, endsAt);
          router.push("/probe/pruefung");
        }}
      >
        Prüfung starten
      </Button>
    </div>
  );
}

export function FullExamRunner() {
  const router = useRouter();
  const ready = useIsClient();
  const { session, patch: writeSession, clear } = useFullExamSession();
  const exam = session ? getMock(session.mockId) : null;
  const patch = useCallback(
    (change: (session: FullExamSession) => FullExamSession) => {
      writeSession((current) => holdLockedModule(exam, current, change(current)));
    },
    [writeSession, exam],
  );
  const seconds = useCountdown(session?.endsAt ?? null);
  const fired = useRef("");
  const [confirm, setConfirm] = useState<"cancel" | "finish" | null>(null);

  useEffect(() => {
    if (!ready) return;
    if (!session || !exam) router.replace("/probe");
  }, [ready, session, exam, router]);

  useEffect(() => {
    if (!session || !exam) return;
    const locked = new Set(session.lockedModuleIds ?? []);
    const current = exam.modules[session.moduleIndex];
    if (!current || !locked.has(current.id) || session.phase === "break") return;
    patch((value) => value);
  }, [session, exam, patch]);

  useEffect(() => {
    if (!session || !exam) return;
    const marker = { deutscheprobeModule: session.moduleIndex, sessionId: session.id };
    if (history.state?.deutscheprobeModule !== marker.deutscheprobeModule || history.state?.sessionId !== marker.sessionId) {
      history.pushState(marker, "");
    }
    const onPop = () => {
      const locked = new Set(session.lockedModuleIds ?? []);
      const wanted = history.state?.deutscheprobeModule;
      const wantedModule = typeof wanted === "number" ? exam.modules[wanted] : undefined;
      if (wantedModule && locked.has(wantedModule.id)) history.pushState(marker, "");
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, [session, exam]);

  useEffect(() => {
    if (!session || !exam || session.mode === "training") return;
    if (seconds !== 0 || !session.endsAt) return;
    const key = `${session.phase}:${session.moduleIndex}:${session.teilIndex}:${session.endsAt}`;
    if (fired.current === key) return;
    fired.current = key;
    if (session.phase === "formalities") {
      patch((current) => ({ ...current, phase: "module-intro", endsAt: null }));
      return;
    }
    const part = exam.modules[session.moduleIndex];
    if (!part) return;
    if (session.phase === "oral-prep") {
      const minutes = part.teile[0]?.speaking?.minutes ?? 3;
      patch((current) => ({ ...current, phase: "run", teilIndex: 0, endsAt: Date.now() + minutes * 60 * 1000 }));
      return;
    }
    if (session.phase === "break") {
      advanceAfterModule(exam, session.moduleIndex, patch);
      return;
    }
    if (session.phase === "transfer") {
      closeModule(exam, patch);
      return;
    }
    if (session.phase === "run" && part.skill === "sprechen") {
      const nextTeil = session.teilIndex + 1;
      if (nextTeil < part.teile.length) {
        const minutes = part.teile[nextTeil]?.speaking?.minutes ?? 3;
        patch((current) => ({ ...current, teilIndex: nextTeil, endsAt: Date.now() + minutes * 60 * 1000 }));
        return;
      }
      closeModule(exam, patch);
      return;
    }
    if (session.phase === "run" && part.transferMinutes) {
      patch((current) => ({
        ...current,
        phase: "transfer",
        hoeren: null,
        endsAt: Date.now() + (part.transferMinutes ?? 5) * 60 * 1000,
      }));
      return;
    }
    if (session.phase === "run") closeModule(exam, patch);
  }, [seconds, session, exam, patch]);

  if (!ready || !session || !exam) return <p className="text-muted">Prüfung wird geladen …</p>;

  const live = session;
  const paper = exam;
  const part = paper.modules[live.moduleIndex];

  function begin() {
    if (!part) return;
    const timing = (current: FullExamSession) => {
      if (current.moduleTiming[part.id]) return current.moduleTiming;
      return { ...current.moduleTiming, [part.id]: { startedAt: Date.now() } };
    };
    if (part.prepMinutes && live.phase === "module-intro") {
      patch((current) => ({
        ...current,
        phase: "oral-prep",
        endsAt: Date.now() + part.prepMinutes! * 60 * 1000,
        moduleTiming: timing(current),
      }));
      return;
    }
    if (part.skill === "hoeren") {
      patch((current) => ({
        ...current,
        phase: "run",
        hoeren: { stepIndex: 0, pauseEndsAt: null },
        endsAt: Date.now() + part.minutes * 60 * 1000,
        moduleTiming: timing(current),
      }));
      return;
    }
    const minutes = part.skill === "sprechen" ? (part.teile[0]?.speaking?.minutes ?? 3) : part.minutes;
    patch((current) => ({
      ...current,
      phase: "run",
      teilIndex: 0,
      endsAt: Date.now() + minutes * 60 * 1000,
      moduleTiming: timing(current),
    }));
  }

  function requestFinish() {
    if (!part) return;
    if (part.transferMinutes && live.phase === "run") {
      patch((current) => ({
        ...current,
        phase: "transfer",
        hoeren: null,
        endsAt: Date.now() + (part.transferMinutes ?? 5) * 60 * 1000,
      }));
      setConfirm(null);
      return;
    }
    closeModule(paper, patch);
    setConfirm(null);
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-3">
      {session.phase !== "results" && part ? (
        <div className="flex shrink-0 flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <SkillBadge skill={part.skill} />
            <span className="text-small text-muted">
              Modul {session.moduleIndex + 1} von {exam.modules.length}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {seconds !== null ? (
              <Timer seconds={seconds} label={session.phase === "oral-prep" ? "Vorbereitung" : session.phase === "transfer" ? "Antwortbogen" : session.phase === "break" ? "Pause" : "Zeit"} />
            ) : null}
            {session.phase === "run" || session.phase === "transfer" ? (
              <Button variant="secondary" size="sm" onClick={() => setConfirm("finish")}>
                Modul beenden
              </Button>
            ) : null}
            <Button variant="ghost" size="sm" onClick={() => setConfirm("cancel")}>
              Abbrechen
            </Button>
          </div>
        </div>
      ) : null}

      {session.phase === "results" ? (
        <ExamResults exam={exam} session={session} onFeedback={(feedback) => patch((current) => ({ ...current, feedback }))} />
      ) : null}

      {session.phase === "formalities" ? (
        <Formalities
          notes={session.prepNotes}
          onNotes={(prepNotes) => patch((current) => ({ ...current, prepNotes }))}
          onDone={() => patch((current) => ({ ...current, phase: "module-intro", endsAt: null }))}
        />
      ) : null}
      {session.phase === "module-intro" && part ? <ModuleIntro module={part} onStart={begin} /> : null}
      {session.phase === "break" ? (
        <BreakScreen
          exam={exam}
          moduleIndex={session.moduleIndex}
          onContinue={() => advanceAfterModule(exam, session.moduleIndex, patch)}
        />
      ) : null}
      {session.phase === "oral-prep" && part ? (
        <PrepScreen
          module={part}
          notes={session.prepNotes}
          onNotes={(prepNotes) => patch((current) => ({ ...current, prepNotes }))}
          onSkip={begin}
        />
      ) : null}
      {session.phase === "transfer" && part ? (
        <Transfer module={part} session={session} onAnswer={(itemId, optionId) => patch((current) => ({ ...current, answers: { ...current.answers, [itemId]: optionId } }))} />
      ) : null}
      <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
      {session.phase === "run" && part?.skill === "hoeren" && session.hoeren ? (
        <HoerenPlayer
          module={part}
          playback={session.hoeren}
          mode={session.mode}
          answers={session.answers}
          onAnswer={(itemId, optionId) => patch((current) => ({ ...current, answers: { ...current.answers, [itemId]: optionId } }))}
          onPlayback={(hoeren: HoerenPlayback) => patch((current) => ({ ...current, hoeren }))}
          onRequestFinish={() => setConfirm("finish")}
          onDone={() =>
            patch((current) => ({
              ...current,
              phase: "transfer",
              hoeren: null,
              endsAt: Date.now() + (part.transferMinutes ?? 5) * 60 * 1000,
            }))
          }
        />
      ) : null}
      {session.phase === "run" && part && part.skill !== "hoeren" ? (
        <ModuleRun exam={paper} module={part} session={session} patch={patch} secondsLeft={seconds} onFinish={() => setConfirm("finish")} />
      ) : null}
      </div>

      <Modal open={confirm !== null} title={confirm === "cancel" ? "Prüfung abbrechen?" : "Modul beenden?"} onClose={() => setConfirm(null)}>
        <p>
          {confirm === "cancel"
            ? "Die Antworten in diesem Tab werden gelöscht."
            : "Die restliche Zeit dieses Moduls verfällt. Schon gesetzte Antworten bleiben für das Ergebnis erhalten."}
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <Button
            variant={confirm === "cancel" ? "danger" : "primary"}
            onClick={() => {
              if (confirm === "cancel") {
                clear();
                router.push("/uebersicht");
                return;
              }
              requestFinish();
            }}
          >
            {confirm === "cancel" ? "Abbrechen" : "Modul beenden"}
          </Button>
          <Button variant="secondary" onClick={() => setConfirm(null)}>
            Weiterarbeiten
          </Button>
        </div>
      </Modal>
    </div>
  );
}

function clockLastIndex(exam: MockExam, moduleIndex: number) {
  const current = exam.modules[moduleIndex];
  if (!current) return moduleIndex;
  const leadId = current.sharedClockWith ?? current.id;
  let last = moduleIndex;
  exam.modules.forEach((entry, index) => {
    if (entry.id === leadId || entry.sharedClockWith === leadId) last = Math.max(last, index);
  });
  return last;
}

function finishedModuleIds(exam: MockExam, moduleIndex: number) {
  const current = exam.modules[moduleIndex];
  if (!current) return [];
  const leadId = current.sharedClockWith ?? current.id;
  return exam.modules.filter((entry) => entry.id === leadId || entry.sharedClockWith === leadId).map((entry) => entry.id);
}

function holdLockedModule(exam: MockExam | null, current: FullExamSession, next: FullExamSession) {
  if (!exam) return next;
  const locked = new Set(next.lockedModuleIds ?? []);
  const target = exam.modules[next.moduleIndex];
  if (!target || !locked.has(target.id) || next.phase === "break") return next;
  const forward = exam.modules.findIndex((entry, index) => index > next.moduleIndex && !locked.has(entry.id));
  if (forward < 0) return { ...next, phase: "results" as const, status: "review" as const, endsAt: null, hoeren: null };
  return { ...next, moduleIndex: forward, phase: "module-intro" as const, teilIndex: 0, endsAt: null, hoeren: null };
}

function closeModule(exam: MockExam, patch: (change: (session: FullExamSession) => FullExamSession) => void) {
  patch((current) => {
    const last = clockLastIndex(exam, current.moduleIndex);
    const lead = exam.modules[current.moduleIndex];
    const leadId = lead?.sharedClockWith ?? lead?.id;
    const moduleTiming = { ...current.moduleTiming };
    const now = Date.now();
    exam.modules.forEach((entry) => {
      if (entry.id === leadId || entry.sharedClockWith === leadId) {
        const startedAt = moduleTiming[entry.id]?.startedAt ?? now;
        moduleTiming[entry.id] = { startedAt, endedAt: now };
      }
    });
    const part = exam.modules[last];
    const lockedModuleIds = [...new Set([...(current.lockedModuleIds ?? []), ...finishedModuleIds(exam, current.moduleIndex)])];
    const atLast = { ...current, moduleIndex: last, lockedModuleIds };
    const gap = exam.breaks.find((item) => item.afterModuleId === part?.id);
    if (gap) {
      return { ...atLast, phase: "break" as const, endsAt: now + gap.minutes * 60 * 1000, hoeren: null, moduleTiming };
    }
    return advance(exam, atLast, moduleTiming);
  });
}

function advanceAfterModule(exam: MockExam, moduleIndex: number, patch: (change: (session: FullExamSession) => FullExamSession) => void) {
  patch((current) => advance(exam, { ...current, moduleIndex }, current.moduleTiming));
}

function advance(exam: MockExam, current: FullExamSession, moduleTiming: FullExamSession["moduleTiming"]): FullExamSession {
  const locked = new Set(current.lockedModuleIds ?? []);
  let next = current.moduleIndex + 1;
  while (next < exam.modules.length && locked.has(exam.modules[next].id)) next += 1;
  if (next >= exam.modules.length) {
    return { ...current, phase: "results", status: "review", endsAt: null, hoeren: null, moduleTiming };
  }
  return {
    ...current,
    moduleIndex: next,
    phase: "module-intro" satisfies FullExamPhase,
    teilIndex: 0,
    endsAt: null,
    hoeren: null,
    moduleTiming,
  };
}

function Formalities({ notes, onNotes, onDone }: { notes: string; onNotes: (value: string) => void; onDone: () => void }) {
  return (
    <div className="mx-auto max-w-xl space-y-4 py-6">
      <p className="text-small font-semibold text-brand-text">Beispieldaten</p>
      <h1 className="text-h1 font-semibold">Antwortbogen</h1>
      <p className="text-muted">Tragen Sie Name und Datum ein. In der Prüfung ist das der Formalitäten-Schritt. Hier ist er freiwillig.</p>
      <Textarea value={notes} onChange={(event) => onNotes(event.target.value)} aria-label="Name und Datum" placeholder="Name, Datum" />
      <Button onClick={onDone}>Weiter zur Prüfung</Button>
    </div>
  );
}

function ModuleIntro({ module, onStart }: { module: ExamModule; onStart: () => void }) {
  return (
    <div className="mx-auto max-w-xl space-y-4 py-6">
      <SkillBadge skill={module.skill} />
      <h1 className="text-h1 font-semibold">{module.title}</h1>
      <p className="text-muted">{module.intro.text}</p>
      <p className="text-small text-muted">{module.minutes} Minuten{module.prepMinutes ? `, davor ${module.prepMinutes} Minuten Vorbereitung` : ""}.</p>
      <Button onClick={onStart}>{module.prepMinutes ? "Vorbereitung starten" : `${module.title} starten`}</Button>
    </div>
  );
}

function BreakScreen({ exam, moduleIndex, onContinue }: { exam: MockExam; moduleIndex: number; onContinue: () => void }) {
  const done = exam.modules[moduleIndex];
  const next = exam.modules[moduleIndex + 1];
  return (
    <div className="mx-auto max-w-xl space-y-4 py-6 text-center">
      <p className="text-small font-semibold text-brand-text">Pause</p>
      <h1 className="text-h1 font-semibold">{done ? `${done.title} ist beendet` : "Pause"}</h1>
      <p className="text-muted">
        {next ? `Als Nächstes kommt ${next.title}. In der Prüfung liegt zwischen den Modulen eine Pause. Hier kannst du sofort weitergehen.` : "Das war das letzte Modul."}
      </p>
      <Button onClick={onContinue}>{next ? `${next.title} vorbereiten` : "Zum Ergebnis"}</Button>
    </div>
  );
}

function PrepScreen({ module, notes, onNotes, onSkip }: { module: ExamModule; notes: string; onNotes: (value: string) => void; onSkip: () => void }) {
  return (
    <div className="grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
      <div className="space-y-4">
        <div>
          <h1 className="text-h2 font-semibold">Vorbereitung {module.title}</h1>
          <p className="mt-2 text-muted">Notiere Stichworte. Die Notizen bleiben in diesem Tab. In der Prüfung sind es {module.prepMinutes} Minuten.</p>
        </div>
        {module.teile.map((teil) => (
          <SpeakingSheet key={teil.id} teil={teil} />
        ))}
      </div>
      <div className="space-y-4 lg:sticky lg:top-24 lg:self-start">
        <Textarea value={notes} onChange={(event) => onNotes(event.target.value)} aria-label="Vorbereitungsnotizen" placeholder="Stichworte" />
        <Button onClick={onSkip}>Vorbereitung beenden</Button>
      </div>
    </div>
  );
}

function Transfer({
  module,
  session,
  onAnswer,
}: {
  module: ExamModule;
  session: FullExamSession;
  onAnswer: (itemId: string, optionId: string) => void;
}) {
  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-h2 font-semibold">Antwortbogen</h1>
        <p className="mt-2 text-muted">Übertragen Sie Ihre Lösungen. Sie können die Kreuze noch ändern, bis die Zeit abläuft.</p>
      </div>
      {module.teile.map((teil) => (
        <section key={teil.id} className="space-y-3">
          <h2 className="font-semibold">
            Teil {teil.number} · {teil.title}
          </h2>
          <TeilQuestions teil={teil} answers={session.answers} onAnswer={onAnswer} />
        </section>
      ))}
    </div>
  );
}

function ModuleRun({
  exam,
  module,
  session,
  patch,
  secondsLeft,
  onFinish,
}: {
  exam: MockExam;
  module: ExamModule;
  session: FullExamSession;
  patch: (change: (session: FullExamSession) => FullExamSession) => void;
  secondsLeft: number | null;
  onFinish: () => void;
}) {
  const leadId = module.sharedClockWith ?? module.id;
  const group = exam.modules.filter((entry) => entry.id === leadId || entry.sharedClockWith === leadId);
  const [viewId, setViewId] = useState(module.id);
  const [localTeil, setLocalTeil] = useState(session.teilIndex);
  const shown = group.find((entry) => entry.id === viewId) ?? module;
  const lockedIds = new Set(session.lockedModuleIds ?? []);
  const moduleLocked = lockedIds.has(shown.id);
  const grouped = group.filter((entry) => !lockedIds.has(entry.id)).length > 1;
  const teilIndex = grouped ? localTeil : session.teilIndex;
  const teil = shown.teile[teilIndex] ?? shown.teile[0];
  if (!teil) return null;
  const objective = shown.skill === "lesen" || shown.skill === "sprachbausteine";
  const writing = teil.writing ? writingExtras(teil.writing) : null;
  const draft = session.writing[teil.id] ?? "";
  const texts = teil.stimuli.filter((stimulus) => stimulus.kind === "text");

  function openTeil(index: number) {
    if (shown.skill === "sprechen" && session.mode === "exam") return;
    if (grouped) setLocalTeil(index);
    else patch((current) => ({ ...current, teilIndex: index }));
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-3">
      {grouped ? (
        <div className="flex gap-2 overflow-x-auto">
          {group.filter((entry) => !lockedIds.has(entry.id)).map((entry) => (
            <button
              key={entry.id}
              type="button"
              onClick={() => {
                setViewId(entry.id);
                setLocalTeil(0);
              }}
              className={cn(
                "shrink-0 rounded-full px-3 py-1 text-small font-semibold",
                shown.id === entry.id ? "bg-brand text-brand-foreground" : "bg-sunken text-muted",
              )}
            >
              {entry.title}
            </button>
          ))}
        </div>
      ) : null}
    <ExamShell
      title={`${shown.title} ${teil.number}`}
      instruction={teil.instruction}
      workMinutes={workMinutes(teil, shown)}
      page={teil.number}
      total={shown.teile.length}
      onPrev={teilIndex > 0 ? () => openTeil(teilIndex - 1) : undefined}
      onNext={teilIndex < shown.teile.length - 1 ? () => openTeil(teilIndex + 1) : onFinish}
      cards={overviewCards(module, session.answers, teil.id, session.writing)}
      onJump={(cardId, taskId) => {
        const index = shown.teile.findIndex((entry) => entry.id === cardId);
        if (index >= 0) openTeil(index);
        window.setTimeout(() => document.getElementById(`aufgabe-${taskId}`)?.scrollIntoView({ block: "center" }), 50);
      }}
      stimulus={
        shown.skill === "sprechen" && teil.speaking ? (
          <SpeakingSheet
            teil={teil}
            topicId={session.answers[`${teil.id}-topic`]}
            onTopic={(topicId) => patch((current) => ({ ...current, answers: { ...current.answers, [`${teil.id}-topic`]: topicId } }))}
          />
        ) : writing ? (
          <div className="space-y-3 text-small">
            <p className="italic">{writing.situation}</p>
            {writing.post ? <p>{writing.post.text}</p> : writing.quote ? <p className="italic">{writing.quote}</p> : null}
            {(writing.showBullets ?? true) && writing.bullets.length > 0 ? (
              <ul className="list-disc space-y-1 pl-5">
                {writing.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            ) : null}
          </div>
        ) : (
          <div className="space-y-3">
            {texts.map((stimulus) => (stimulus.kind === "text" ? <BrowserText key={stimulus.id} title={stimulus.title} body={stimulus.body} /> : null))}
          </div>
        )
      }
      questions={
        writing ? (
          <div className="flex h-full flex-col">
            <h2 className="font-bold">1. Schreiben Sie Ihren Text in dieses Feld.</h2>
            <textarea
              value={draft}
              readOnly={moduleLocked}
              onChange={(event) => {
                if (moduleLocked) return;
                patch((current) => ({ ...current, writing: { ...current.writing, [teil.id]: event.target.value } }));
              }}
              aria-label="Ihren Text schreiben"
              className="mt-3 min-h-[24rem] w-full flex-1 rounded-xl border border-border bg-raised p-3 outline-none focus-visible:ring-2 focus-visible:ring-brand-text"
            />
            <p className="mt-2 text-small font-semibold">Wortanzahl: {wordCount(draft)}</p>
          </div>
        ) : shown.skill === "sprechen" && teil.speaking ? (
          <OralRoom
            teil={teil}
            draft={session.speaking[teil.id] ?? emptySpeaking()}
            onDraft={(next) => patch((current) => ({ ...current, speaking: { ...current.speaking, [teil.id]: next } }))}
            secondsLeft={secondsLeft}
            audioScope={session.id}
          />
        ) : objective ? (
          <ExamQuestions
            teil={teil}
            answers={session.answers}
            locked={moduleLocked}
            onAnswer={moduleLocked ? undefined : (itemId, optionId) => patch((current) => ({ ...current, answers: { ...current.answers, [itemId]: optionId } }))}
          />
        ) : null
      }
    />
    </div>
  );
}
