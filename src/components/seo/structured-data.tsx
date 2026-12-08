import { mainNavigation, siteConfig } from "@/content/site";

const fallbackSiteUrl = "http://localhost:3000";

function normalizeSiteUrl(value: string) {
  return value.replace(/\/$/, "");
}

function absoluteUrl(path: string, siteUrl: string) {
  return new URL(path, `${normalizeSiteUrl(siteUrl)}/`).toString();
}

export function createWebsiteStructuredData(siteUrl: string) {
  const normalizedSiteUrl = normalizeSiteUrl(siteUrl);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${normalizedSiteUrl}/#website`,
        url: `${normalizedSiteUrl}/`,
        name: siteConfig.name,
        description: siteConfig.description,
        inLanguage: "de-DE",
      },
      {
        "@type": "ItemList",
        "@id": `${normalizedSiteUrl}/#navigation`,
        name: "Hauptnavigation",
        itemListElement: mainNavigation.map((item, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: item.label,
          url: absoluteUrl(item.href, normalizedSiteUrl),
        })),
      },
    ],
  };
}

export function createBreadcrumbStructuredData(
  currentPage: { name: string; path: string },
  siteUrl: string,
  parents: { name: string; path: string }[] = []
) {
  const normalizedSiteUrl = normalizeSiteUrl(siteUrl);

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Startseite",
        item: `${normalizedSiteUrl}/`,
      },
      ...[...parents, currentPage].map((page, index) => ({
        "@type": "ListItem",
        position: index + 2,
        name: page.name,
        item: absoluteUrl(page.path, normalizedSiteUrl),
      })),
    ],
  };
}

function JsonLd({ id, data }: { id: string; data: unknown }) {
  const serialized = JSON.stringify(data).replace(/</g, "\\u003c");
  return (
    <script id={id} type="application/ld+json" dangerouslySetInnerHTML={{ __html: serialized }} />
  );
}

export function WebsiteJsonLd() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? fallbackSiteUrl;
  return <JsonLd id="website-structured-data" data={createWebsiteStructuredData(siteUrl)} />;
}

export function BreadcrumbJsonLd({
  name,
  path,
  parents,
}: {
  name: string;
  path: string;
  parents?: { name: string; path: string }[];
}) {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? fallbackSiteUrl;
  return (
    <JsonLd
      id="breadcrumb-structured-data"
      data={createBreadcrumbStructuredData({ name, path }, siteUrl, parents)}
    />
  );
}

export function NewsArticleJsonLd({
  title,
  path,
  publishedAt,
  updatedAt,
  image,
}: {
  title: string;
  path: string;
  publishedAt: string;
  updatedAt: string;
  image?: { src: string; alt: string; label?: string } | null;
}) {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? fallbackSiteUrl;
  return (
    <JsonLd
      id="news-article-structured-data"
      data={{
        "@context": "https://schema.org",
        "@type": "NewsArticle",
        headline: title,
        mainEntityOfPage: absoluteUrl(path, siteUrl),
        datePublished: publishedAt,
        dateModified: updatedAt,
        inLanguage: "de-DE",
        author: { "@type": "Organization", name: siteConfig.name, url: siteUrl },
        publisher: { "@type": "Organization", name: siteConfig.name, url: siteUrl },
        image: image
          ? {
              "@type": "ImageObject",
              url: absoluteUrl(image.src, siteUrl),
              caption: image.label ? `${image.label}. ${image.alt}` : image.alt,
            }
          : undefined,
      }}
    />
  );
}
