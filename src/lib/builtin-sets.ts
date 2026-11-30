/** Built-in Modellsätze and the older Aufgabenkatalog stay in the repo, but stay hidden unless this is exactly "true". */
export function showBuiltinSets() {
  return process.env.NEXT_PUBLIC_SHOW_BUILTIN_SETS === "true";
}
