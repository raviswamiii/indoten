import { company, seo } from "@/content/site";

/** Absolute URL when the live domain is set in content/site.ts, otherwise the bare path. */
const url = (path: string) => `${seo.siteUrl}${path}`;

/** Business details search engines read (schema.org Organization). */
const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: company.name,
  description: seo.description,
  foundingDate: company.founded,
  ...(seo.siteUrl && { url: url("/") }),
  address: {
    "@type": "PostalAddress",
    streetAddress: company.location.street,
    addressLocality: company.location.district,
    addressRegion: company.location.city,
    addressCountry: company.location.countryCode,
  },
  employee: { "@type": "Person", name: company.director, jobTitle: "Managing Director" },
};

/** <head> tags for the home page: title, description, share preview, canonical, structured data. */
export function homeHead() {
  return {
    meta: [
      { title: seo.title },
      { name: "description", content: seo.description },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: company.name },
      { property: "og:title", content: seo.shareTitle },
      { property: "og:description", content: seo.shareDescription },
      { property: "og:image", content: url(seo.shareImage) },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: url(seo.shareImage) },
      ...(seo.siteUrl ? [{ property: "og:url", content: url("/") }] : []),
    ],
    links: seo.siteUrl ? [{ rel: "canonical", href: url("/") }] : [],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(organization) }],
  };
}
