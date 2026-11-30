"use client";

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { installBuiltinTasks } from "@/content";
import { audioManifest } from "@/content/exams/manifest-data";
import type { AudioManifest } from "@/lib/audio-manifest";
import { showBuiltinSets } from "@/lib/builtin-sets";
import { examsToShow, findInExams, partsForSkill } from "@/lib/exam-catalog";
import type { MockExam } from "@/lib/exam-model";
import type { Skill, Task } from "@/lib/types";

export type RemoteSet = { n: number; trackId: string; exam: MockExam; audio: AudioManifest };

type Catalog = {
  ready: boolean;
  sets: RemoteSet[];
  builtin: MockExam[];
};

const CatalogContext = createContext<Catalog>({ ready: false, sets: [], builtin: [] });

async function readJson<T>(response: Response, fallback: T): Promise<T> {
  if (!response.ok) return fallback;
  return (await response.json()) as T;
}

export function PrivateExamProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [catalog, setCatalog] = useState<Catalog>({ ready: false, sets: [], builtin: [] });

  useEffect(() => {
    if (pathname === "/zugang") {
      installBuiltinTasks([]);
      setCatalog({ ready: true, sets: [], builtin: [] });
      return;
    }
    let cancelled = false;
    const setsPromise = fetch("/api/content/sets", { headers: { accept: "application/json" } }).then((response) =>
      readJson<{ sets?: RemoteSet[] }>(response, { sets: [] }),
    );
    const builtinPromise =
      process.env.NEXT_PUBLIC_SHOW_BUILTIN_SETS === "true"
        ? fetch("/api/content/builtin", { headers: { accept: "application/json" } }).then((response) =>
            readJson<{ exams?: MockExam[]; tasks?: Task[] }>(response, { exams: [], tasks: [] }),
          )
        : Promise.resolve({ exams: [] as MockExam[], tasks: [] as Task[] });
    void Promise.all([setsPromise, builtinPromise])
      .then(([setsBody, builtinBody]) => {
        if (cancelled) return;
        installBuiltinTasks(builtinBody.tasks ?? []);
        setCatalog({
          ready: true,
          sets: Array.isArray(setsBody.sets) ? setsBody.sets : [],
          builtin: Array.isArray(builtinBody.exams) ? builtinBody.exams : [],
        });
      })
      .catch(() => {
        if (cancelled) return;
        installBuiltinTasks([]);
        setCatalog({ ready: true, sets: [], builtin: [] });
      });
    return () => {
      cancelled = true;
    };
  }, [pathname]);

  return <CatalogContext.Provider value={catalog}>{children}</CatalogContext.Provider>;
}

export function usePrivateCatalog() {
  const catalog = useContext(CatalogContext);
  const audio = useMemo(() => {
    const merged: AudioManifest = { cues: {}, clips: {} };
    for (const set of catalog.sets) {
      Object.assign(merged.cues, set.audio?.cues ?? {});
      Object.assign(merged.clips, set.audio?.clips ?? {});
    }
    return merged;
  }, [catalog.sets]);
  const exams = useMemo(() => catalog.sets.map((set) => set.exam), [catalog.sets]);

  return {
    ready: catalog.ready,
    sets: catalog.sets,
    examsFor(trackId: string) {
      return examsToShow(exams, trackId, catalog.builtin);
    },
    partsFor(trackId: string, skill: Skill) {
      return partsForSkill(examsToShow(exams, trackId, catalog.builtin), skill);
    },
    examById(id: string) {
      return exams.find((exam) => exam.id === id) ?? catalog.builtin.find((exam) => exam.id === id) ?? null;
    },
    teilById(teilId: string) {
      return findInExams([...exams, ...catalog.builtin], teilId);
    },
    audio,
  };
}

export function usePlaybackManifest(): AudioManifest {
  const { audio } = usePrivateCatalog();
  return useMemo(() => {
    if (!showBuiltinSets()) return { cues: { ...audioManifest.cues, ...audio.cues }, clips: { ...audio.clips } };
    return { cues: { ...audioManifest.cues, ...audio.cues }, clips: { ...audioManifest.clips, ...audio.clips } };
  }, [audio]);
}
