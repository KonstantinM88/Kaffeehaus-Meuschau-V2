import Image from "next/image";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  lead: string;
  image: string;
  imageAlt: string;
  facts?: Array<{ label: string; value: string }>;
}

export function PageHero({ eyebrow, title, lead, image, imageAlt, facts = [] }: PageHeroProps) {
  return (
    <section className="page-hero">
      <Image
        src={image}
        alt={imageAlt}
        fill
        loading="eager"
        fetchPriority="high"
        sizes="100vw"
        className="page-hero__image"
      />
      <div className="page-hero__shade" />
      <span className="visualization-label">Visualisierung</span>
      <div className="shell page-hero__content">
        <span className="eyebrow eyebrow--light">{eyebrow}</span>
        <h1>{title}</h1>
        <p>{lead}</p>
        {facts.length > 0 ? (
          <dl className="page-hero__facts">
            {facts.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        ) : null}
      </div>
    </section>
  );
}
