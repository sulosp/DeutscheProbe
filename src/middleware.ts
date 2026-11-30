import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { GATE_COOKIE, verifyGateToken, warnIfGateClosed } from "@/lib/site-gate";

function withRobots(response: NextResponse) {
  response.headers.set("X-Robots-Tag", "noindex, nofollow");
  return response;
}

function isGatePublic(pathname: string) {
  return pathname === "/zugang" || pathname === "/api/zugang" || pathname === "/api/zugang/logout" || pathname === "/favicon.ico";
}

async function refreshSupabase(request: NextRequest) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return NextResponse.next();

  let response = NextResponse.next({ request });
  const supabase = createServerClient(url, key, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet: { name: string; value: string; options?: Record<string, unknown> }[]) {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
      },
    },
  });
  await supabase.auth.getUser();
  return response;
}

export async function middleware(request: NextRequest) {
  warnIfGateClosed();
  const { pathname } = request.nextUrl;
  if (!isGatePublic(pathname)) {
    const ok = await verifyGateToken(request.cookies.get(GATE_COOKIE)?.value);
    if (!ok) {
      if (pathname.startsWith("/api/")) {
        return withRobots(NextResponse.json({ error: "Zugang erforderlich." }, { status: 401 }));
      }
      const url = request.nextUrl.clone();
      const next = `${pathname}${request.nextUrl.search}`.slice(0, 1024);
      url.pathname = "/zugang";
      url.search = "";
      url.searchParams.set("next", next);
      return withRobots(NextResponse.redirect(url));
    }
  }
  return withRobots(await refreshSupabase(request));
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|icon.svg|icon-192.png|icon-512.png|apple-touch-icon.png|zugang$|api/zugang(?:/|$)).*)"],
};
