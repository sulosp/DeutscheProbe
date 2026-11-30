"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { BrowserText, ExamShell } from "@/components/exam-shell/shell";
import { ExamQuestions } from "@/components/exam-shell/questions";
import { HoerenStage } from "@/components/exam-shell/hoeren-stage";
import { hoerenTiming, overviewCards, playPhrase, workMinutes, writingExtras } from "@/components/exam-shell/fields";
import { Stimuli } from "@/components/full-exam/items";
import { SpeakingSheet } from "@/components/full-exam/productive";
import { OralRoom } from "@/components/full-exam/oral-room";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { wordCount } from "@/lib/format";
import { emptySpeaking, type SpeakingDraft } from "@/lib/full-exam-session";
import type { ExamModule, Teil } from "@/lib/exam-model";
import { assessSpeakingTask, assessWritingTask, scoreObjectiveTeil } from "@/lib/scoring-rules";
import type { Feedback } from "@/lib/types";

export function PracticeTeil({ module, teil }: { module: ExamModule; teil: Teil }) {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [text, setText] = useState("");
  const [speaking, setSpeaking] = useState<SpeakingDraft>(emptySpeaking());
  const [topic, setTopic] = useState("");
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [pending, setPending] = useState(false);
  const router = useRouter();
  const teilIndex = module.teile.findIndex((entry) => entry.id === teil.id);
  const objective = !teil.writing && !teil.speaking;

  async function submit() {
    if (teil.writing) {
      const mock = assessWritingTask(teil.writing, text);
      setFeedback(mock);
      setPending(true);
      try {
        const response = await fetch("/api/feedback", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ mockId: "goethe-b1-mock-1", teilId: teil.id, text, notes: "", checklist: [], durationSec: 0 }),
        });
        const next = (await response.json()) as Feedback;
        if (next && typeof next.score === "number") setFeedback(next);
      } catch {
        setFeedback(mock);
      } finally {
        setPending(false);
      }
      return;
    }
    if (teil.speaking) {
      const mock = assessSpeakingTask(teil.speaking, speaking);
      setFeedback(mock);
      setPending(true);
      try {
        const response = await fetch("/api/feedback", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            mockId: "goethe-b1-mock-1",
            teilId: teil.id,
            text: "",
            notes: speaking.notes,
            checklist: speaking.checklist,
            durationSec: speaking.durationSec,
          }),
        });
        const next = (await response.json()) as Feedback;
        if (next && typeof next.score === "number") setFeedback(next);
      } catch {
        setFeedback(mock);
      } finally {
        setPending(false);
      }
      return;
    }
    setFeedback(scoreObjectiveTeil(teil, answers));
  }

  const firstClip = teil.stimuli.find((stimulus) => stimulus.kind === "audio");
  const timing = hoerenTiming(teil, firstClip && firstClip.kind === "audio" ? firstClip.audio : null);
  const writing = teil.writing ? writingExtras(teil.writing) : null;
  const instruction =
    module.skill === "hoeren"
      ? `${teil.instruction} Der Text läuft ${playPhrase(timing.playCount)}. Zuerst haben Sie ${Math.round(timing.readingSeconds)} Sekunden Zeit, die Aufgaben zu lesen.`
      : teil.instruction;
  const texts = teil.stimuli.filter((stimulus) => stimulus.kind === "text");

  function jump(_cardId: string, taskId: string) {
    document.getElementById(`aufgabe-${taskId}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  const actions = !feedback ? (
    <Button onClick={() => void submit()}>Abgeben</Button>
  ) : (
    <Button
      variant="secondary"
      onClick={() => {
        setFeedback(null);
        setAnswers({});
      }}
    >
      Nochmal versuchen
    </Button>
  );

  return (
    <ExamShell
      title={`${module.title} ${teil.number}`}
      instruction={instruction}
      workMinutes={workMinutes(teil, module)}
      page={teil.number}
      total={module.teile.length}
      onPrev={teilIndex > 0 ? () => router.push(`/ueben/${module.skill}/teil/${module.teile[teilIndex - 1].id}`) : undefined}
      onNext={teilIndex >= 0 && teilIndex < module.teile.length - 1 ? () => router.push(`/ueben/${module.skill}/teil/${module.teile[teilIndex + 1].id}`) : undefined}
      cards={overviewCards(module, answers, teil.id, { [teil.id]: text })}
      onJump={jump}
      stimulus={
        module.skill === "hoeren" ? (
          <HoerenStage teil={teil} />
        ) : teil.speaking ? (
          <SpeakingSheet teil={teil} topicId={topic} onTopic={setTopic} />
        ) : writing ? (
          <div className="space-y-3 text-small">
            <p className="italic">{writing.situation}</p>
            {writing.post ? (
              <p>
                {writing.post.author}, {writing.post.date}, {writing.post.time}: {writing.post.text}
              </p>
            ) : null}
            {(writing.showBullets ?? true) && writing.bullets.length > 0 ? (
              <ul className="list-disc space-y-1 pl-5">
                {writing.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            ) : null}
            <p>{teil.instruction}</p>
          </div>
        ) : texts.length > 0 ? (
          <div className="space-y-3">
            {texts.map((stimulus) => (stimulus.kind === "text" ? <BrowserText key={stimulus.id} title={stimulus.title} body={stimulus.body} /> : null))}
          </div>
        ) : (
          <Stimuli teil={teil} />
        )
      }
      questions={
        writing ? (
          <div className="flex h-full flex-col">
            <h2 className="font-bold">1. Schreiben Sie Ihren Text in dieses Feld.</h2>
            <textarea
              value={text}
              onChange={(event) => setText(event.target.value)}
              aria-label="Ihren Text schreiben"
              className="mt-3 min-h-[24rem] w-full flex-1 rounded-xl border border-border bg-raised p-3 outline-none focus-visible:ring-2 focus-visible:ring-brand-text"
            />
            <p className="mt-2 text-small font-semibold">Wortanzahl: {wordCount(text)}</p>
          </div>
        ) : teil.speaking ? (
          <OralRoom teil={teil} draft={speaking} onDraft={setSpeaking} secondsLeft={null} audioScope="uebung" />
        ) : (
          <ExamQuestions
            teil={teil}
            answers={answers}
            onAnswer={feedback ? undefined : (itemId, optionId) => setAnswers((current) => ({ ...current, [itemId]: optionId }))}
            reveal={Boolean(feedback)}
            locked={Boolean(feedback)}
          />
        )
      }
      footer={
        <div className="space-y-3">
          {feedback && !objective ? (
            <Card className="space-y-2 p-4">
              <h2 className="text-h3 font-semibold">
                {feedback.score} / {feedback.maxScore}
              </h2>
              <p className="text-small text-muted">
                {feedback.summary}
                {pending ? " Die Einschätzung wird noch abgeglichen." : ""}
                {feedback.source === "gemini" ? " Einschätzung mit Gemini." : " Demo-Einschätzung."}
              </p>
            </Card>
          ) : null}
          {actions}
        </div>
      }
    />
  );
}
