import { getPayload } from "payload";
import { cafeMenu, menuPageCopy, menuPageSlug } from "../content/cafe-menu";
import { galleryImages } from "../content/gallery";
import { openingNews } from "../content/launch-news";
import { editorialPages } from "../content/pages";
import config from "../payload.config";
import type { MenuDishData } from "./map-menu-page";
import type { Page } from "./payload-types";

if (!process.env.DATABASE_URL || !process.env.PAYLOAD_SECRET) {
  throw new Error("Set DATABASE_URL and PAYLOAD_SECRET before importing pages.");
}

const availableImages = new Set(galleryImages.map(({ src }) => src));

function existingImage(path: string): Page["heroImage"] {
  if (!availableImages.has(path)) {
    throw new Error(`Unknown editorial image: ${path}`);
  }
  return path as Page["heroImage"];
}

const pages: Omit<Page, "id" | "createdAt" | "updatedAt">[] = editorialPages.map((page) => ({
  ...page,
  heroImage: existingImage(page.heroImage),
  sections: page.sections.map((section) => ({
    ...section,
    body: section.body.map((text) => ({ text })),
    bullets: section.bullets?.map((text) => ({ text })),
    image: section.image ? existingImage(section.image) : undefined,
  })),
}));

const { title, eyebrow, lead, description, heroAlt, ctaTitle, ctaText, ...menuCopy } = menuPageCopy;

pages.push({
  slug: menuPageSlug,
  title,
  eyebrow,
  lead,
  description,
  heroAlt,
  ctaTitle,
  ctaText,
  menu: {
    ...menuCopy,
    priceNote: cafeMenu.priceNote,
    categories: cafeMenu.categories.map(({ id, label, description }) => ({
      label,
      description,
      dishes: cafeMenu.items
        .filter((item) => item.categoryId === id)
        .map((item) => ({
          name: item.name,
          price: item.price,
          description: item.description,
          tag: item.tag,
          example: item.id as MenuDishData["example"],
        })),
    })),
  },
});

const payload = await getPayload({ config });

try {
  for (const page of pages) {
    const { docs } = await payload.find({
      collection: "pages",
      where: { slug: { equals: page.slug } },
      draft: true,
      depth: 0,
      limit: 1,
    });
    if (docs.length) continue;

    await payload.create({
      collection: "pages",
      data: { ...page, _status: "published" },
    });
    console.log(`Imported /${page.slug}`);
  }

  const { docs: articles } = await payload.find({
    collection: "news",
    where: { slug: { equals: openingNews.slug } },
    draft: true,
    depth: 0,
    limit: 1,
  });
  if (!articles.length) {
    await payload.create({ collection: "news", data: { ...openingNews, _status: "published" } });
    console.log(`Imported /news/${openingNews.slug}`);
  }
} finally {
  await payload.destroy();
}
