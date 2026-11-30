"use client";

import { useState } from "react";
import { itemOptions, type Item, type Teil } from "@/lib/exam-model";
import { cn } from "@/lib/cn";

export function ExamQuestions({
  teil,
  answers,
  onAnswer,
  locked,
  reveal,
}: {
  teil: Teil;
  answers: Record<string, string>;
  onAnswer?: (itemId: string, optionId: string) => void;
  locked?: boolean;
  reveal?: boolean;
}) {
  return (
    <div className="divide-y divide-border">
      {teil.items.map((item) => (
        <Question key={item.id} item={item} teil={teil} value={answers[item.id]} onAnswer={onAnswer} locked={locked} reveal={reveal} />
      ))}
    </div>
  );
}

function Question({
  item,
  teil,
  value,
  onAnswer,
  locked,
  reveal,
}: {
  item: Item;
  teil: Teil;
  value?: string;
  onAnswer?: (itemId: string, optionId: string) => void;
  locked?: boolean;
  reveal?: boolean;
}) {
  const options = itemOptions(item, teil);
  const [open, setOpen] = useState(true);
  const collapsible = options.length > 2;
  const correctId = Array.isArray(item.correct) ? item.correct[0] : item.correct;

  return (
    <fieldset id={`aufgabe-${item.id}`} className="py-4">
      <div className="flex items-start gap-3">
        <legend className="min-w-0 flex-1 text-body font-bold">
          {item.number}. {item.prompt}
        </legend>
        {collapsible ? (
          <button
            type="button"
            className="grid h-8 w-8 shrink-0 place-items-center rounded-md text-h3 font-bold text-muted"
            aria-expanded={open}
            aria-label={open ? "Antworten einklappen" : "Antworten ausklappen"}
            onClick={() => setOpen((current) => !current)}
          >
            {open ? "−" : "+"}
          </button>
        ) : null}
      </div>
      {open ? (
        <div className="mt-3 space-y-2">
          {options.map((option) => {
            const selected = value === option.id;
            const showCorrect = reveal && option.id === correctId;
            const showWrong = reveal && selected && option.id !== correctId;
            const inputId = `${item.id}-${option.id}`;
            return (
              <label
                key={option.id}
                htmlFor={inputId}
                className={cn(
                  "flex cursor-pointer items-center gap-3 rounded-lg border border-transparent px-2 py-1.5 text-small",
                  selected && "bg-brand-soft",
                  showCorrect && "bg-success-soft",
                  showWrong && "bg-danger-soft",
                )}
              >
                <input
                  id={inputId}
                  type="radio"
                  name={item.id}
                  value={option.id}
                  className="h-4 w-4 accent-brand-text"
                  checked={selected}
                  disabled={locked || reveal || !onAnswer}
                  onChange={() => onAnswer?.(item.id, option.id)}
                />
                <span>{option.label}</span>
              </label>
            );
          })}
        </div>
      ) : null}
    </fieldset>
  );
}
