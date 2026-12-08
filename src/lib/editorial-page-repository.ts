import "server-only";
import { toEditorialPage } from "@/cms/map-editorial-page";
import { toMenuPage } from "@/cms/map-menu-page";
import { isEditorialSlug } from "@/cms/pages";
import { menuPageSlug } from "@/content/cafe-menu";
import type { ContentRepository } from "@/lib/content-repository";
import { localContentRepository } from "@/lib/local-content-repository";
import { cache } from "react";

const findPublishedPage = cache(async (slug: string) => {
  if (!process.env.DATABASE_URL) return undefined;

  const [{ getPayload }, { default: config }] = await Promise.all([
    import("payload"),
    import("@payload-config"),
  ]);
  const payload = await getPayload({ config });
  const { docs } = await payload.find({
    collection: "pages",
    where: { slug: { equals: slug }, _status: { equals: "published" } },
    draft: false,
    overrideAccess: false,
    depth: 1,
    limit: 1,
  });
  return docs[0];
});

export const editorialPageRepository: Pick<ContentRepository, "getPage"> = {
  getPage: cache(async (slug: string) => {
    if (slug === menuPageSlug || !isEditorialSlug(slug)) return null;
    if (!process.env.DATABASE_URL) return localContentRepository.getPage(slug);

    const page = await findPublishedPage(slug);
    return page ? toEditorialPage(page) : null;
  }),
};

export const getPublishedMenuPage = cache(async () => {
  const page = await findPublishedPage(menuPageSlug);
  return { menu: toMenuPage(page), hasDocument: Boolean(page) };
});
