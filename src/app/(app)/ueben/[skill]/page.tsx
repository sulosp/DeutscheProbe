"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import { SkillBadge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { findTrack, tasksFor } from "@/content";
import { getMockForTrack } from "@/content/exams";
import { percentOf } from "@/lib/format";
import { groupTeile, teileForSkill } from "@/lib/sets-adapter";
import { SKILL_HINT, SKILL_LABEL, isSkill } from "@/lib/skills";
import { useAppState } from "@/lib/storage";
import { cn } from "@/lib/cn";

export default function SkillPage() {
  const params = useParams<{ skill: string }>();
  const { profile, attempts } = useAppState();
  const [openOnly, setOpenOnly] = useState(false);
  if (!profile) return null;
  const skill = params.skill;
  if (!isSkill(skill)) {
    return <p className="text-muted">Diese Fertigkeit gibt es nicht.</p>;
  }
  const track = findTrack(profile.exam, profile.level);
  if (!track.skills.includes(skill)) {
    return (
      <Card className="p-5">
        <h1 className="text-h2 font-extrabold">{SKILL_LABEL[skill]}</h1>
        <p className="mt-2 text-muted">In {track.title} ist diese Fertigkeit kein eigener Prüfungsteil.</p>
        <Button href="/uebersicht" className="mt-4">
          Zur Übersicht
        </Button>
      </Card>
    );
  }

  if (track.id === "goethe-b1") {
    const groups = groupTeile(teileForSkill(skill));
    const latest = new Map<string, number>();
    for (const attempt of [...attempts].sort((a, b) => a.createdAt.localeCompare(b.createdAt))) {
      if (attempt.result.skill !== skill) continue;
      latest.set(attempt.result.taskId, percentOf(attempt.result.feedback.score, attempt.result.feedback.maxScore));
    }
    const total = groups.reduce((sum, group) => sum + group.items.length, 0);
    const done = groups.reduce((sum, group) => sum + group.items.filter((item) => latest.has(item.id)).length, 0);
    return (
      <div className="space-y-5">
        <div>
          <SkillBadge skill={skill} />
          <h1 className="mt-3 text-h1 font-extrabold">{SKILL_LABEL[skill]}</h1>
          <p className="mt-2 max-w-2xl text-muted">{SKILL_HINT[skill]}</p>
          <p className="mt-3 text-small font-semibold">
            {done} von {total} erledigt
          </p>
          <button
            type="button"
            onClick={() => setOpenOnly((value) => !value)}
            className={cn("mt-3 rounded-full px-3 py-1 text-small font-semibold", openOnly ? "bg-brand text-brand-foreground" : "bg-sunken")}
          >
            Nur offene
          </button>
        </div>
        {groups.map((group) => {
          const groupDone = group.items.filter((item) => latest.has(item.id)).length;
          const chips = openOnly ? group.items.filter((item) => !latest.has(item.id)) : group.items;
          return (
            <Card key={group.number} className="space-y-3 p-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="text-h3 font-semibold">
                  Teil {group.number} · {group.title} ({group.items.length})
                </h2>
                <p className="text-small text-muted">
                  {groupDone} von {group.items.length} erledigt
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {chips.map((item) => {
                  const score = latest.get(item.id);
                  const label = `Satz ${item.n}${score !== undefined ? ` · ${score} %` : ""}`;
                  if (!item.available) {
                    return (
                      <span key={item.id} aria-disabled="true" className="cursor-default rounded-full bg-sunken px-3 py-1 text-small font-semibold text-muted">
                        Satz {item.n} · in Vorbereitung
                      </span>
                    );
                  }
                  return (
                    <Button key={item.id} href={`/ueben/${skill}/teil/${item.id}`} variant={score !== undefined ? "soft" : "secondary"} size="sm">
                      {label}
                    </Button>
                  );
                })}
              </div>
            </Card>
          );
        })}
      </div>
    );
  }

  const list = tasksFor(profile.exam, profile.level, skill);
  const mock = getMockForTrack(track.id);
  const teile = mock?.modules.find((module) => module.skill === skill)?.teile ?? [];
  return (
    <div className="space-y-5">
      <div>
        <SkillBadge skill={skill} />
        <h1 className="mt-3 text-h1 font-extrabold">{SKILL_LABEL[skill]}</h1>
        <p className="mt-2 max-w-2xl text-muted">{SKILL_HINT[skill]}</p>
      </div>
      {teile.map((teil) => (
        <Card key={teil.id} className="p-5">
          <p className="text-micro font-semibold text-muted">
            Beispieldaten · {mock?.title} · Teil {teil.number}
          </p>
          <h2 className="mt-2 text-h3 font-semibold">{teil.title}</h2>
          <p className="mt-2 text-small text-muted">{teil.instruction}</p>
          <Button href={`/ueben/${skill}/teil/${teil.id}`} className="mt-4">
            Teil üben
          </Button>
        </Card>
      ))}
      {list.map((task) => (
        <Card key={task.id} className="p-5">
          <p className="text-micro font-semibold text-muted">Beispieldaten · {task.teil}</p>
          <h2 className="mt-2 text-h3 font-bold">{task.title}</h2>
          <p className="mt-2 text-small text-muted">{task.intro}</p>
          <Button href={`/ueben/${skill}/${task.id}`} className="mt-4">
            Aufgabe öffnen
          </Button>
        </Card>
      ))}
    </div>
  );
}
