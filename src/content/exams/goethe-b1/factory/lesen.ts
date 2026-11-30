import { JN_OPTIONS, RF_OPTIONS, type Item, type Teil } from "@/lib/exam-model";
import { setPrefix, teilId } from "@/content/exams/goethe-b1/ids";
import { TEIL_META } from "@/content/exams/goethe-b1/meta";
import type { CommentDef, LesenSet, MatchDef, McDef, RfDef } from "@/content/exams/goethe-b1/types";

function rfItem(id: string, number: number, def: RfDef, stimulusId?: string): Item {
  return {
    id,
    number,
    type: "rf",
    prompt: def.prompt,
    options: RF_OPTIONS,
    correct: def.correct,
    points: 1,
    explanation: def.explanation,
    glossary: def.glossary,
    stimulusId,
  };
}

function mcItem(id: string, number: number, def: McDef, stimulusId?: string): Item {
  return {
    id,
    number,
    type: "mc3",
    prompt: def.prompt,
    options: [
      { id: "a", label: def.a },
      { id: "b", label: def.b },
      { id: "c", label: def.c },
    ],
    correct: def.correct,
    points: 1,
    explanation: def.explanation,
    glossary: def.glossary,
    stimulusId,
  };
}

function matchItem(id: string, number: number, def: MatchDef): Item {
  return { id, number, type: "match", prompt: def.prompt, correct: def.correct, points: 1, explanation: def.explanation };
}

function commentItem(id: string, number: number, def: CommentDef, stimulusId: string): Item {
  return {
    id,
    number,
    type: "jn",
    prompt: `Ist ${def.name} für den Vorschlag?`,
    options: JN_OPTIONS,
    correct: def.correct,
    points: 1,
    explanation: def.explanation,
    stimulusId,
  };
}

export function buildLesen(setNumber: number, set: LesenSet): Teil[] {
  const prefix = setPrefix(setNumber);
  const meta = TEIL_META.lesen;
  const blogId = `${prefix}-l1-blog`;
  const articleA = `${prefix}-l2-a`;
  const articleB = `${prefix}-l2-b`;
  const proposalId = `${prefix}-l4-vorschlag`;

  const ads = set.t3.ads.map((ad) => ({
    kind: "text" as const,
    id: `${prefix}-l3-${ad.id}`,
    title: `${ad.id} · ${ad.title}`,
    body: ad.body,
    genre: "ad" as const,
  }));

  const comments = set.t4.comments.map((comment, index) => ({
    kind: "text" as const,
    id: `${prefix}-l4-${20 + index}`,
    title: `${20 + index} · ${comment.name}`,
    body: comment.body,
    genre: "comment" as const,
  }));

  return [
    {
      id: teilId(setNumber, "lesen", 1),
      number: 1,
      title: meta[0].title,
      suggestedMinutes: 10,
      maxRaw: 6,
      instruction: meta[0].instruction,
      stimuli: [{ kind: "text", id: blogId, title: set.t1.title, body: set.t1.body, genre: "blog" }],
      example: { ...rfItem(`${prefix}-l-bsp-1`, 0, set.t1.example, blogId) },
      items: set.t1.items.map((item, index) => rfItem(`${prefix}-l-${index + 1}`, index + 1, item, blogId)),
    },
    {
      id: teilId(setNumber, "lesen", 2),
      number: 2,
      title: meta[1].title,
      suggestedMinutes: 20,
      maxRaw: 6,
      instruction: meta[1].instruction,
      stimuli: [
        { kind: "text", id: articleA, title: set.t2.a.title, body: set.t2.a.body, genre: "article" },
        { kind: "text", id: articleB, title: set.t2.b.title, body: set.t2.b.body, genre: "article" },
      ],
      items: [
        ...set.t2.a.items.map((item, index) => mcItem(`${prefix}-l-${7 + index}`, 7 + index, item, articleA)),
        ...set.t2.b.items.map((item, index) => mcItem(`${prefix}-l-${10 + index}`, 10 + index, item, articleB)),
      ],
    },
    {
      id: teilId(setNumber, "lesen", 3),
      number: 3,
      title: meta[2].title,
      suggestedMinutes: 10,
      maxRaw: 7,
      instruction: meta[2].instruction,
      allowNone: true,
      noneLabel: "0 – keine passende Anzeige",
      options: set.t3.ads.map((ad) => ({ id: ad.id, label: `${ad.id} · ${ad.title}` })),
      stimuli: ads,
      example: matchItem(`${prefix}-l-bsp-3`, 0, set.t3.example),
      items: set.t3.items.map((item, index) => matchItem(`${prefix}-l-${13 + index}`, 13 + index, item)),
    },
    {
      id: teilId(setNumber, "lesen", 4),
      number: 4,
      title: meta[3].title,
      suggestedMinutes: 15,
      maxRaw: 7,
      instruction: `${meta[3].instruction} ${set.t4.question}`,
      stimuli: [{ kind: "text", id: proposalId, title: "Vorschlag", body: set.t4.proposal, genre: "forum" }, ...comments],
      example: commentItem(`${prefix}-l-bsp-4`, 0, set.t4.example, proposalId),
      items: set.t4.comments.map((comment, index) => commentItem(`${prefix}-l-${20 + index}`, 20 + index, comment, comments[index].id)),
    },
    {
      id: teilId(setNumber, "lesen", 5),
      number: 5,
      title: meta[4].title,
      suggestedMinutes: 10,
      maxRaw: 4,
      instruction: meta[4].instruction,
      stimuli: [{ kind: "text", id: `${prefix}-l5-rules`, title: set.t5.title, body: set.t5.body, genre: "rules" }],
      items: set.t5.items.map((item, index) => mcItem(`${prefix}-l-${27 + index}`, 27 + index, item, `${prefix}-l5-rules`)),
    },
  ];
}
