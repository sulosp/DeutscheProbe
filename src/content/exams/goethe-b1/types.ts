import type { AudioScript, SpeakerRole } from "@/lib/exam-model";
import type { Skill } from "@/lib/types";

export type GlossaryNote = { term: string; note: string };

export type RfDef = {
  prompt: string;
  correct: "richtig" | "falsch";
  explanation: string;
  glossary?: GlossaryNote[];
};

export type McDef = {
  prompt: string;
  a: string;
  b: string;
  c: string;
  correct: "a" | "b" | "c";
  explanation: string;
  glossary?: GlossaryNote[];
};

export type WhoDef = {
  prompt: string;
  correct: "a" | "b" | "c";
  explanation: string;
};

export type PersonDef = {
  id: string;
  name: string;
  gender: "f" | "m";
  role: SpeakerRole;
  accent?: "de" | "at" | "ch";
};

export type T1Text = {
  situation: string;
  speaker: PersonDef;
  scene?: AudioScript["scene"];
  lines: string[];
  rf: RfDef;
  mc: McDef;
};

export type ScriptLineDef = { speaker: string; text: string };

export type HoerenSet = {
  t1: { example: T1Text; texts: [T1Text, T1Text, T1Text, T1Text, T1Text] };
  t2: { situation: string; speaker: PersonDef; lines: string[]; items: [McDef, McDef, McDef, McDef, McDef] };
  t3: { situation: string; speakers: PersonDef[]; lines: ScriptLineDef[]; items: [RfDef, RfDef, RfDef, RfDef, RfDef, RfDef, RfDef] };
  t4: {
    situation: string;
    speakers: PersonDef[];
    options: [{ id: "a"; label: string }, { id: "b"; label: string }, { id: "c"; label: string }];
    example: WhoDef;
    lines: ScriptLineDef[];
    items: [WhoDef, WhoDef, WhoDef, WhoDef, WhoDef, WhoDef, WhoDef, WhoDef];
  };
};

export type AdDef = { id: string; title: string; body: string };
export type MatchDef = { prompt: string; correct: string; explanation: string };
export type CommentDef = { name: string; body: string; correct: "ja" | "nein"; explanation: string };

export type LesenSet = {
  t1: { title: string; body: string; example: RfDef; items: [RfDef, RfDef, RfDef, RfDef, RfDef, RfDef] };
  t2: {
    a: { title: string; body: string; items: [McDef, McDef, McDef] };
    b: { title: string; body: string; items: [McDef, McDef, McDef] };
  };
  t3: { ads: AdDef[]; example: MatchDef; items: [MatchDef, MatchDef, MatchDef, MatchDef, MatchDef, MatchDef, MatchDef] };
  t4: { question: string; proposal: string; example: CommentDef; comments: [CommentDef, CommentDef, CommentDef, CommentDef, CommentDef, CommentDef, CommentDef] };
  t5: { title: string; body: string; items: [McDef, McDef, McDef, McDef] };
};

export type SchreibenSet = {
  t1: { title: string; situation: string; bullets: [string, string, string]; signals: [string[], string[], string[]]; structureHint: string };
  t2: {
    title: string;
    situation: string;
    post: { author: string; date: string; time: string; text: string };
    signals: [string[], string[], string[], string[]];
  };
  t3: { title: string; situation: string; bullets: string[]; signals: string[][] };
};

export type SprechenSet = {
  t1: { title: string; boxTitle: string; situation: string; prompts: [string, string, string, string]; partnerName: string; opener: string };
  t2: {
    topicA: { id: string; title: string; talk: string[] };
    topicB: { id: string; title: string; talk: string[] };
  };
  t3: { followups: Record<string, string> };
};

export type SetTopics = Record<"hoeren" | "lesen" | "schreiben" | "sprechen", string> & Partial<Record<Skill, string>>;

export type GoetheB1Set = {
  topics: SetTopics;
  hoeren: HoerenSet;
  lesen: LesenSet;
  schreiben: SchreibenSet;
  sprechen: SprechenSet;
};
