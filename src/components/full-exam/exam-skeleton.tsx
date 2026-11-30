export function ExamSkeleton({ label = "Satz wird geladen …" }: { label?: string }) {
  return (
    <div data-skeleton="exam" className="space-y-4" aria-busy="true" aria-live="polite">
      <p className="text-small text-muted">{label}</p>
      <div className="h-8 w-56 animate-pulse rounded-full bg-sunken" />
      <div className="h-24 animate-pulse rounded-2xl bg-sunken" />
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="h-28 animate-pulse rounded-2xl bg-sunken" />
        <div className="h-28 animate-pulse rounded-2xl bg-sunken" />
      </div>
      <div className="h-40 animate-pulse rounded-2xl bg-sunken" />
    </div>
  );
}
