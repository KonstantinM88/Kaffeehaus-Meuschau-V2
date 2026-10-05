import Link from "next/link";
import { ArrowUpRight } from "@/components/ui/icons";

export function ContactBand({ title, text }: { title?: string; text?: string }) {
  return (
    <section className="contact-band">
      <div className="shell contact-band__inner">
        <div>
          <span className="eyebrow eyebrow--light">Der nächste Schritt</span>
          <h2>{title ?? "Lernen Sie den Ort persönlich kennen."}</h2>
          <p>
            {text ?? "Senden Sie uns Anlass, Gästezahl und Wunschtermin für ein erstes Gespräch."}
          </p>
        </div>
        <Link className="button button--light" href="/anfrage">
          Besichtigung anfragen <ArrowUpRight />
        </Link>
      </div>
    </section>
  );
}
