import type { EditorialPage, ResponsiveImage } from "@/content/types";
import type { Media, Page } from "./payload-types";

export function populatedMedia(media: number | Media | null | undefined) {
  return media && typeof media === "object" ? media : undefined;
}

export function responsiveImage(media: Media | undefined): ResponsiveImage | undefined {
  if (!media?.filename || !media.width) return undefined;

  const imageURL = (filename: string) => `/api/media/file/${encodeURIComponent(filename)}`;
  const src = imageURL(media.filename);
  const sources = new Map<number, string>([[media.width, src]]);
  for (const size of Object.values(media.sizes ?? {})) {
    if (size?.filename && size.width) sources.set(size.width, imageURL(size.filename));
  }

  return {
    src,
    srcSet: [...sources]
      .sort(([first], [second]) => first - second)
      .map(([width, url]) => `${url} ${width}w`)
      .join(", "),
  };
}

export function toEditorialPage(doc: Page): EditorialPage {
  const hero = populatedMedia(doc.heroMedia);

  return {
    slug: doc.slug,
    title: doc.title ?? "",
    eyebrow: doc.eyebrow ?? "",
    lead: doc.lead ?? "",
    description: doc.description ?? "",
    heroImage: doc.heroImage ?? "",
    responsiveHeroImage: responsiveImage(hero),
    heroAlt: doc.heroAlt || hero?.alt || "",
    facts: doc.facts?.map(({ label, value }) => ({ label, value })),
    sections: (doc.sections ?? []).map((section) => {
      const image = populatedMedia(section.imageMedia);

      return {
        eyebrow: section.eyebrow ?? undefined,
        title: section.title ?? "",
        body: (section.body ?? []).map(({ text }) => text ?? ""),
        bullets: section.bullets?.map(({ text }) => text),
        image: section.image ?? undefined,
        responsiveImage: responsiveImage(image),
        imageAlt: section.imageAlt || image?.alt,
        status: section.status ?? undefined,
      };
    }),
    ctaTitle: doc.ctaTitle ?? undefined,
    ctaText: doc.ctaText ?? undefined,
  };
}
