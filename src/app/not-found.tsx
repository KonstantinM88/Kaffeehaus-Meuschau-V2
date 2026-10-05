import Link from "next/link";
import { ArrowUpRight } from "@/components/ui/icons";

export default function NotFound() {
  return (
    <section className="not-found">
      <div>
        <span className="eyebrow">404</span>
        <h1>Diese Seite ist noch nicht gedeckt.</h1>
        <p>Der gesuchte Inhalt ist nicht Teil dieser Präsentationsversion.</p>
        <Link className="button" href="/">
          Zur Startseite <ArrowUpRight />
        </Link>
      </div>
    </section>
  );
}
