import { SITE_URL } from "../site.config";

// Renders a schema.org BreadcrumbList. crumbs: [{ name, path }] —
// path "/" for Home, "/tools" etc. for the rest.
export default function BreadcrumbJsonLd({ crumbs }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: c.path === "/" ? `${SITE_URL}/` : `${SITE_URL}${c.path}`,
    })),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
