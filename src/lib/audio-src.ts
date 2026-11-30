import type { AudioManifest } from "@/lib/audio-manifest";

const CUE_IDS = new Set(["gong", "repeat", "headphone"]);

/** Public base for exam audio that is not stored in the repo. Empty when unset. */
export function audioBaseUrl() {
  return (process.env.NEXT_PUBLIC_AUDIO_BASE_URL ?? "").trim().replace(/\/$/, "");
}

/**
 * Files already listed in the manifest play from this site.
 * A Goethe-B1 clip that is not in the manifest is loaded from
 * NEXT_PUBLIC_AUDIO_BASE_URL as `{base}/goethe-b1/{clipId}.mp3`.
 * With no base URL, a missing file stays missing and the exam can continue.
 */
export function resolveAudioSrc(manifest: AudioManifest, id: string) {
  const local = manifest.clips[id]?.src ?? manifest.cues[id]?.src ?? "";
  if (local || CUE_IDS.has(id)) return local;
  const base = audioBaseUrl();
  if (base && id.startsWith("gb1-")) return `${base}/goethe-b1/${id}.mp3`;
  return "";
}
