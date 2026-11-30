import { NextResponse, type NextRequest } from "next/server";
import { GATE_COOKIE, gateCookieOptions } from "@/lib/site-gate";

export const dynamic = "force-dynamic";

function cleared(request: NextRequest) {
  const response = NextResponse.redirect(new URL("/zugang", request.url), 303);
  response.cookies.set(GATE_COOKIE, "", { ...gateCookieOptions(), maxAge: 0 });
  response.headers.set("X-Robots-Tag", "noindex, nofollow");
  response.headers.set("Cache-Control", "no-store");
  return response;
}

export async function GET(request: NextRequest) {
  return cleared(request);
}

export async function POST(request: NextRequest) {
  return cleared(request);
}
