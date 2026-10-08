"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight } from "@/components/ui/icons";
import {
  cateringOptions,
  courtyardOptions,
  durationOptions,
  emptyInquiryPlanningSelection,
  occasionOptions,
  technologyOptions,
  type CateringOption,
  type CourtyardOption,
  type DurationOption,
  type InquiryPlanningSelection,
  type OccasionOption,
  type TechnologyOption,
} from "@/content/inquiry";
import { createInquiryHref, formatInquiryDate } from "@/lib/inquiry-planner";

const plannerSteps = [
  { number: "01", label: "Anlass & Termin" },
  { number: "02", label: "Rahmen" },
  { number: "03", label: "Wünsche" },
] as const;

function createInitialSelection(): InquiryPlanningSelection {
  return { ...emptyInquiryPlanningSelection, technology: [] };
}

export function HomeEventPlanner() {
  const [activeStep, setActiveStep] = useState(0);
  const [selection, setSelection] = useState<InquiryPlanningSelection>(createInitialSelection);

  const stepIsComplete = [
    Boolean(selection.occasion),
    Boolean(selection.duration && selection.guests),
    Boolean(selection.catering && selection.courtyard),
  ];
  const isReady = stepIsComplete.every(Boolean);

  function updateSelection<Key extends keyof InquiryPlanningSelection>(
    key: Key,
    value: InquiryPlanningSelection[Key]
  ) {
    setSelection((current) => ({ ...current, [key]: value }));
  }

  function toggleTechnology(option: TechnologyOption) {
    setSelection((current) => ({
      ...current,
      technology: current.technology.includes(option)
        ? current.technology.filter((item) => item !== option)
        : [...current.technology, option],
    }));
  }

  return (
    <div className="home-event-planner" id="eventplaner">
      <div className="home-event-planner__topline">
        <div>
          <span className="eyebrow eyebrow--light">Digitaler Eventplaner</span>
          <h3>Ihre Veranstaltung nimmt Form an.</h3>
        </div>
        <p>
          Stellen Sie die wichtigsten Eckdaten zusammen. Im nächsten Schritt übernehmen wir Ihre
          Auswahl direkt in die unverbindliche Anfrage.
        </p>
      </div>

      <ol className="event-planner-steps" aria-label="Schritte des Eventplaners">
        {plannerSteps.map((step, index) => (
          <li key={step.number}>
            <button
              type="button"
              aria-current={activeStep === index ? "step" : undefined}
              className={stepIsComplete[index] ? "is-complete" : undefined}
              onClick={() => setActiveStep(index)}
            >
              <span>{step.number}</span>
              {step.label}
            </button>
          </li>
        ))}
      </ol>

      <div className="event-planner-workspace">
        <div className="event-planner-panel">
          {activeStep === 0 ? (
            <fieldset>
              <legend>
                <span>Schritt 01</span>
                Was planen Sie?
              </legend>
              <div className="event-planner-fields">
                <label>
                  <span>Anlass *</span>
                  <select
                    value={selection.occasion}
                    onChange={(event) =>
                      updateSelection("occasion", event.target.value as OccasionOption | "")
                    }
                  >
                    <option value="">Bitte auswählen</option>
                    {occasionOptions.map((option) => (
                      <option key={option}>{option}</option>
                    ))}
                  </select>
                </label>
                <label>
                  <span>Wunschtermin</span>
                  <input
                    type="date"
                    value={selection.date}
                    onChange={(event) => updateSelection("date", event.target.value)}
                  />
                  <small>Optional – die Verfügbarkeit bestätigen wir persönlich.</small>
                </label>
              </div>
            </fieldset>
          ) : null}

          {activeStep === 1 ? (
            <fieldset>
              <legend>
                <span>Schritt 02</span>
                Welcher Rahmen passt?
              </legend>
              <div className="event-planner-fields">
                <label>
                  <span>Gewünschte Dauer *</span>
                  <select
                    value={selection.duration}
                    onChange={(event) =>
                      updateSelection("duration", event.target.value as DurationOption | "")
                    }
                  >
                    <option value="">Bitte auswählen</option>
                    {durationOptions.map((option) => (
                      <option key={option}>{option}</option>
                    ))}
                  </select>
                </label>
                <label>
                  <span>Personenzahl *</span>
                  <input
                    type="number"
                    min="1"
                    inputMode="numeric"
                    placeholder="z. B. 45"
                    value={selection.guests}
                    onChange={(event) => updateSelection("guests", event.target.value)}
                  />
                  <small>60 bis 75 Personen zuzüglich Hofbereich sind bestätigt.</small>
                </label>
              </div>
            </fieldset>
          ) : null}

          {activeStep === 2 ? (
            <fieldset>
              <legend>
                <span>Schritt 03</span>
                Was soll mitgedacht werden?
              </legend>
              <div className="event-planner-fields">
                <label>
                  <span>Verpflegung *</span>
                  <select
                    value={selection.catering}
                    onChange={(event) =>
                      updateSelection("catering", event.target.value as CateringOption | "")
                    }
                  >
                    <option value="">Bitte auswählen</option>
                    {cateringOptions.map((option) => (
                      <option key={option}>{option}</option>
                    ))}
                  </select>
                </label>
                <label>
                  <span>Hofbereich *</span>
                  <select
                    value={selection.courtyard}
                    onChange={(event) =>
                      updateSelection("courtyard", event.target.value as CourtyardOption | "")
                    }
                  >
                    <option value="">Bitte auswählen</option>
                    {courtyardOptions.map((option) => (
                      <option key={option}>{option}</option>
                    ))}
                  </select>
                </label>
                <fieldset className="event-planner-technology">
                  <legend>Technikwünsche</legend>
                  <div>
                    {technologyOptions.map((option) => (
                      <label key={option}>
                        <input
                          type="checkbox"
                          checked={selection.technology.includes(option)}
                          onChange={() => toggleTechnology(option)}
                        />
                        <span>{option}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>
              </div>
            </fieldset>
          ) : null}

          <div className="event-planner-controls">
            <button
              type="button"
              disabled={activeStep === 0}
              onClick={() => setActiveStep((current) => Math.max(0, current - 1))}
            >
              Zurück
            </button>
            {activeStep < plannerSteps.length - 1 ? (
              <button
                className="button button--accent"
                type="button"
                disabled={!stepIsComplete[activeStep]}
                onClick={() => setActiveStep((current) => Math.min(2, current + 1))}
              >
                Weiter <ArrowUpRight />
              </button>
            ) : isReady ? (
              <Link className="button button--accent" href={createInquiryHref(selection)}>
                Anfrage übernehmen <ArrowUpRight />
              </Link>
            ) : (
              <button className="button button--accent" type="button" disabled>
                Angaben vervollständigen
              </button>
            )}
          </div>
        </div>

        <aside className="event-planner-summary" aria-live="polite">
          <span>Ihre Planung</span>
          <h4>{selection.occasion || "Ihr Anlass"}</h4>
          <dl>
            <div>
              <dt>Termin</dt>
              <dd>{formatInquiryDate(selection.date)}</dd>
            </div>
            <div>
              <dt>Dauer</dt>
              <dd>{selection.duration || "Noch offen"}</dd>
            </div>
            <div>
              <dt>Gäste</dt>
              <dd>{selection.guests ? `${selection.guests} Personen` : "Noch offen"}</dd>
            </div>
            <div>
              <dt>Verpflegung</dt>
              <dd>{selection.catering || "Noch offen"}</dd>
            </div>
            <div>
              <dt>Hofbereich</dt>
              <dd>{selection.courtyard || "Noch offen"}</dd>
            </div>
            <div>
              <dt>Technik</dt>
              <dd>
                {selection.technology.length
                  ? selection.technology.join(", ")
                  : "Noch kein Bedarf angegeben"}
              </dd>
            </div>
          </dl>
          <p>Noch keine Buchung: Alle Angaben werden erst persönlich geprüft und bestätigt.</p>
        </aside>
      </div>
    </div>
  );
}
