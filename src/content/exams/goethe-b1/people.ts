import type { Speaker } from "@/lib/exam-model";
import type { PersonDef } from "@/content/exams/goethe-b1/types";

const FEMALE: { voice: string; accent: "de" | "at" | "ch" }[] = [
  { voice: "de-AT-IngridNeural", accent: "at" },
  { voice: "de-CH-LeniNeural", accent: "ch" },
  { voice: "de-DE-KatjaNeural", accent: "de" },
  { voice: "de-DE-SeraphinaMultilingualNeural", accent: "de" },
  { voice: "de-DE-AmalaNeural", accent: "de" },
];

const MALE: { voice: string; accent: "de" | "at" | "ch" }[] = [
  { voice: "de-AT-JonasNeural", accent: "at" },
  { voice: "de-CH-JanNeural", accent: "ch" },
  { voice: "de-DE-KillianNeural", accent: "de" },
  { voice: "de-DE-FlorianMultilingualNeural", accent: "de" },
  { voice: "de-DE-ChristophNeural", accent: "de" },
];

const RATES = ["-8%", "+0%", "+4%", "-12%", "+2%", "-4%", "+6%"];

/** Assigns a distinct edge-tts voice to every person in one Teil. Narrator and partner stay unused. */
export function bindSpeakers(people: PersonDef[], idPrefix: string): Map<string, Speaker> {
  const used = new Set<string>();
  const map = new Map<string, Speaker>();
  people.forEach((person, index) => {
    if (map.has(person.id)) throw new Error(`Sprecher-Id ${person.id} ist doppelt.`);
    const pool = person.gender === "f" ? FEMALE : MALE;
    const preferred = pool.filter((entry) => !used.has(entry.voice) && (person.accent ?? "de") === entry.accent);
    const fallback = pool.filter((entry) => !used.has(entry.voice));
    const choice = preferred[0] ?? fallback[0];
    if (!choice) throw new Error(`Keine freie Stimme für ${person.name}.`);
    used.add(choice.voice);
    map.set(person.id, {
      id: `${idPrefix}-${person.id}`,
      name: person.name,
      role: person.role,
      gender: person.gender,
      voice: choice.voice,
      rate: RATES[index % RATES.length],
      pitch: person.gender === "f" ? "+0Hz" : "-1Hz",
    });
  });
  return map;
}
