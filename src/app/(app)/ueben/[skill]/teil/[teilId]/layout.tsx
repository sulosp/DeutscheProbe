import type { Metadata } from "next";
import { findTeilListing } from "@/content/exams";
import { clipDescription, privatePage } from "@/lib/seo";

type Props = { params: Promise<{ skill: string; teilId: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { skill, teilId } = await params;
  const found = findTeilListing(teilId);
  const matches = found && found.skill === skill;
  const title = matches ? `Goethe ${found.trackId.endsWith("b1") ? "B1" : found.trackId} · Satz ${found.setNumber} · Teil ${found.number}: ${found.title}` : "Übungsteil";
  const description = matches ? clipDescription(found.instruction || `Teil ${found.number}.`) : "Diesen Teil gibt es in DeutscheProbe nicht.";
  return privatePage({
    title,
    description,
    path: `/ueben/${encodeURIComponent(skill)}/teil/${encodeURIComponent(teilId)}`,
  });
}

export default function TeilLayout({ children }: { children: React.ReactNode }) {
  return children;
}
