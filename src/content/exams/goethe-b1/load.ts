import { buildGoetheB1Mock } from "@/content/exams/goethe-b1/build";
import type { GoetheB1Set } from "@/content/exams/goethe-b1/types";
import { validateGoetheB1 } from "@/content/exams/validate";
import type { MockExam } from "@/lib/exam-model";

const cache = new Map<number, Promise<MockExam | null>>();

const loaders: Record<number, () => Promise<{ goetheB1Set: GoetheB1Set }>> = {
  2: () => import("./sets/s02"),
  3: () => import("./sets/s03"),
  4: () => import("./sets/s04"),
  5: () => import("./sets/s05"),
  6: () => import("./sets/s06"),
  7: () => import("./sets/s07"),
  8: () => import("./sets/s08"),
  9: () => import("./sets/s09"),
  10: () => import("./sets/s10"),
  11: () => import("./sets/s11"),
  12: () => import("./sets/s12"),
  13: () => import("./sets/s13"),
  14: () => import("./sets/s14"),
  15: () => import("./sets/s15"),
};

function remember(setNumber: number, pending: Promise<MockExam | null>) {
  cache.set(setNumber, pending);
  return pending.catch((error: unknown) => {
    cache.delete(setNumber);
    throw error;
  });
}

/**
 * Loads one Goethe-B1 model set on demand.
 * Sets without texts resolve to null so the screens can show "in Vorbereitung".
 */
export function loadGoetheB1Mock(setNumber: number): Promise<MockExam | null> {
  const cached = cache.get(setNumber);
  if (cached) return cached;
  if (setNumber === 1) {
    return remember(
      1,
      import("./mock-1").then((mod) => ({ ...mod.goetheB1Mock, setNumber: 1 })),
    );
  }
  const loader = loaders[setNumber];
  if (!loader) return Promise.resolve(null);
  return remember(
    setNumber,
    loader().then((mod) => {
      const exam = buildGoetheB1Mock(setNumber, mod.goetheB1Set);
      const problems = validateGoetheB1(exam);
      if (problems.length > 0) throw new Error(problems.join("\n"));
      return exam;
    }),
  );
}

export async function loadAllGoetheB1Mocks() {
  const exams = await Promise.all(Array.from({ length: 15 }, (_, index) => loadGoetheB1Mock(index + 1)));
  return exams.filter((exam): exam is MockExam => exam !== null);
}
