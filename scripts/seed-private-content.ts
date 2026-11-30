import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import { createClient } from "@supabase/supabase-js";
import { assemblePrivateExam, validatePrivateSetFile, type PrivateSetFile } from "../src/lib/private-set-file";

const BUCKET = "exam-audio";

function contentType(file: string) {
  const ext = path.extname(file).toLowerCase();
  if (ext === ".mp3") return "audio/mpeg";
  if (ext === ".m4a" || ext === ".mp4") return "audio/mp4";
  if (ext === ".wav") return "audio/wav";
  if (ext === ".ogg") return "audio/ogg";
  if (ext === ".webm") return "audio/webm";
  return "application/octet-stream";
}

async function jsonFiles(target: string) {
  const stat = await readdir(target).catch(() => null);
  if (!stat) {
    if (target.endsWith(".json")) return [target];
    throw new Error(`Ordner nicht gefunden: ${target}`);
  }
  return stat.filter((name) => name.endsWith(".json")).map((name) => path.join(target, name));
}

async function main() {
  const arg = process.argv[2];
  const target = path.resolve(arg || process.env.PRIVATE_CONTENT_DIR || "private-content");
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) {
    console.error("NEXT_PUBLIC_SUPABASE_URL und SUPABASE_SERVICE_ROLE_KEY werden gebraucht.");
    process.exit(1);
  }
  const files = await jsonFiles(target);
  if (files.length === 0) {
    console.error(`Keine JSON-Dateien in ${target}`);
    process.exit(1);
  }
  const parsed: Array<{ file: PrivateSetFile; dir: string }> = [];
  for (const filePath of files) {
    const raw = JSON.parse(await readFile(filePath, "utf8")) as unknown;
    const errors = validatePrivateSetFile(raw);
    if (errors.length > 0) {
      console.error(`${filePath}\n${errors.map((error) => `  - ${error}`).join("\n")}`);
      process.exit(1);
    }
    parsed.push({ file: raw as PrivateSetFile, dir: path.dirname(filePath) });
  }

  const supabase = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
  for (const entry of parsed) {
    const file = entry.file;
    const exam = assemblePrivateExam(file);
    const { data: existing, error: readError } = await supabase.from("exam_sets").select("id").eq("track_id", file.trackId).eq("n", file.n).maybeSingle();
    if (readError) throw new Error(readError.message);
    let setId = existing?.id as string | undefined;
    if (setId) {
      const { error } = await supabase
        .from("exam_sets")
        .update({ title: file.title, payload: exam, updated_at: new Date().toISOString() })
        .eq("id", setId);
      if (error) throw new Error(error.message);
      const { data: oldAssets } = await supabase.from("exam_assets").select("storage_path").eq("set_id", setId);
      const paths = (oldAssets ?? []).map((asset) => asset.storage_path as string);
      if (paths.length > 0) await supabase.storage.from(BUCKET).remove(paths);
      const { error: deleteParts } = await supabase.from("exam_parts").delete().eq("set_id", setId);
      if (deleteParts) throw new Error(deleteParts.message);
      const { error: deleteAssets } = await supabase.from("exam_assets").delete().eq("set_id", setId);
      if (deleteAssets) throw new Error(deleteAssets.message);
    } else {
      const { data, error } = await supabase
        .from("exam_sets")
        .insert({ n: file.n, track_id: file.trackId, title: file.title, payload: exam })
        .select("id")
        .single();
      if (error || !data) throw new Error(error?.message ?? "Satz konnte nicht angelegt werden.");
      setId = data.id as string;
    }
    if (file.parts.length > 0) {
      const { error } = await supabase.from("exam_parts").insert(
        file.parts.map((part) => ({
          set_id: setId,
          n: file.n,
          skill: part.skill,
          teil: part.teil,
          payload: part.payload,
        })),
      );
      if (error) throw new Error(error.message);
    }
    const audioRows = [];
    for (const audio of file.audio ?? []) {
      const source = path.resolve(entry.dir, audio.file);
      const bytes = await readFile(source);
      const storagePath = `${file.trackId}/set-${file.n}/${audio.clipId}${path.extname(audio.file).toLowerCase()}`;
      const { error } = await supabase.storage.from(BUCKET).upload(storagePath, bytes, {
        contentType: contentType(audio.file),
        upsert: true,
      });
      if (error) throw new Error(error.message);
      audioRows.push({
        set_id: setId,
        clip_id: audio.clipId,
        storage_path: storagePath,
        kind: audio.kind ?? "clip",
        skill: audio.skill ?? null,
        teil: audio.teil ?? null,
      });
    }
    if (audioRows.length > 0) {
      const { error } = await supabase.from("exam_assets").insert(audioRows);
      if (error) throw new Error(error.message);
    }
    console.log(`Satz ${file.n} (${file.trackId}) geschrieben.`);
  }
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : "Import fehlgeschlagen.");
  process.exit(1);
});
