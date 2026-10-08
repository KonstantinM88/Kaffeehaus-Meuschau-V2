"use client";

import { FormEvent, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowUpRight } from "@/components/ui/icons";
import {
  cateringOptions,
  courtyardOptions,
  durationOptions,
  occasionOptions,
  technologyOptions,
  type CateringOption,
  type CourtyardOption,
  type DurationOption,
  type InquiryPlanningSelection,
  type OccasionOption,
  type TechnologyOption,
} from "@/content/inquiry";
import { siteConfig } from "@/content/site";
import { formatInquiryDate, parseInquiryPlannerParams } from "@/lib/inquiry-planner";

type FormState = "idle" | "submitting" | "success" | "error";

interface InquiryDraft extends InquiryPlanningSelection {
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
  const searchParams = useSearchParams();
  const plannerParams = parseInquiryPlannerParams(searchParams);
  const [state, setState] = useState<FormState>("idle");
  const [message, setMessage] = useState("");
  const [mailtoHref, setMailtoHref] = useState("");
  const [draft, setDraft] = useState<InquiryDraft>(() => ({
    ...plannerParams.selection,
    technology: [...plannerParams.selection.technology],
    name: "",
    email: "",
    message: "",
    consent: false,
    website: "",
  }));

  function updateDraft<Key extends keyof InquiryDraft>(key: Key, value: InquiryDraft[Key]) {
    setDraft((current) => ({ ...current, [key]: value }));
    if (state !== "idle") setState("idle");
    if (message) setMessage("");
    if (mailtoHref) setMailtoHref("");
  }

  function toggleTechnology(option: TechnologyOption) {
    updateDraft(
      "technology",
      draft.technology.includes(option)
        ? draft.technology.filter((item) => item !== option)
        : [...draft.technology, option]
    );
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("submitting");
    setMessage("");
    setMailtoHref("");

    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(draft),
      });
      const result = (await response.json()) as { message?: string };
      if (!response.ok) throw new Error(result.message ?? "Bitte prüfen Sie Ihre Angaben.");
      setState("success");
      setMessage(
        result.message ??
          "Ihre Angaben sind vollständig. Öffnen Sie jetzt Ihr E-Mail-Programm, um die Anfrage abzusenden."
      );
      setMailtoHref(createMailtoLink(draft));
    } catch (error) {
      setState("error");
      setMessage(
        error instanceof Error ? error.message : "Die Angaben konnten nicht geprüft werden."
      );
    }
  }

  return (
    <form className="inquiry-form" id="anfrageformular" onSubmit={handleSubmit} noValidate>
      {plannerParams.fromEventPlanner ? (
        <div className="form-transfer-note" role="status">
          <strong>Ihre Planung wurde übernommen</strong>
          <span>Prüfen und ergänzen Sie jetzt nur noch Ihre Kontaktangaben.</span>
        </div>
      ) : null}

      <div className="form-notice" role="note">
        <strong>Veranstaltungen ab Frühjahr 2027</strong>
        <span>
          Anfragen sind bereits möglich. Verfügbarkeit und Details bestätigen wir persönlich.
        </span>
      </div>

      <aside className="inquiry-live-summary" aria-live="polite">
        <div>
          <span>Ihre Planung</span>
          <h3>{draft.occasion || "Ihr Anlass"}</h3>
        </div>
        <dl>
          <div>
            <dt>Termin</dt>
            <dd>{formatInquiryDate(draft.date)}</dd>
          </div>
          <div>
            <dt>Dauer</dt>
            <dd>{draft.duration || "Noch offen"}</dd>
          </div>
          <div>
            <dt>Gäste</dt>
            <dd>{draft.guests ? `${draft.guests} Personen` : "Noch offen"}</dd>
          </div>
          <div>
            <dt>Verpflegung</dt>
            <dd>{draft.catering || "Noch offen"}</dd>
          </div>
          <div>
            <dt>Hofbereich</dt>
            <dd>{draft.courtyard || "Noch offen"}</dd>
          </div>
          <div>
            <dt>Technik</dt>
            <dd>
              {draft.technology.length ? draft.technology.join(", ") : "Noch kein Bedarf angegeben"}
            </dd>
          </div>
        </dl>
      </aside>

      <div className="form-grid">
        <label>
          <span>Anlass *</span>
          <select
            name="occasion"
            required
            value={draft.occasion}
            onChange={(event) => updateDraft("occasion", event.target.value as OccasionOption | "")}
          >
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
          <input
            name="date"
            type="date"
            value={draft.date}
            onChange={(event) => updateDraft("date", event.target.value)}
          />
        </label>
        <label>
          <span>Gewünschte Dauer *</span>
          <select
            name="duration"
            required
            value={draft.duration}
            onChange={(event) => updateDraft("duration", event.target.value as DurationOption | "")}
          >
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
            value={draft.guests}
            onChange={(event) => updateDraft("guests", event.target.value)}
          />
        </label>
        <fieldset className="form-field--wide form-options">
          <legend>Benötigte Technik</legend>
          <div>
            {technologyOptions.map((option) => (
              <label className="form-choice" key={option}>
                <input
                  name="technology"
                  type="checkbox"
                  value={option}
                  checked={draft.technology.includes(option)}
                  onChange={() => toggleTechnology(option)}
                />
                <span>{option}</span>
              </label>
            ))}
          </div>
          <small>Wir prüfen die gewünschte Ausstattung passend zu Ihrem Termin.</small>
        </fieldset>
        <label>
          <span>Verpflegungswunsch *</span>
          <select
            name="catering"
            required
            value={draft.catering}
            onChange={(event) => updateDraft("catering", event.target.value as CateringOption | "")}
          >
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
          <select
            name="courtyard"
            required
            value={draft.courtyard}
            onChange={(event) =>
              updateDraft("courtyard", event.target.value as CourtyardOption | "")
            }
          >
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
            value={draft.name}
            onChange={(event) => updateDraft("name", event.target.value)}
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
            value={draft.email}
            onChange={(event) => updateDraft("email", event.target.value)}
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
            value={draft.message}
            onChange={(event) => updateDraft("message", event.target.value)}
          />
        </label>
        <label className="honeypot" aria-hidden="true">
          <span>Website</span>
          <input
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={draft.website}
            onChange={(event) => updateDraft("website", event.target.value)}
          />
        </label>
      </div>
      <label className="consent-field">
        <input
          type="checkbox"
          name="consent"
          required
          checked={draft.consent}
          onChange={(event) => updateDraft("consent", event.target.checked)}
        />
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
