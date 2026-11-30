import { NextResponse, type NextRequest } from "next/server";
import { loadPrivateSetsByNumber } from "@/lib/private-content";
import { GATE_COOKIE, verifyGateToken } from "@/lib/site-gate";

export const dynamic = "force-dynamic";

const robots = { "X-Robots-Tag": "noindex, nofollow", "Cache-Control": "no-store" };

export async function GET(request: NextRequest, context: { params: Promise<{ n: string }> }) {
  const ok = await verifyGateToken(request.cookies.get(GATE_COOKIE)?.value);
  if (!ok) return NextResponse.json({ error: "Zugang erforderlich." }, { status: 401, headers: robots });
  const { n: raw } = await context.params;
  if (!/^[1-9]\d{0,3}$/.test(raw)) {
    return NextResponse.json({ error: "Kein privater Satz." }, { status: 404, headers: robots });
  }
  const sets = await loadPrivateSetsByNumber(Number(raw));
  if (sets.length === 0) return NextResponse.json({ error: "Kein privater Satz." }, { status: 404, headers: robots });
  return NextResponse.json({ n: Number(raw), sets }, { headers: robots });
}
