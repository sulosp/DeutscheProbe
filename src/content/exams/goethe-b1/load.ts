import type { MockExam } from "@/lib/exam-model";

const cache = new Map<number, Promise<MockExam | null>>();

/**
 * Loads one Goethe-B1 model set on demand.
 * Only sets that already have content resolve. The others resolve to null
 * so the screens can show "in Vorbereitung".
 */
export function loadGoetheB1Mock(setNumber: number): Promise<MockExam | null> {
  if (setNumber !== 1) return Promise.resolve(null);
  const cached = cache.get(setNumber);
  if (cached) return cached;
  const pending = import("./mock-1")
    .then((mod) => ({ ...mod.goetheB1Mock, setNumber: 1 }))
    .catch((error: unknown) => {
      cache.delete(setNumber);
      throw error;
    });
  cache.set(setNumber, pending);
  return pending;
}

export async function loadAllGoetheB1Mocks() {
  const exam = await loadGoetheB1Mock(1);
  return exam ? [exam] : [];
}
