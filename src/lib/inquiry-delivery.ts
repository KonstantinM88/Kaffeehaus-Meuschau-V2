import nodemailer from "nodemailer";
import { z } from "zod";
import type { InquiryInput } from "@/lib/inquiry-schema";

const deliveryModeSchema = z.enum(["preview", "smtp"]);

const smtpConfigSchema = z.object({
  SMTP_HOST: z.string().trim().min(1),
  SMTP_PORT: z.coerce.number().int().min(1).max(65_535),
  SMTP_SECURE: z.enum(["true", "false"]),
  SMTP_USER: z.string().trim().min(1),
  SMTP_PASS: z.string().min(1),
  INQUIRY_FROM_NAME: z.string().trim().min(1).max(100),
  INQUIRY_FROM_EMAIL: z.string().trim().email(),
  INQUIRY_TO_EMAIL: z.string().trim().email(),
});

export type InquiryDeliveryResult = { status: "preview" | "sent" };
type InquiryDeliveryEnvironment = Record<string, string | undefined>;

export class InquiryDeliveryConfigurationError extends Error {
  constructor() {
    super("The inquiry delivery configuration is incomplete.");
    this.name = "InquiryDeliveryConfigurationError";
  }
}

function escapeHtml(value: string) {
  return value.replace(
    /[&<>'"]/g,
    (character) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        "'": "&#39;",
        '"': "&quot;",
      })[character] ?? character
  );
}

function displayValue(value: string) {
  return value || "Noch offen";
}

export function buildInquiryEmail(inquiry: InquiryInput) {
  const technology = inquiry.technology.length
    ? inquiry.technology.join(", ")
    : "Kein Bedarf angegeben";
  const fields = [
    ["Anlass", inquiry.occasion],
    ["Wunschtermin", displayValue(inquiry.date)],
    ["Dauer", inquiry.duration],
    ["Personenzahl", String(inquiry.guests)],
    ["Technik", technology],
    ["Verpflegung", inquiry.catering],
    ["Hofbereich", inquiry.courtyard],
    ["Name", inquiry.name],
    ["E-Mail", inquiry.email],
  ] as const;

  const text = [
    "Neue Veranstaltungsanfrage über kaffeehaus-meuschau.de",
    "",
    ...fields.map(([label, value]) => `${label}: ${value}`),
    "",
    "Nachricht:",
    inquiry.message,
    "",
    "Die anfragende Person hat der Übermittlung zur Bearbeitung der Anfrage zugestimmt.",
  ].join("\n");

  const rows = fields
    .map(
      ([label, value]) =>
        `<tr><th style="padding:8px 16px 8px 0;text-align:left;vertical-align:top">${escapeHtml(label)}</th><td style="padding:8px 0">${escapeHtml(value)}</td></tr>`
    )
    .join("");

  const html = `
    <div style="font-family:Arial,sans-serif;color:#1f2b22;line-height:1.5">
      <h1 style="font-size:22px">Neue Veranstaltungsanfrage</h1>
      <table style="border-collapse:collapse">${rows}</table>
      <h2 style="font-size:17px;margin-top:24px">Nachricht</h2>
      <p style="white-space:pre-wrap">${escapeHtml(inquiry.message)}</p>
      <p style="margin-top:24px;color:#5f655f;font-size:13px">Die anfragende Person hat der Übermittlung zur Bearbeitung der Anfrage zugestimmt.</p>
    </div>
  `.trim();

  return {
    subject: `Neue Anfrage: ${inquiry.occasion}`,
    text,
    html,
  };
}

export async function deliverInquiry(
  inquiry: InquiryInput,
  environment: InquiryDeliveryEnvironment = process.env
): Promise<InquiryDeliveryResult> {
  const mode = deliveryModeSchema.catch("preview").parse(environment.INQUIRY_DELIVERY_MODE);

  if (mode === "preview") return { status: "preview" };

  const parsedConfig = smtpConfigSchema.safeParse(environment);
  if (!parsedConfig.success) throw new InquiryDeliveryConfigurationError();

  const config = parsedConfig.data;
  const transporter = nodemailer.createTransport({
    host: config.SMTP_HOST,
    port: config.SMTP_PORT,
    secure: config.SMTP_SECURE === "true",
    requireTLS: config.SMTP_SECURE !== "true",
    auth: {
      user: config.SMTP_USER,
      pass: config.SMTP_PASS,
    },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
  });
  const email = buildInquiryEmail(inquiry);

  await transporter.sendMail({
    from: {
      name: config.INQUIRY_FROM_NAME,
      address: config.INQUIRY_FROM_EMAIL,
    },
    to: config.INQUIRY_TO_EMAIL,
    replyTo: inquiry.email,
    subject: email.subject,
    text: email.text,
    html: email.html,
  });

  return { status: "sent" };
}
