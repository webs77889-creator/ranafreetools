import CategoryShell from "../../../components/CategoryShell";
import { getCategory, categoryJsonLd } from "../../../lib/categories";

const cat = getCategory("education");

export const metadata = {
  title: { absolute: cat.title },
  description: cat.description,
  alternates: { canonical: `/tools/${cat.slug}`, languages: { en: `https://www.ranafreetools.online/tools/${cat.slug}` } },
  openGraph: { title: cat.title, description: cat.description, type: "website", images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "RanaFreeTools — Best Free Online Tools for Everyday Tasks" }], url: `/tools/${cat.slug}` },
  twitter: { card: "summary_large_image", images: ["/og-image.jpg"], title: cat.title, description: cat.description },
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(categoryJsonLd(cat)) }} />
      <CategoryShell category={cat} />
    </>
  );
}
