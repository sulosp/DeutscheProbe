import { NextResponse, type NextRequest } from "next/server";
import { loadAllPrivateSets } from "@/lib/private-content";
import { GATE_COOKIE, verifyGateToken } from "@/lib/site-gate";

export const dynamic = "force-dynamic";

const robots = { "X-Robots-Tag": "noindex, nofollow", "Cache-Control": "no-store" };

export async function GET(request: NextRequest) {
  const ok = await verifyGateToken(request.cookies.get(GATE_COOKIE)?.value);
  if (!ok) return NextResponse.json({ error: "Zugang erforderlich." }, { status: 401, headers: robots });
  const sets = await loadAllPrivateSets();
  return NextResponse.json({ sets }, { headers: robots });
}
