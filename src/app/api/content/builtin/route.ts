import { NextResponse, type NextRequest } from "next/server";
import { serverBuiltinCatalog } from "@/lib/server-builtin";
import { GATE_COOKIE, verifyGateToken } from "@/lib/site-gate";

export const dynamic = "force-dynamic";

const robots = { "X-Robots-Tag": "noindex, nofollow", "Cache-Control": "no-store" };

export async function GET(request: NextRequest) {
  const ok = await verifyGateToken(request.cookies.get(GATE_COOKIE)?.value);
  if (!ok) return NextResponse.json({ error: "Zugang erforderlich." }, { status: 401, headers: robots });
  const catalog = await serverBuiltinCatalog();
  return NextResponse.json(catalog, { headers: robots });
}
