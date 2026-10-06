import { NextRequest, NextResponse } from "next/server";
import { inquirySchema } from "@/lib/inquiry-schema";

const attempts = new Map<string, { count: number; resetAt: number }>();
const LIMIT = 8;
const WINDOW_MS = 60_000;

export async function POST(request: NextRequest) {
  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > 20_000)
    return NextResponse.json({ message: "Die Anfrage ist zu groß." }, { status: 413 });

  const origin = request.headers.get("origin");
  if (origin && new URL(origin).host !== request.headers.get("host")) {
    return NextResponse.json(
      { message: "Die Anfrage wurde aus Sicherheitsgründen abgelehnt." },
      { status: 403 }
    );
  }

  const key = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  const now = Date.now();
  const current = attempts.get(key);
  const bucket =
    !current || current.resetAt < now ? { count: 0, resetAt: now + WINDOW_MS } : current;
  bucket.count += 1;
  attempts.set(key, bucket);
  if (bucket.count > LIMIT)
    return NextResponse.json(
      { message: "Bitte versuchen Sie es in einer Minute erneut." },
      { status: 429 }
    );

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ message: "Die Formulardaten sind ungültig." }, { status: 400 });
  }

  const parsed = inquirySchema.safeParse(body);
  if (!parsed.success)
    return NextResponse.json(
      { message: "Bitte füllen Sie alle Pflichtfelder korrekt aus." },
      { status: 400 }
    );

  return NextResponse.json({
    ok: true,
    message:
      "Ihre Angaben sind vollständig. Öffnen Sie jetzt Ihr E-Mail-Programm, um die Anfrage verbindlich abzusenden.",
  });
}
