export type ContentStatus = "confirmed" | "concept" | "draft";

export interface NavigationItem {
  href: string;
  label: string;
}

export interface ResponsiveImage {
  src: string;
  srcSet: string;
}

export interface EditorialSection {
  eyebrow?: string;
  title: string;
  body: string[];
  bullets?: string[];
  image?: string;
  responsiveImage?: ResponsiveImage;
  imageAlt?: string;
  status?: ContentStatus;
}

export interface EditorialPage {
  slug: string;
  eyebrow: string;
  title: string;
  lead: string;
  description: string;
  heroImage: string;
  responsiveHeroImage?: ResponsiveImage;
  heroAlt: string;
  facts?: Array<{ label: string; value: string }>;
  sections: EditorialSection[];
  ctaTitle?: string;
  ctaText?: string;
}

export interface MenuCategory {
  id: string;
  title: string;
  kicker: string;
  description: string;
  ideas: string[];
}

export interface CafeMenuCategory {
  id: string;
  label: string;
  description: string;
}

export interface CafeMenuItem {
  id: string;
  categoryId: string;
  tag: string;
  name: string;
  description: string;
  price: string;
  imageDesktop: string;
  imageMobile: string;
  video: string;
}

export interface CafeMenu {
  categories: CafeMenuCategory[];
  items: CafeMenuItem[];
  priceNote: string;
}

export interface GalleryImage {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

export interface FaqItem {
  question: string;
  answer: string;
  status: ContentStatus;
}
