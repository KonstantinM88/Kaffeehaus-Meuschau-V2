import type { ResponsiveImage } from "@/content/types";
import type { ReactNode } from "react";
import { EditorialImage } from "./editorial-image";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  lead: string;
  image: string;
  responsiveImage?: ResponsiveImage;
  imageAlt: string;
  facts?: Array<{ label: string; value: string }>;
  editControl?: ReactNode;
  factsEditControl?: ReactNode;
}

export function PageHero({
  eyebrow,
  title,
  lead,
  image,
  responsiveImage,
  imageAlt,
  facts = [],
  editControl,
  factsEditControl,
}: PageHeroProps) {
  const factsList =
    facts.length > 0 ? (
      <dl className="page-hero__facts">
        {facts.map((fact, index) => (
          <div key={index}>
            <dt>{fact.label}</dt>
            <dd>{fact.value}</dd>
          </div>
        ))}
      </dl>
    ) : null;

  return (
    <section className="page-hero">
      <EditorialImage
        src={image}
        responsive={responsiveImage}
        alt={imageAlt}
        eager
        sizes="100vw"
        className="page-hero__image"
      />
      <div className="page-hero__shade" />
      <span className="visualization-label">Visualisierung</span>
      {editControl}
      <div className="shell page-hero__content">
        <span className="eyebrow eyebrow--light">{eyebrow}</span>
        <h1>{title}</h1>
        <p>{lead}</p>
        {factsEditControl ? (
          <div className="page-hero__facts-editor">
            {factsList}
            {factsEditControl}
          </div>
        ) : (
          factsList
        )}
      </div>
    </section>
  );
}
