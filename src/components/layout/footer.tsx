import Link from "next/link";
import { BrandMark } from "@/components/ui/brand-mark";
import { ArrowUpRight, MailIcon } from "@/components/ui/icons";
import { footerNavigation, siteConfig } from "@/content/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell site-footer__grid">
        <div>
          <BrandMark inverse />
          <p className="site-footer__claim">{siteConfig.claim}</p>
          <p className="site-footer__note">Geplante Eröffnung: {siteConfig.plannedOpening}</p>
        </div>
        <nav className="footer-nav" aria-label="Navigation im Fußbereich">
          {footerNavigation.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="footer-contact">
          <span className="eyebrow eyebrow--light">Kontakt</span>
          <a href={`mailto:${siteConfig.email}`}>
            <MailIcon />
            {siteConfig.email}
          </a>
          <Link href="/anfrage">
            Anfrage vorbereiten <ArrowUpRight />
          </Link>
        </div>
      </div>
      <div className="shell site-footer__bottom">
        <span>© 2026 Kaffeehaus Meuschau · Präsentationsentwurf</span>
        <div>
          <Link href="/impressum">Impressum</Link>
          <Link href="/datenschutz">Datenschutz</Link>
        </div>
      </div>
    </footer>
  );
}
