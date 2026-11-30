"use client";

import { useParams } from "next/navigation";
import { EmptyExams } from "@/components/empty-exams";
import { PracticeTeil } from "@/components/full-exam/practice";
import { usePrivateCatalog } from "@/components/private-exams";

export default function TeilPracticePage() {
  const params = useParams<{ skill: string; teilId: string }>();
  const catalog = usePrivateCatalog();
  if (!catalog.ready) return <p className="text-muted">Prüfungen werden geladen …</p>;
  const found = catalog.teilById(params.teilId);
  if (!found || found.module.skill !== params.skill) return <EmptyExams title="Dieser Teil ist nicht importiert" />;
  return <PracticeTeil module={found.module} teil={found.teil} />;
}
