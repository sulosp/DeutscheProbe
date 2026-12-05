"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { Badge } from "@/components/ui/badge";
import { buildHeatmap, type HeatCell, type HeatLevel } from "@/lib/activity-heatmap";
import { cn } from "@/lib/cn";
import type { Attempt } from "@/lib/types";

const DAY_LABELS = ["Mo", "", "Mi", "", "Fr", "", "So"];
const LEVEL_CLASS: Record<HeatLevel, string> = {
  0: "bg-heat-0",
  1: "bg-heat-1",
  2: "bg-heat-2",
  3: "bg-heat-3",
  4: "bg-heat-4",
};

export function ActivityHeatmap({ attempts, sample }: { attempts: Attempt[]; sample: boolean }) {
  const data = buildHeatmap({ attempts, sample });
  const scroller = useRef<HTMLDivElement>(null);
  const root = useRef<HTMLDivElement>(null);
  const [activeKey, setActiveKey] = useState(() => firstFocusable(data.cells));
  const [tip, setTip] = useState<{ text: string; left: number; top: number } | null>(null);

  useEffect(() => {
    const node = scroller.current;
    if (node) node.scrollLeft = node.scrollWidth;
  }, []);

  useEffect(() => {
    const node = scroller.current;
    if (!node) return;
    const hide = () => setTip(null);
    node.addEventListener("scroll", hide, { passive: true });
    return () => node.removeEventListener("scroll", hide);
  }, []);

  const tracks = {
    gridTemplateColumns: `repeat(${data.cells.length}, minmax(0, 1fr))`,
    minWidth: `calc(${data.cells.length} * 0.875rem + ${Math.max(0, data.cells.length - 1)} * 3px)`,
  };

  const summary = sample
    ? `Aktivität der letzten 6 Monate, Beispieldaten: ${data.activeDays} Tage mit Übung, ${data.totalMinutes.toLocaleString("de-DE")} Minuten. Leere Felder sind Tage ohne Übung, kräftigeres Grün bedeutet mehr Minuten.`
    : `Aktivität der letzten 6 Monate: ${data.activeDays} Tage mit Übung, ${data.totalMinutes.toLocaleString("de-DE")} Minuten. Leere Felder sind Tage ohne Übung, kräftigeres Grün bedeutet mehr Minuten.`;

  function showTip(target: HTMLElement, text: string) {
    const box = root.current?.getBoundingClientRect();
    const cell = target.getBoundingClientRect();
    if (!box) return;
    const width = Math.min(220, box.width - 16);
    const center = cell.left - box.left + cell.width / 2;
    const left = Math.min(box.width - 8 - width / 2, Math.max(8 + width / 2, center));
    setTip({ text, left, top: cell.top - box.top });
  }

  function moveFocus(event: KeyboardEvent<HTMLDivElement>) {
    const columns = data.cells.length;
    const current = locate(data.cells, activeKey);
    if (!current) return;
    let column = current.column;
    let row = current.row;
    if (event.key === "ArrowRight") column += 1;
    else if (event.key === "ArrowLeft") column -= 1;
    else if (event.key === "ArrowDown") row += 1;
    else if (event.key === "ArrowUp") row -= 1;
    else return;
    event.preventDefault();
    column = Math.max(0, Math.min(columns - 1, column));
    row = Math.max(0, Math.min(6, row));
    const next = data.cells[column]?.[row];
    if (!next || next.future) return;
    setActiveKey(next.key);
    const node = document.getElementById(`heat-${next.key}`);
    node?.focus();
    if (node) {
      reveal(node);
      showTip(node, next.label);
    }
  }

  function reveal(node: HTMLElement) {
    const parent = scroller.current;
    if (!parent) return;
    const parentBox = parent.getBoundingClientRect();
    const box = node.getBoundingClientRect();
    if (box.left < parentBox.left + 4) parent.scrollLeft -= parentBox.left + 4 - box.left;
    else if (box.right > parentBox.right - 8) parent.scrollLeft += box.right - parentBox.right + 8;
  }

  return (
    <section ref={root} aria-label={summary} className="relative" onKeyDown={moveFocus}>
      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          <h2 className="font-bold">Aktivität</h2>
          <p className="text-micro text-muted">
            Letzte 6 Monate · {data.activeDays} Tage · {data.totalMinutes.toLocaleString("de-DE")} Min.
          </p>
        </div>
        {sample ? <Badge tone="warn">Beispieldaten</Badge> : null}
      </div>

      <div
        className="grid gap-x-1 gap-y-[3px]"
        style={{ gridTemplateColumns: "2rem minmax(0, 1fr)", gridTemplateRows: "1rem repeat(7, auto)" }}
      >
        <div className="col-start-1 row-start-1" />
        {DAY_LABELS.map((label, index) => (
          <div
            key={`day-${index}`}
            className="col-start-1 flex items-center text-micro leading-none text-muted"
            style={{ gridRowStart: index + 2 }}
          >
            {label}
          </div>
        ))}
        <div
          ref={scroller}
          className="col-start-2 row-start-1 row-span-8 min-w-0 overflow-x-auto overscroll-x-contain"
          style={{ display: "grid", gridTemplateRows: "subgrid" }}
        >
          <div className="grid w-full gap-[3px]" style={tracks}>
            {data.monthLabels.map((label, index) => (
              <div key={`month-${index}`} className="relative min-w-0">
                {label ? <span className="absolute top-0 left-0 whitespace-nowrap text-micro leading-none text-muted">{label}</span> : null}
              </div>
            ))}
          </div>
          {DAY_LABELS.map((_, row) => (
            <div key={`week-row-${row}`} className="grid w-full items-center gap-[3px]" style={tracks}>
              {data.cells.map((column) => {
                const cell = column[row];
                if (!cell || cell.future) return <span key={cell?.key ?? `${row}-empty`} className="aspect-square w-full" aria-hidden />;
                return (
                  <button
                    key={cell.key}
                    id={`heat-${cell.key}`}
                    type="button"
                    tabIndex={cell.key === activeKey ? 0 : -1}
                    title={cell.label}
                    aria-label={cell.label}
                    className={cn(
                      "aspect-square w-full min-w-0 rounded-[4px] outline-none focus-visible:ring-2 focus-visible:ring-brand-text",
                      LEVEL_CLASS[cell.level],
                    )}
                    onMouseEnter={(event) => showTip(event.currentTarget, cell.label)}
                    onMouseLeave={() => setTip(null)}
                    onFocus={(event) => {
                      setActiveKey(cell.key);
                      showTip(event.currentTarget, cell.label);
                    }}
                    onBlur={() => setTip(null)}
                    onClick={(event) => showTip(event.currentTarget, cell.label)}
                  />
                );
              })}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-3 flex items-center justify-end gap-1.5 text-micro text-muted">
        <span>Weniger</span>
        {([0, 1, 2, 3, 4] as HeatLevel[]).map((level) => (
          <span key={level} aria-hidden className={cn("size-3.5 rounded-[3px]", LEVEL_CLASS[level])} />
        ))}
        <span>Mehr</span>
      </div>
      {tip ? (
        <span
          role="tooltip"
          className="pointer-events-none absolute z-20 -translate-x-1/2 -translate-y-full rounded-md bg-foreground px-2 py-1 text-micro font-semibold whitespace-nowrap text-surface shadow-sm"
          style={{ left: tip.left, top: tip.top - 6 }}
        >
          {tip.text}
        </span>
      ) : null}
    </section>
  );
}

function firstFocusable(columns: HeatCell[][]) {
  for (let column = columns.length - 1; column >= 0; column -= 1) {
    for (let row = columns[column].length - 1; row >= 0; row -= 1) {
      const cell = columns[column][row];
      if (!cell.future) return cell.key;
    }
  }
  return columns[0]?.[0]?.key ?? "";
}

function locate(columns: HeatCell[][], key: string) {
  for (let column = 0; column < columns.length; column += 1) {
    const row = columns[column].findIndex((cell) => cell.key === key);
    if (row >= 0) return { column, row };
  }
  return null;
}
