import { describe, expect, it } from "vitest";
import { buildInquiryEmail, deliverInquiry } from "@/lib/inquiry-delivery";
import { inquirySchema } from "@/lib/inquiry-schema";

const inquiry = inquirySchema.parse({
  occasion: "Seminar / Schulung",
  date: "2027-05-12",
  duration: "Ganzer Tag",
  guests: 42,
  technology: ["Präsentation / Beamer", "WLAN"],
  catering: "Getränke / Pausenverpflegung",
  courtyard: "Noch offen / wetterabhängig",
  name: "Max Beispiel",
  email: "max@example.test",
  message: "Wir planen <eine> Schulung & möchten Details abstimmen.",
  consent: true,
  website: "",
});

describe("inquiry delivery", () => {
  it("keeps preview mode non-sending without SMTP credentials", async () => {
    await expect(deliverInquiry(inquiry, { INQUIRY_DELIVERY_MODE: "preview" })).resolves.toEqual({
      status: "preview",
    });
  });

  it("builds a readable text message and escapes visitor input in HTML", () => {
    const email = buildInquiryEmail(inquiry);

    expect(email.subject).toBe("Neue Anfrage: Seminar / Schulung");
    expect(email.text).toContain("Personenzahl: 42");
    expect(email.text).toContain("Wir planen <eine> Schulung & möchten Details abstimmen.");
    expect(email.html).toContain(
      "Wir planen &lt;eine&gt; Schulung &amp; möchten Details abstimmen."
    );
    expect(email.html).not.toContain("Wir planen <eine>");
  });
});
