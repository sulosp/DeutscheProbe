"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { SkillBadge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { findTrack, tasksFor } from "@/content";
import { getMockForTrack, teileForSkill, type TaggedTeil } from "@/content/exams";
import { cn } from "@/lib/cn";
import { SKILL_HINT, SKILL_LABEL, isSkill } from "@/lib/skills";
import { useAppState } from "@/lib/storage";

export default function SkillPage() {
  const params = useParams<{ skill: string }>();
  const { profile, attempts } = useAppState();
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
  const b1 = track.id === "goethe-b1";
  const tagged = b1 ? teileForSkill(skill) : [];
  const done = new Set(
    attempts.filter((attempt) => attempt.trackId === track.id && attempt.result.skill === skill).map((attempt) => attempt.result.taskId),
  );
  const mock = b1 ? null : getMockForTrack(track.id);
  const single = mock?.modules.find((module) => module.skill === skill)?.teile ?? [];
  const list = b1 ? [] : tasksFor(profile.exam, profile.level, skill);
  return (
    <div className="space-y-5">
      <div>
        <SkillBadge skill={skill} />
        <h1 className="mt-3 text-h1 font-extrabold">{SKILL_LABEL[skill]}</h1>
        <p className="mt-2 max-w-2xl text-muted">{SKILL_HINT[skill]}</p>
      </div>
      {b1
        ? groupTeile(tagged).map((group) => (
            <Card key={group.number} className="p-5">
              <p className="text-micro font-semibold text-muted">Beispieldaten · Teil {group.number} · 15 Sätze</p>
              <h2 className="mt-2 text-h3 font-semibold">
                Teil {group.number} · {group.title}
              </h2>
              <p className="mt-2 text-small text-muted">{group.instruction}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.teile.map((teil) =>
                  teil.available ? (
                    <Link
                      key={teil.id}
                      href={`/ueben/${skill}/teil/${teil.id}`}
                      className={cn(
                        "inline-flex h-9 items-center rounded-full px-3 text-small font-semibold",
                        done.has(teil.id) ? "bg-brand text-brand-foreground" : "bg-sunken text-foreground hover:bg-brand-soft",
                      )}
                    >
                      Satz {teil.n}
                    </Link>
                  ) : (
                    <span key={teil.id} className="inline-flex h-9 items-center rounded-full bg-sunken px-3 text-small font-semibold text-muted">
                      Satz {teil.n} · in Vorbereitung
                    </span>
                  ),
                )}
              </div>
            </Card>
          ))
        : null}
      {single.map((teil) => (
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

function groupTeile(teile: TaggedTeil[]) {
  const groups = new Map<number, TaggedTeil[]>();
  for (const teil of teile) {
    const list = groups.get(teil.number) ?? [];
    list.push(teil);
    groups.set(teil.number, list);
  }
  return [...groups.entries()]
    .sort((left, right) => left[0] - right[0])
    .map(([number, entries]) => ({
      number,
      title: entries[0]?.title ?? "",
      instruction: entries[0]?.instruction ?? "",
      teile: entries.sort((left, right) => left.n - right.n),
    }));
}
