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
  siteUrl: string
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
      {
        "@type": "ListItem",
        position: 2,
        name: currentPage.name,
        item: absoluteUrl(currentPage.path, normalizedSiteUrl),
      },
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

export function BreadcrumbJsonLd({ name, path }: { name: string; path: string }) {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? fallbackSiteUrl;
  return (
    <JsonLd
      id="breadcrumb-structured-data"
      data={createBreadcrumbStructuredData({ name, path }, siteUrl)}
    />
  );
}
