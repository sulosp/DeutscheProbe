"use client";

import { useEffect, useRef } from "react";

export type OverviewTask = { id: string; label: string; done: boolean };
export type OverviewCard = { id: string; title: string; current: boolean; tasks: OverviewTask[] };

export function OverviewDrawer({
  open,
  cards,
  onClose,
  onJump,
}: {
  open: boolean;
  cards: OverviewCard[];
  onClose: () => void;
  onJump: (cardId: string, taskId: string) => void;
}) {
  const panel = useRef<HTMLDivElement>(null);
  const scroller = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const root = panel.current;
    const focusable = root?.querySelectorAll<HTMLElement>("button, a, input");
    focusable?.[0]?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key !== "Tab" || !root || !focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end" role="presentation">
      <button type="button" className="absolute inset-0 bg-overlay" aria-label="Übersicht schließen" onClick={onClose} />
      <div
        ref={panel}
        id="exam-overview"
        role="dialog"
        aria-modal="true"
        aria-label="Aufgabenübersicht"
        className="relative flex max-h-[70vh] w-full flex-col bg-foreground text-surface dark:bg-sunken dark:text-foreground"
      >
        <div className="flex items-center justify-between gap-3 px-4 py-3">
          <p className="text-small font-bold">Übersicht</p>
          <div className="flex items-center gap-2">
            <button type="button" className="rounded-full px-3 py-1 text-small font-semibold" aria-label="Zurück" onClick={() => scroller.current?.scrollBy({ left: -280, behavior: "smooth" })}>
              ←
            </button>
            <button type="button" className="rounded-full px-3 py-1 text-small font-bold text-streak" aria-label="Weiter" onClick={() => scroller.current?.scrollBy({ left: 280, behavior: "smooth" })}>
              →
            </button>
            <button
              type="button"
              aria-label="Übersicht schließen"
              onClick={onClose}
              className="grid h-9 w-9 place-items-center rounded-full border border-current text-lg font-bold leading-none"
            >
              <span aria-hidden="true">×</span>
            </button>
          </div>
        </div>
        <div ref={scroller} className="flex gap-3 overflow-x-auto px-4 pb-6">
          {cards.map((card) => (
            <section key={card.id} className="w-56 shrink-0 overflow-hidden rounded-xl bg-raised text-foreground">
              <h3 className={`px-3 py-2 text-micro font-bold tracking-wide ${card.current ? "bg-brand-vivid text-brand-foreground" : "bg-sunken text-muted"}`}>
                {card.title}
              </h3>
              <ul className="max-h-48 space-y-1 overflow-auto p-2">
                {card.tasks.map((task) => (
                  <li key={task.id}>
                    <button type="button" className="flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left text-small" onClick={() => onJump(card.id, task.id)}>
                      <span aria-hidden className={`grid h-4 w-4 place-items-center rounded border text-micro ${task.done ? "border-brand-text bg-brand-vivid text-brand-foreground" : "border-border"}`}>
                        {task.done ? "✓" : ""}
                      </span>
                      {task.label}
                      {task.done ? <span className="sr-only">beantwortet</span> : null}
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
