import Link from "next/link";
import { cn } from "@/lib/cn";

const MARK_PATHS = [
  "M196.41 238.65L81.53 238.65A81.53 81.53 0 0 1 0 157.12A81.53 81.53 0 0 1 81.53 75.59L61.89 75.59L29.66 18.29L62.18 0L104.70 75.59L61.89 75.59L82.88 112.90L81.53 112.90A44.22 44.22 0 0 0 37.31 157.12A44.22 44.22 0 0 0 81.53 201.33L132.62 201.33L82.88 112.90L125.69 112.90Z",
  "M83.27 8.25L198.15 8.25A81.53 81.53 0 0 1 279.68 89.77A81.53 81.53 0 0 1 198.15 171.30L217.79 171.30L250.02 228.60L217.50 246.89L174.98 171.30L217.79 171.30L196.81 133.99L198.15 133.99A44.22 44.22 0 0 0 242.37 89.77A44.22 44.22 0 0 0 198.15 45.56L147.06 45.56L196.81 133.99L154.00 133.99Z",
];

export function Mark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 279.68 246.89" fill="currentColor" className={cn("h-8 w-auto shrink-0", className)} aria-hidden>
      {MARK_PATHS.map((d) => (
        <path key={d.slice(0, 12)} d={d} />
      ))}
    </svg>
  );
}

export function Logo({ href = "/" }: { href?: string }) {
  return (
    <Link href={href} className="inline-flex shrink-0 items-center gap-2 font-display text-[1.05rem] font-extrabold tracking-tight text-foreground">
      <Mark />
      DeutscheProbe
    </Link>
  );
}
