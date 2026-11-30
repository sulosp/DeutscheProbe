import type { AudioManifest } from "@/lib/audio-manifest";

const CUE_IDS = new Set(["gong", "repeat", "headphone"]);

/** Public base for exam audio that is not stored in the repo. Empty when unset. */
export function audioBaseUrl() {
  return (process.env.NEXT_PUBLIC_AUDIO_BASE_URL ?? "").trim().replace(/\/$/, "");
}

/**
 * Cues stay on this site. Goethe-B1 exam clips are served from NEXT_PUBLIC_AUDIO_BASE_URL
 * as `{base}/goethe-b1/{clipId}.mp3`. Without that variable the player shows a missing file
 * and the exam can continue. Recordings already in /audio/goethe-b1 stay in the repo.
 */
export function resolveAudioSrc(manifest: AudioManifest, id: string) {
  const local = manifest.clips[id]?.src ?? manifest.cues[id]?.src ?? "";
  if (CUE_IDS.has(id) || local.startsWith("/audio/cues/")) return local;
  if (id.startsWith("gb1-")) {
    const base = audioBaseUrl();
    if (!base) return "";
    return `${base}/goethe-b1/${id}.mp3`;
  }
  if (local.startsWith("http://") || local.startsWith("https://")) return local;
  return local;
}
