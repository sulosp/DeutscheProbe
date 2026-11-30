import { Mark } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input, Label } from "@/components/ui/input";
import { safeNextPath } from "@/lib/safe-next";

const errors: Record<string, string> = {
  nein: "Das Passwort stimmt nicht.",
  rate: "Zu viele Versuche. Bitte kurz warten.",
  zu: "Der Zugang ist nicht eingerichtet.",
};

export const metadata = {
  title: "Zugang",
  robots: { index: false, follow: false },
};

function nextPath(raw: string | undefined) {
  const next = safeNextPath(raw ?? null);
  if (next === "/zugang" || next.startsWith("/zugang?") || next.startsWith("/api/")) return "/uebersicht";
  return next;
}

export default async function ZugangPage({ searchParams }: { searchParams: Promise<{ next?: string; fehler?: string }> }) {
  const params = await searchParams;
  const next = nextPath(params.next);
  const message = params.fehler ? errors[params.fehler] : "";

  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col justify-center bg-surface px-4 py-12">
      <Card className="border-skill-lesen/40 p-6 shadow-md md:p-8">
        <div className="mb-5 h-1.5 rounded-full bg-gradient-to-r from-skill-lesen-vivid via-accent-blue to-brand-vivid" />
        <Mark />
        <h1 className="mt-4 text-h1 font-extrabold tracking-tight">Zugang</h1>
        <p className="mt-2 text-small text-muted">Diese Seite ist nicht öffentlich. Bitte das Zugangspasswort eingeben.</p>
        <form className="mt-5 space-y-4" method="post" action="/api/zugang">
          <input type="hidden" name="next" value={next} />
          <div>
            <Label htmlFor="password">Passwort</Label>
            <Input id="password" name="password" type="password" autoComplete="current-password" required />
          </div>
          {message ? <p className="text-small text-danger">{message}</p> : null}
          <Button type="submit" className="w-full">
            Weiter
          </Button>
        </form>
      </Card>
    </main>
  );
}
