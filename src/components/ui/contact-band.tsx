import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUpRight } from "@/components/ui/icons";

export const contactBandDefaults = {
  title: "Lernen Sie den Ort persönlich kennen.",
  text: "Senden Sie uns Anlass, Gästezahl und Wunschtermin für ein erstes Gespräch.",
};

export function ContactBand({
  title,
  text,
  editControl,
}: {
  title?: string;
  text?: string;
  editControl?: ReactNode;
}) {
  return (
    <section className="contact-band">
      {editControl}
      <div className="shell contact-band__inner">
        <div>
          <span className="eyebrow eyebrow--light">Der nächste Schritt</span>
          <h2>{title?.trim() || contactBandDefaults.title}</h2>
          <p>{text?.trim() || contactBandDefaults.text}</p>
        </div>
        <Link className="button button--light" href="/anfrage">
          Besichtigung anfragen <ArrowUpRight />
        </Link>
      </div>
    </section>
  );
}
