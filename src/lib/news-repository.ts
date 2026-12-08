import "server-only";
import { cache } from "react";

const getNewsPayload = cache(async () => {
  if (!process.env.DATABASE_URL) return null;
  const [{ getPayload }, { default: config }] = await Promise.all([
    import("payload"),
    import("@payload-config"),
  ]);
  return getPayload({ config });
});

export const getPublishedNews = cache(async (page: number) => {
  const payload = await getNewsPayload();
  if (!payload) return { docs: [], totalPages: 1 };

  return payload.find({
    collection: "news",
    where: { _status: { equals: "published" } },
    draft: false,
    overrideAccess: false,
    sort: ["-publishedAt", "-id"],
    page,
    limit: 12,
    depth: 1,
    select: {
      slug: true,
      title: true,
      intro: true,
      publishedAt: true,
      coverMedia: true,
      coverAsset: true,
      coverVisualization: true,
    },
  });
});

export const getPublishedArticle = cache(async (slug: string) => {
  const payload = await getNewsPayload();
  if (!payload) return null;

  const { docs } = await payload.find({
    collection: "news",
    where: { slug: { equals: slug }, _status: { equals: "published" } },
    draft: false,
    overrideAccess: false,
    limit: 1,
    depth: 1,
  });
  return docs[0] ?? null;
});
