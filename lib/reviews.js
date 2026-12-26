// Approved user reviews for RanaFreeTools tool pages.
//
// ONLY real reviews from real users go here. A review is added only after
// the user submits it through the on-site "Rate this tool" form AND Rana
// approves it. NEVER invent, seed, copy or buy reviews — a fake entry here
// would put false data into the schema and onto the page.
//
// With zero approved reviews for a page, getAggregate() returns null and
// the page's schema has NO aggregateRating — that is the honest state,
// not a bug. The Semrush "invalid structured data" error clears only once
// real approved reviews exist for that page.

export const REVIEWS = {
  // Example (add only real, approved reviews):
  // "bmi-calculator": [
  //   { name: "Ayesha", rating: 5, text: "Simple and fast — checked my BMI in seconds.", date: "2026-11-09" },
  // ],
};

export function getReviews(slug) {
  return REVIEWS[slug] || [];
}

export function getAggregate(slug) {
  const list = getReviews(slug);
  if (list.length === 0) return null;
  const sum = list.reduce((a, r) => a + r.rating, 0);
  return {
    average: Math.round((sum / list.length) * 10) / 10,
    count: list.length,
  };
}

// Returns { aggregateRating, review } for schema.org, or null when the page
// has no approved reviews yet. The reviews in the schema are the same ones
// shown on the page — Google requires the markup to match visible content.
export function getReviewJsonLd(slug) {
  const list = getReviews(slug);
  if (list.length === 0) return null;
  const agg = getAggregate(slug);
  return {
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: agg.average,
      reviewCount: agg.count,
      bestRating: 5,
      worstRating: 1,
    },
    review: list.map((r) => ({
      "@type": "Review",
      author: { "@type": "Person", name: r.name },
      datePublished: r.date,
      reviewRating: { "@type": "Rating", ratingValue: r.rating, bestRating: 5, worstRating: 1 },
      reviewBody: r.text,
    })),
  };
}
