"use client";

import { useState, type ReactNode } from "react";
import { OverviewDrawer, type OverviewCard } from "@/components/exam-shell/overview";
import { cn } from "@/lib/cn";

export function ExamShell({
  title,
  instruction,
  workMinutes,
  page,
  total,
  onPrev,
  onNext,
  stimulus,
  questions,
  cards,
  onJump,
  footer,
}: {
  title: string;
  instruction: string;
  workMinutes: number;
  page: number;
  total: number;
  onPrev?: () => void;
  onNext?: () => void;
  stimulus: ReactNode;
  questions: ReactNode;
  cards: OverviewCard[];
  onJump: (cardId: string, taskId: string) => void;
  footer?: ReactNode;
}) {
  const [split, setSplit] = useState(true);
  const [mobilePane, setMobilePane] = useState<"text" | "aufgaben">("text");
  const [overview, setOverview] = useState(false);

  return (
    <div className="relative -mx-3 bg-sunken px-3 py-4 md:-mx-6 md:px-4">
      <div className="mb-3 flex items-center justify-between md:hidden">
        <p className="text-small font-bold tabular-nums">
          {page} <span className="font-medium text-muted">| {total}</span>
        </p>
        <div className="flex rounded-full bg-raised p-1 text-small font-semibold">
          <button type="button" className={cn("rounded-full px-3 py-1", mobilePane === "text" && "bg-brand text-brand-foreground")} onClick={() => setMobilePane("text")}>
            Text
          </button>
          <button type="button" className={cn("rounded-full px-3 py-1", mobilePane === "aufgaben" && "bg-brand text-brand-foreground")} onClick={() => setMobilePane("aufgaben")}>
            Aufgaben
          </button>
        </div>
      </div>
      <div className={cn("grid gap-3", split ? "md:grid-cols-[1.05fr_0.95fr]" : "md:grid-cols-1", "md:pr-16")}>
        <section className={cn("rounded-2xl bg-raised p-4 shadow-sm md:p-5", mobilePane === "aufgaben" && "max-md:hidden")}>
          <h1 className="text-h2 font-bold">{title}</h1>
          <p className="mt-3 rounded-lg bg-foreground px-4 py-3 text-small font-bold text-surface dark:bg-sunken dark:text-foreground">{instruction}</p>
          <div className="mt-4">{stimulus}</div>
        </section>
        <section className={cn("flex min-h-[28rem] flex-col rounded-2xl bg-raised p-4 shadow-sm md:p-5", mobilePane === "text" && "max-md:hidden")}>
          <div className="flex items-center justify-end gap-2 text-small font-semibold">
            <ClockIcon />
            <span>Arbeitszeit: {workMinutes} Minuten</span>
          </div>
          <div className="mt-2 min-h-0 flex-1 overflow-auto">{questions}</div>
          {footer ? <div className="mt-4">{footer}</div> : null}
        </section>
      </div>

      <aside className="absolute bottom-4 right-2 top-4 hidden w-14 flex-col items-center md:flex">
        <p className="text-small font-bold tabular-nums">
          {page}
          <span className="block text-center font-medium text-muted">| {total}</span>
        </p>
        <div className="flex flex-1 flex-col items-center justify-center gap-2">
          <button type="button" aria-label="Zurück" disabled={!onPrev} onClick={onPrev} className="grid h-12 w-10 place-items-center rounded-l-xl bg-sunken text-h3 font-bold text-muted disabled:opacity-40">
            ←
          </button>
          <button type="button" aria-label="Weiter" disabled={!onNext} onClick={onNext} className="grid h-24 w-12 place-items-center rounded-l-2xl bg-brand-vivid text-h2 font-bold text-brand-foreground disabled:opacity-40">
            →
          </button>
        </div>
        <div className="grid gap-1">
          <button type="button" aria-label="Eine Spalte" aria-pressed={!split} onClick={() => setSplit(false)} className={cn("grid h-9 w-9 place-items-center rounded-md", !split ? "bg-brand-vivid text-brand-foreground" : "bg-raised text-muted")}>
            ▯
          </button>
          <button type="button" aria-label="Zwei Spalten" aria-pressed={split} onClick={() => setSplit(true)} className={cn("grid h-9 w-9 place-items-center rounded-md", split ? "bg-brand-vivid text-brand-foreground" : "bg-raised text-muted")}>
            ▯▯
          </button>
        </div>
      </aside>

      <div className="fixed inset-x-0 bottom-0 z-30 flex gap-2 border-t border-border bg-raised p-3 md:hidden">
        <button type="button" aria-label="Zurück" disabled={!onPrev} onClick={onPrev} className="h-11 flex-1 rounded-full bg-sunken font-semibold disabled:opacity-40">
          Zurück
        </button>
        <button type="button" aria-label="Weiter" disabled={!onNext} onClick={onNext} className="h-11 flex-1 rounded-full bg-brand-vivid font-semibold text-brand-foreground disabled:opacity-40">
          Weiter
        </button>
      </div>
      <button
        type="button"
        aria-label="Übersicht öffnen"
        onClick={() => setOverview(true)}
        className="fixed bottom-20 left-4 z-30 grid h-12 w-12 place-items-center rounded-lg bg-brand-vivid text-brand-foreground md:bottom-6 lg:left-72"
      >
        <ListIcon />
      </button>
      <OverviewDrawer open={overview} cards={cards} onClose={() => setOverview(false)} onJump={(cardId, taskId) => { setOverview(false); onJump(cardId, taskId); }} />
    </div>
  );
}

function ClockIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
      <circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M12 8v5l3 2" fill="none" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

function ListIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
      <path fill="currentColor" d="M4 6h16v2H4V6zm0 5h16v2H4v-2zm0 5h16v2H4v-2z" />
    </svg>
  );
}

export function BrowserText({ title, body }: { title?: string; body: string }) {
  return (
    <div className="overflow-hidden rounded-xl border border-border">
      <div className="flex items-center gap-1 border-b border-border bg-sunken px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-border-strong" />
        <span className="h-2 w-2 rounded-full bg-border-strong" />
        <span className="h-2 w-2 rounded-full bg-border-strong" />
        <span className="ml-2 truncate text-micro text-muted">{title || "Text"}</span>
      </div>
      <div className="bg-raised p-4">
        {title ? <h2 className="text-h3 font-bold">{title}</h2> : null}
        <p className="mt-2 whitespace-pre-wrap text-small">{body}</p>
      </div>
    </div>
  );
}
