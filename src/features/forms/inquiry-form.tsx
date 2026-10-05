"use client";

import { FormEvent, useState } from "react";
import { ArrowUpRight } from "@/components/ui/icons";

type FormState = "idle" | "submitting" | "success" | "error";

export function InquiryForm() {
  const [state, setState] = useState<FormState>("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("submitting");
    setMessage("");
    const form = event.currentTarget;
    const data = new FormData(form);
    const payload = {
      occasion: data.get("occasion"),
      date: data.get("date"),
      guests: data.get("guests"),
      name: data.get("name"),
      email: data.get("email"),
      message: data.get("message"),
      consent: data.get("consent") === "on",
      website: data.get("website"),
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
      setMessage(result.message ?? "Demo-Anfrage erfolgreich geprüft.");
      form.reset();
    } catch (error) {
      setState("error");
      setMessage(
        error instanceof Error ? error.message : "Die Angaben konnten nicht geprüft werden."
      );
    }
  }

  return (
    <form className="inquiry-form" onSubmit={handleSubmit} noValidate>
      <div className="demo-notice" role="note">
        <strong>Präsentationsmodus</strong>
        <span>Ihre Angaben werden geprüft, aber weder versendet noch gespeichert.</span>
      </div>
      <div className="form-grid">
        <label>
          <span>Anlass *</span>
          <select name="occasion" required defaultValue="">
            <option value="" disabled>
              Bitte auswählen
            </option>
            <option>Seminar / Schulung</option>
            <option>Workshop / Meeting</option>
            <option>Private Feier</option>
            <option>Firmenveranstaltung</option>
            <option>Sonstiger Anlass</option>
          </select>
        </label>
        <label>
          <span>Wunschtermin</span>
          <input name="date" type="date" />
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
          Ich habe verstanden, dass dieses Formular im Demo-Modus keine Nachricht versendet und
          keine Daten speichert.
        </span>
      </label>
      <div className="form-actions">
        <button className="button" type="submit" disabled={state === "submitting"}>
          {state === "submitting" ? "Angaben werden geprüft …" : "Demo-Anfrage prüfen"}
          <ArrowUpRight />
        </button>
        <a href="mailto:info@kaffeehaus-meuschau.de">Oder direkt per E-Mail schreiben</a>
      </div>
      {message ? (
        <p className={`form-status form-status--${state}`} role="status" tabIndex={-1}>
          {message}
        </p>
      ) : null}
    </form>
  );
}
