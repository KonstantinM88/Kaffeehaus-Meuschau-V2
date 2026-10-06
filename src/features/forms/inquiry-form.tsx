"use client";

import { FormEvent, useState } from "react";
import { ArrowUpRight } from "@/components/ui/icons";
import {
  cateringOptions,
  courtyardOptions,
  durationOptions,
  occasionOptions,
  technologyOptions,
} from "@/content/inquiry";
import { siteConfig } from "@/content/site";

type FormState = "idle" | "submitting" | "success" | "error";

interface InquiryDraft {
  occasion: string;
  date: string;
  duration: string;
  guests: string;
  technology: string[];
  catering: string;
  courtyard: string;
  name: string;
  email: string;
  message: string;
  consent: boolean;
  website: string;
}

function createMailtoLink(draft: InquiryDraft) {
  const subject = `Veranstaltungsanfrage: ${draft.occasion}`;
  const body = [
    "Guten Tag,",
    "",
    "ich interessiere mich für eine Veranstaltung im Kaffeehaus Meuschau.",
    "",
    `Anlass: ${draft.occasion}`,
    `Wunschtermin: ${draft.date || "noch offen"}`,
    `Dauer: ${draft.duration}`,
    `Personenzahl: ${draft.guests}`,
    `Technik: ${draft.technology.length ? draft.technology.join(", ") : "kein Bedarf angegeben"}`,
    `Verpflegung: ${draft.catering}`,
    `Hofbereich: ${draft.courtyard}`,
    "",
    `Nachricht: ${draft.message}`,
    "",
    `Name: ${draft.name}`,
    `E-Mail: ${draft.email}`,
  ].join("\r\n");

  return `mailto:${siteConfig.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function InquiryForm() {
  const [state, setState] = useState<FormState>("idle");
  const [message, setMessage] = useState("");
  const [mailtoHref, setMailtoHref] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("submitting");
    setMessage("");
    setMailtoHref("");
    const form = event.currentTarget;
    const data = new FormData(form);
    const payload: InquiryDraft = {
      occasion: String(data.get("occasion") ?? ""),
      date: String(data.get("date") ?? ""),
      duration: String(data.get("duration") ?? ""),
      guests: String(data.get("guests") ?? ""),
      technology: data.getAll("technology").map(String),
      catering: String(data.get("catering") ?? ""),
      courtyard: String(data.get("courtyard") ?? ""),
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      message: String(data.get("message") ?? ""),
      consent: data.get("consent") === "on",
      website: String(data.get("website") ?? ""),
    };

    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await response.json()) as { message?: string };
      if (!response.ok) throw new Error(result.message ?? "Bitte prüfen Sie Ihre Angaben.");
      setState("success");
      setMessage(
        result.message ??
          "Ihre Angaben sind vollständig. Öffnen Sie jetzt Ihr E-Mail-Programm, um die Anfrage abzusenden."
      );
      setMailtoHref(createMailtoLink(payload));
    } catch (error) {
      setState("error");
      setMessage(
        error instanceof Error ? error.message : "Die Angaben konnten nicht geprüft werden."
      );
    }
  }

  return (
    <form className="inquiry-form" onSubmit={handleSubmit} noValidate>
      <div className="form-notice" role="note">
        <strong>Veranstaltungen ab Frühjahr 2027</strong>
        <span>
          Anfragen sind bereits möglich. Verfügbarkeit und Details bestätigen wir persönlich.
        </span>
      </div>
      <div className="form-grid">
        <label>
          <span>Anlass *</span>
          <select name="occasion" required defaultValue="">
            <option value="" disabled>
              Bitte auswählen
            </option>
            {occasionOptions.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </label>
        <label>
          <span>Wunschtermin</span>
          <input name="date" type="date" />
        </label>
        <label>
          <span>Gewünschte Dauer *</span>
          <select name="duration" required defaultValue="">
            <option value="" disabled>
              Bitte auswählen
            </option>
            {durationOptions.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </label>
        <label>
          <span>Personenzahl *</span>
          <input
            name="guests"
            type="number"
            min="1"
            inputMode="numeric"
            required
            placeholder="z. B. 45"
          />
        </label>
        <fieldset className="form-field--wide form-options">
          <legend>Benötigte Technik</legend>
          <div>
            {technologyOptions.map((option) => (
              <label className="form-choice" key={option}>
                <input name="technology" type="checkbox" value={option} />
                <span>{option}</span>
              </label>
            ))}
          </div>
          <small>Wir prüfen die gewünschte Ausstattung passend zu Ihrem Termin.</small>
        </fieldset>
        <label>
          <span>Verpflegungswunsch *</span>
          <select name="catering" required defaultValue="">
            <option value="" disabled>
              Bitte auswählen
            </option>
            {cateringOptions.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </label>
        <label>
          <span>Hofbereich *</span>
          <select name="courtyard" required defaultValue="">
            <option value="" disabled>
              Bitte auswählen
            </option>
            {courtyardOptions.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </label>
        <label>
          <span>Name *</span>
          <input
            name="name"
            autoComplete="name"
            required
            minLength={2}
            placeholder="Vor- und Nachname"
          />
        </label>
        <label className="form-field--wide">
          <span>E-Mail *</span>
          <input
            name="email"
            type="email"
            autoComplete="email"
            required
            placeholder="name@beispiel.de"
          />
        </label>
        <label className="form-field--wide">
          <span>Was dürfen wir über Ihre Veranstaltung wissen? *</span>
          <textarea
            name="message"
            required
            minLength={10}
            rows={6}
            placeholder="Anlass, gewünschter Rahmen und offene Fragen"
          />
        </label>
        <label className="honeypot" aria-hidden="true">
          <span>Website</span>
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <label className="consent-field">
        <input type="checkbox" name="consent" required />
        <span>
          Ich stimme zu, dass meine Angaben zur Bearbeitung der Anfrage per E-Mail übermittelt
          werden. Die Anfrage wird erst versendet, wenn ich sie in meinem E-Mail-Programm bestätige.
        </span>
      </label>
      <div className="form-actions">
        <button className="button" type="submit" disabled={state === "submitting"}>
          {state === "submitting" ? "Angaben werden geprüft …" : "Anfrage vorbereiten"}
          <ArrowUpRight />
        </button>
        <a href={`mailto:${siteConfig.email}`}>Oder direkt per E-Mail schreiben</a>
      </div>
      {message ? (
        <div className={`form-status form-status--${state}`} role="status" tabIndex={-1}>
          <p>{message}</p>
          {state === "success" && mailtoHref ? (
            <a className="button button--accent" href={mailtoHref}>
              E-Mail-Programm öffnen <ArrowUpRight />
            </a>
          ) : null}
        </div>
      ) : null}
    </form>
  );
}
