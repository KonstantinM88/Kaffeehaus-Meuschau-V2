"use client";

import { useTranslation } from "@payloadcms/ui";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { adminTranslator } from "@/cms/admin-copy";

export function MenuNavLink() {
  const { i18n } = useTranslation();
  const active = usePathname() === "/admin/menu";

  return (
    <Link
      className={`nav__link${active ? " active" : ""}`}
      href="/admin/menu"
      aria-current={active ? "page" : undefined}
    >
      {adminTranslator(i18n.language)("Menüverwaltung")}
    </Link>
  );
}
