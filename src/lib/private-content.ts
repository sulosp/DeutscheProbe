import "server-only";

import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import type { AudioManifest } from "@/lib/audio-manifest";
import type { ExamModule, MockExam, Teil } from "@/lib/exam-model";
import type { Skill } from "@/lib/types";

const BUCKET = "exam-audio";
const SIGNED_URL_SECONDS = 60 * 60;

export type PrivateExamSet = {
  n: number;
  trackId: string;
  exam: MockExam;
  audio: AudioManifest;
};

type SetRow = { id: string; n: number; track_id: string; title: string; payload: unknown };
type PartRow = { set_id: string; skill: string; teil: number; payload: unknown };
type AssetRow = { set_id: string; clip_id: string; storage_path: string; kind: string };

let clientMemo: SupabaseClient | null | undefined;

function serviceClient() {
  if (clientMemo !== undefined) return clientMemo;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) {
    clientMemo = null;
    return null;
  }
  clientMemo = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
  return clientMemo;
}

function isExam(value: unknown): value is MockExam {
  if (!value || typeof value !== "object") return false;
  const exam = value as MockExam;
  return typeof exam.id === "string" && typeof exam.trackId === "string" && Array.isArray(exam.modules);
}

function isTeil(value: unknown): value is Teil {
  if (!value || typeof value !== "object") return false;
  const teil = value as Teil;
  return typeof teil.id === "string" && typeof teil.title === "string" && Array.isArray(teil.items);
}

function assemble(row: SetRow, parts: PartRow[]): MockExam | null {
  if (!isExam(row.payload)) return null;
  const exam = structuredClone(row.payload);
  const grouped = new Map<string, Teil[]>();
  const ordered = [...parts].sort((left, right) => left.teil - right.teil);
  for (const part of ordered) {
    if (!isTeil(part.payload)) continue;
    const list = grouped.get(part.skill) ?? [];
    list.push(part.payload);
    grouped.set(part.skill, list);
  }
  if (grouped.size === 0) return exam;
  for (const examModule of exam.modules) {
    const teile = grouped.get(examModule.skill);
    if (teile && teile.length > 0) examModule.teile = teile;
  }
  return exam;
}

async function signedManifest(supabase: SupabaseClient, assets: AssetRow[]): Promise<AudioManifest> {
  const manifest: AudioManifest = { cues: {}, clips: {} };
  if (assets.length === 0) return manifest;
  const paths = assets.map((asset) => asset.storage_path);
  const { data, error } = await supabase.storage.from(BUCKET).createSignedUrls(paths, SIGNED_URL_SECONDS);
  if (error || !data) {
    console.error("Signierte Audio-URLs fehlen.");
    return manifest;
  }
  data.forEach((item, index) => {
    const asset = assets[index];
    if (!asset || !item?.signedUrl) return;
    const ref = { src: item.signedUrl, durationSec: 0 };
    if (asset.kind === "cue") manifest.cues[asset.clip_id] = ref;
    else manifest.clips[asset.clip_id] = ref;
  });
  return manifest;
}

async function loadRows(filter?: { n?: number }) {
  const supabase = serviceClient();
  if (!supabase) return [];
  let query = supabase.from("exam_sets").select("id, n, track_id, title, payload").order("n", { ascending: true });
  if (filter?.n !== undefined) query = query.eq("n", filter.n);
  const { data: sets, error } = await query;
  if (error || !sets) {
    console.error("Private Sätze konnten nicht gelesen werden.");
    return [];
  }
  const rows = sets as SetRow[];
  if (rows.length === 0) return [];
  const ids = rows.map((row) => row.id);
  const [{ data: partData, error: partError }, { data: assetData, error: assetError }] = await Promise.all([
    supabase.from("exam_parts").select("set_id, skill, teil, payload").in("set_id", ids).order("teil", { ascending: true }),
    supabase.from("exam_assets").select("set_id, clip_id, storage_path, kind").in("set_id", ids),
  ]);
  if (partError || assetError) {
    console.error("Private Teile oder Audiodateien konnten nicht gelesen werden.");
    return [];
  }
  const parts = (partData ?? []) as PartRow[];
  const assets = (assetData ?? []) as AssetRow[];
  const loaded: PrivateExamSet[] = [];
  for (const row of rows) {
    const exam = assemble(row, parts.filter((part) => part.set_id === row.id));
    if (!exam) continue;
    const audio = await signedManifest(supabase, assets.filter((asset) => asset.set_id === row.id));
    loaded.push({ n: row.n, trackId: row.track_id, exam, audio });
  }
  return loaded;
}

export async function loadAllPrivateSets() {
  return loadRows();
}

export async function loadPrivateSetsByNumber(n: number) {
  return loadRows({ n });
}

export async function loadPrivateTeil(n: number, skill: Skill, teilNumber: number) {
  const sets = await loadPrivateSetsByNumber(n);
  for (const set of sets) {
    for (const examModule of set.exam.modules) {
      if (examModule.skill !== skill) continue;
      const teil = examModule.teile.find((entry) => entry.number === teilNumber);
      if (teil) return { set, module: examModule, teil };
    }
  }
  return null;
}

export async function loadPrivateTeilById(teilId: string) {
  const sets = await loadAllPrivateSets();
  for (const set of sets) {
    for (const examModule of set.exam.modules as ExamModule[]) {
      const teil = examModule.teile.find((entry) => entry.id === teilId);
      if (teil) return { exam: set.exam, module: examModule, teil, audio: set.audio };
    }
  }
  return null;
}
