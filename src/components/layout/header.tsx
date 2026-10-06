"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowUpRight, CloseIcon, MenuIcon } from "@/components/ui/icons";
import { mainNavigation } from "@/content/site";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open]);

  return (
    <header className="site-header">
      <div className="site-header__inner shell">
        <Link className="header-brand" href="/" aria-label="Kaffeehaus Meuschau – Startseite">
          <picture>
            <source
              type="image/webp"
              srcSet="/images/brand/kaffeehaus-meuschau-header-logo-480.webp 480w, /images/brand/kaffeehaus-meuschau-header-logo-960.webp 960w, /images/brand/kaffeehaus-meuschau-header-logo-2400.webp 2400w"
              sizes="(max-width: 760px) 184px, (max-width: 1050px) 210px, 232px"
            />
            <img
              src="/images/brand/kaffeehaus-meuschau-header-logo-960.webp"
              alt="Kaffeehaus Meuschau"
              width="960"
              height="320"
              loading="eager"
              decoding="async"
            />
          </picture>
        </Link>
        <nav className="desktop-nav" aria-label="Hauptnavigation">
          {mainNavigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={pathname === item.href ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <Link className="button button--compact header-cta" href="/anfrage">
          <span>Besichtigung anfragen</span>
          <ArrowUpRight />
        </Link>
        <button
          className="mobile-menu-button"
          type="button"
          aria-expanded={open}
          aria-controls="mobile-navigation"
          aria-label={open ? "Menü schließen" : "Menü öffnen"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>
      <div
        id="mobile-navigation"
        className={`mobile-panel${open ? " is-open" : ""}`}
        hidden={!open}
      >
        <nav className="shell mobile-nav" aria-label="Mobile Navigation">
          {mainNavigation.map((item, index) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={pathname === item.href ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              <span>0{index + 1}</span>
              {item.label}
            </Link>
          ))}
          <Link className="button" href="/anfrage" onClick={() => setOpen(false)}>
            Besichtigung anfragen <ArrowUpRight />
          </Link>
        </nav>
      </div>
    </header>
  );
}
