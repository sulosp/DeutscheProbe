import "server-only";

export async function serverGetTask(id: string) {
  if (process.env.NEXT_PUBLIC_SHOW_BUILTIN_SETS !== "true") return null;
  const { getTask } = await import("@/content/tasks-live");
  return getTask(id);
}

export async function serverFindTeil(teilId: string) {
  if (process.env.NEXT_PUBLIC_SHOW_BUILTIN_SETS !== "true") return null;
  const { findTeil } = await import("@/content/exams/builtin");
  return findTeil(teilId);
}

export async function serverBuiltinCatalog() {
  if (process.env.NEXT_PUBLIC_SHOW_BUILTIN_SETS !== "true") return { exams: [], tasks: [] };
  const [{ mocks }, { tasks }] = await Promise.all([import("@/content/exams/builtin"), import("@/content/tasks-live")]);
  return { exams: mocks, tasks };
}
