import { describe, expect, it } from "vitest";
import { inquirySchema } from "@/lib/inquiry-schema";

const validInquiry = {
  occasion: "Seminar / Schulung",
  date: "2027-05-12",
  duration: "Ganzer Tag",
  guests: 42,
  technology: ["Präsentation / Beamer", "WLAN"],
  catering: "Getränke / Pausenverpflegung",
  courtyard: "Noch offen / wetterabhängig",
  name: "Max Beispiel",
  email: "max@example.test",
  message: "Wir möchten eine Schulung mit unserem Team planen.",
  consent: true,
  website: "",
};

describe("inquiry schema", () => {
  it("accepts a qualified inquiry", () => {
    expect(inquirySchema.safeParse(validInquiry).success).toBe(true);
  });

  it("does not invent an unconfirmed maximum group size", () => {
    expect(inquirySchema.safeParse({ ...validInquiry, guests: 300 }).success).toBe(true);
  });

  it("rejects honeypot content and invalid e-mail", () => {
    expect(
      inquirySchema.safeParse({ ...validInquiry, email: "invalid", website: "spam" }).success
    ).toBe(false);
  });

  it("rejects unknown selectable options", () => {
    expect(inquirySchema.safeParse({ ...validInquiry, duration: "Mehrere Wochen" }).success).toBe(
      false
    );
  });
});
