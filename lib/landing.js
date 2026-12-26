import { SITE_URL } from "../site.config";
import { getReviewJsonLd } from "./reviews";

// JSON-LD for keyword landing pages (same shape as tool pages: WebApplication
// + BreadcrumbList + FAQPage). Landing pages are NOT in lib/tools.js, so the
// tool count stays 18 — they reuse an existing tool's logic with preset values.
// hub: the category hub name (e.g. "Image") shown in the visible breadcrumb —
// the BreadcrumbList must match the visible trail (Home / All Tools / Hub / Page).
export function landingJsonLd({ slug, name, description, category, hub, features, faqs, dateModified, steps }) {
  const url = `${SITE_URL}/tools/${slug}`;
  // aggregateRating/review appear ONLY with real approved reviews.
  const reviewData = getReviewJsonLd(slug) || {};
  const crumbs = [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "All Tools", item: `${SITE_URL}/tools` },
  ];
  if (hub) crumbs.push({ "@type": "ListItem", position: 3, name: hub, item: `${SITE_URL}/tools/${hub.toLowerCase()}` });
  crumbs.push({ "@type": "ListItem", position: crumbs.length + 1, name, item: url });
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        "@id": `${url}#app`,
        name,
        url,
        description,
        applicationCategory: category || "UtilitiesApplication",
        operatingSystem: "Any",
        browserRequirements: "Requires JavaScript",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        isAccessibleForFree: true,
        author: { "@id": `${SITE_URL}/#organization` },
        publisher: { "@id": `${SITE_URL}/#organization` },
        inLanguage: "en",
        featureList: features || [],
        dateModified: dateModified || "2026-12-20",
        ...reviewData,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: crumbs,
      },
      {
        "@type": "FAQPage",
        mainEntity: (faqs || []).map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
      ...(steps && steps.length
        ? [
            {
              "@type": "HowTo",
              name: `How to use the ${name}`,
              step: steps.map((s, i) => ({ "@type": "HowToStep", position: i + 1, text: s })),
            },
          ]
        : []),
      {
        "@type": "WebPage",
        "@id": url,
        url,
        name,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${url}#app` },
        speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", ".lead"] },
      },
    ],
  };
}
