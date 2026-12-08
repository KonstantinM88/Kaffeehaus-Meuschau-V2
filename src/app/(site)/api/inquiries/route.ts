import { NextRequest, NextResponse } from "next/server";
import { deliverInquiry, InquiryDeliveryConfigurationError } from "@/lib/inquiry-delivery";
import { inquirySchema } from "@/lib/inquiry-schema";

export const runtime = "nodejs";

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

  try {
    const delivery = await deliverInquiry(parsed.data);

    if (delivery.status === "preview") {
      return NextResponse.json({
        ok: true,
        delivery: delivery.status,
        message:
          "Ihre Angaben wurden erfolgreich geprüft. Die direkte Übermittlung wird vor dem öffentlichen Start freigeschaltet.",
      });
    }

    return NextResponse.json({
      ok: true,
      delivery: delivery.status,
      message:
        "Vielen Dank. Ihre Anfrage wurde erfolgreich übermittelt. Wir melden uns persönlich bei Ihnen.",
    });
  } catch (error) {
    const status = error instanceof InquiryDeliveryConfigurationError ? 503 : 502;
    return NextResponse.json(
      {
        message:
          "Die Anfrage konnte gerade nicht übermittelt werden. Bitte versuchen Sie es später erneut oder schreiben Sie uns direkt per E-Mail.",
      },
      { status }
    );
  }
}
