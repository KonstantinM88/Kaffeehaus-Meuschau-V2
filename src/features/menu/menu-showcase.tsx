"use client";

import { useState } from "react";
import { CheckIcon } from "@/components/ui/icons";
import type { MenuCategory } from "@/content/types";

export function MenuShowcase({ categories }: { categories: MenuCategory[] }) {
  const [activeId, setActiveId] = useState(categories[0]?.id ?? "");
  const active = categories.find((category) => category.id === activeId) ?? categories[0];
  if (!active) return null;

  return (
    <div className="menu-showcase">
      <div className="menu-showcase__tabs" role="tablist" aria-label="Angebotsbereiche">
        {categories.map((category, index) => (
          <button
            key={category.id}
            type="button"
            role="tab"
            aria-selected={active.id === category.id}
            onClick={() => setActiveId(category.id)}
          >
            <span>{String(index + 1).padStart(2, "0")}</span>
            {category.title}
          </button>
        ))}
      </div>
      <section className="menu-showcase__panel" role="tabpanel">
        <div>
          <span className="eyebrow eyebrow--light">{active.kicker}</span>
          <h2>{active.title}</h2>
          <p>{active.description}</p>
        </div>
        <ul>
          {active.ideas.map((idea) => (
            <li key={idea}>
              <CheckIcon />
              {idea}
            </li>
          ))}
        </ul>
        <div className="menu-showcase__notice">
          <strong>Aktuelles Angebot zum Start</strong>
          <span>Speisen, Preise und Öffnungszeiten veröffentlichen wir zum Betriebsbeginn.</span>
        </div>
      </section>
    </div>
  );
}
