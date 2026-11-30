import { NextResponse, type NextRequest } from "next/server";
import { safeNextPath } from "@/lib/safe-next";
import { GATE_COOKIE, gateCookieOptions, passwordMatches, signGateToken, warnIfGateClosed } from "@/lib/site-gate";

export const dynamic = "force-dynamic";

const WINDOW_MS = 15 * 60 * 1000;
const MAX_FAILURES = 8;
const FAIL_DELAY_MS = 800;

type Bucket = { count: number; reset: number };
const buckets = new Map<string, Bucket>();

function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function clientKey(request: NextRequest) {
  const forwarded = request.headers.get("x-forwarded-for");
  const ip = forwarded?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "unknown";
  return ip.slice(0, 80);
}

function limited(key: string) {
  const bucket = buckets.get(key);
  if (!bucket || bucket.reset <= Date.now()) return false;
  return bucket.count >= MAX_FAILURES;
}

function recordFailure(key: string) {
  const now = Date.now();
  const bucket = buckets.get(key);
  if (!bucket || bucket.reset <= now) {
    buckets.set(key, { count: 1, reset: now + WINDOW_MS });
  } else {
    bucket.count += 1;
  }
  if (buckets.size > 2000) {
    for (const [entry, value] of buckets) {
      if (value.reset <= now) buckets.delete(entry);
    }
  }
}

function nextPath(raw: string) {
  const next = safeNextPath(raw);
  if (next === "/zugang" || next.startsWith("/zugang?") || next.startsWith("/api/")) return "/uebersicht";
  return next;
}

function back(request: NextRequest, next: string, code: string) {
  const url = new URL("/zugang", request.url);
  url.searchParams.set("next", next);
  url.searchParams.set("fehler", code);
  const response = NextResponse.redirect(url, 303);
  response.headers.set("X-Robots-Tag", "noindex, nofollow");
  response.headers.set("Cache-Control", "no-store");
  return response;
}

export async function POST(request: NextRequest) {
  warnIfGateClosed();
  const form = await request.formData().catch(() => null);
  const password = String(form?.get("password") ?? "");
  const next = nextPath(String(form?.get("next") ?? ""));
  const key = clientKey(request);

  if (!process.env.SITE_PASSWORD) {
    await wait(FAIL_DELAY_MS);
    return back(request, next, "zu");
  }
  if (limited(key)) {
    await wait(FAIL_DELAY_MS);
    return back(request, next, "rate");
  }
  const ok = await passwordMatches(password);
  if (!ok) {
    recordFailure(key);
    await wait(FAIL_DELAY_MS);
    return back(request, next, "nein");
  }
  const token = await signGateToken();
  if (!token) {
    await wait(FAIL_DELAY_MS);
    return back(request, next, "zu");
  }
  buckets.delete(key);
  const response = NextResponse.redirect(new URL(next, request.url), 303);
  response.cookies.set(GATE_COOKIE, token, gateCookieOptions());
  response.headers.set("X-Robots-Tag", "noindex, nofollow");
  response.headers.set("Cache-Control", "no-store");
  return response;
}
