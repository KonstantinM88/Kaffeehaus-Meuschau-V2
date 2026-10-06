import Link from "next/link";
import { ArrowUpRight } from "@/components/ui/icons";

export default function NotFound() {
  return (
    <section className="not-found">
      <div>
        <span className="eyebrow">404</span>
        <h1>Diese Seite wurde nicht gefunden.</h1>
        <p>Der gesuchte Inhalt ist nicht verfügbar oder wurde verschoben.</p>
        <Link className="button" href="/">
          Zur Startseite <ArrowUpRight />
        </Link>
      </div>
    </section>
  );
}
