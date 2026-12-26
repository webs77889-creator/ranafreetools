import Link from "next/link";
import ToolsBrowser from "../../components/ToolsBrowser";
import BreadcrumbJsonLd from "../../components/BreadcrumbJsonLd";

export const metadata = {
  title: { absolute: "All Free Online Tools & Calculators | RanaFreeTools" },
  description: "Browse all 19 free online tools in one place: calculators, text tools, image tools and more. Free, no sign-up, instant results, right in your browser.",
  alternates: { canonical: "/tools", languages: { en: "https://www.ranafreetools.online/tools" } },
  openGraph: { title: "All Free Online Tools & Calculators | RanaFreeTools", description: "Browse all 19 free online tools in one place: calculators, text tools, image tools and more. Free, no sign-up, instant results, right in your browser.", type: "website", url: "/tools", images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "RanaFreeTools — Best Free Online Tools for Everyday Tasks" }] },
  twitter: { card: "summary_large_image", title: "All Free Online Tools & Calculators | RanaFreeTools", description: "Browse all 19 free online tools in one place: calculators, text tools, image tools and more. Free, no sign-up, instant results, right in your browser.", images: ["/og-image.jpg"] },
};

export default function ToolsPage({ searchParams }) {
  const initialQ = (searchParams && searchParams.q) || "";
  // FAQPage — generated from the visible FAQ section below, so the markup
  // always matches what is on the page.
  const toolsFaqJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "FAQPage",
        mainEntity: [
          { "@type": "Question", name: "Are all the tools really free?", acceptedAnswer: { "@type": "Answer", text: "Yes. Every tool on this page is free with no sign-up, no trial and no payment — open it and use it." } },
          { "@type": "Question", name: "Do I need to create an account?", acceptedAnswer: { "@type": "Answer", text: "No. All 19 tools run in your browser without an account. Nothing is uploaded and nothing is stored." } },
          { "@type": "Question", name: "Is my data uploaded anywhere?", acceptedAnswer: { "@type": "Answer", text: "No. Calculators, text tools and image tools all process your input in your browser — your files and text never leave your device." } },
          { "@type": "Question", name: "How many tools are there?", acceptedAnswer: { "@type": "Answer", text: "19 free tools: calculators for maths, finance and health, text tools, image tools, a QR code generator and a YouTube thumbnail downloader." } },
          { "@type": "Question", name: "Can I use the tools on my phone?", acceptedAnswer: { "@type": "Answer", text: "Yes. Every tool works in a mobile browser — no app to install, nothing to download." } },
        ],
      },
    ],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(toolsFaqJsonLd) }} />
      <BreadcrumbJsonLd crumbs={[{ name: "Home", path: "/" }, { name: "All Tools", path: "/tools" }]} />
      <p className="eyebrow">RanaFreeTools</p>
      <h1>All <span className="blue-text">Free Online Tools</span></h1>
      <p className="lead">Explore our collection of simple, useful online tools for everyday tasks. Free online tools — calculators, text tools, image tools, finance and health calculators — all in one place, no signup needed.</p>
      <p>Find calculators for maths, finance and health, text tools for writers, free image tools including a passport photo maker, and developer tools like a JSON formatter. Every tool is free, private and instant — open it, use it, and get on with your work.</p>
      <h2>How to use this page</h2>
      <p>Pick a category below, or use the search to find a tool by name. Every tool opens in one click, runs in your browser and needs no sign-up: type your numbers or paste your text, read the answer, and copy it out. Nothing is uploaded, so your files and text stay on your device.</p>
      <ul>
        <li><Link href="/tools/math">Math</Link> — area, percentage, age and a scientific calculator for homework and exam practice.</li>
        <li><Link href="/tools/finance">Finance</Link> — loan EMI, compound interest and discount calculators for borrowing and saving decisions.</li>
        <li><Link href="/tools/health">Health</Link> — BMI and daily calorie needs, with the healthy weight range for your height.</li>
        <li><Link href="/tools/text">Text</Link> — word counter, lorem ipsum, text repeater and QR codes for writers and designers.</li>
        <li><Link href="/tools/image">Image</Link> — resize and compress photos, and make a passport-size photo in minutes.</li>
        <li><Link href="/tools/youtube">YouTube</Link> — download any video thumbnail in high quality for covers and slides.</li>
        <li><Link href="/tools/developer">Developer</Link> — format, validate and minify JSON, with errors shown at their exact position.</li>
        <li><Link href="/tools/education">Education</Link> — negative marking scores for entry tests and a printable weekly timetable.</li>
      </ul>
      <h2>Browse by category</h2>
      <p><Link href="/tools/math">Math</Link> · <Link href="/tools/finance">Finance</Link> · <Link href="/tools/health">Health</Link> · <Link href="/tools/text">Text</Link> · <Link href="/tools/image">Image</Link> · <Link href="/tools/youtube">YouTube</Link> · <Link href="/tools/developer">Developer</Link> · <Link href="/tools/education">Education</Link></p>
      <h2>All 19 free tools</h2>
      <ToolsBrowser initialQ={initialQ} />
      <section className="faq">
        <h2>Frequently Asked Questions</h2>
        <div>
          <h3>Are all the tools really free?</h3>
          <p>Yes. Every tool on this page is free with no sign-up, no trial and no payment — open it and use it.</p>
        </div>
        <div>
          <h3>Do I need to create an account?</h3>
          <p>No. All 19 tools run in your browser without an account. Nothing is uploaded and nothing is stored.</p>
        </div>
        <div>
          <h3>Is my data uploaded anywhere?</h3>
          <p>No. Calculators, text tools and image tools all process your input in your browser — your files and text never leave your device.</p>
        </div>
        <div>
          <h3>How many tools are there?</h3>
          <p>19 free tools: calculators for maths, finance and health, text tools, image tools, a QR code generator and a YouTube thumbnail downloader.</p>
        </div>
        <div>
          <h3>Can I use the tools on my phone?</h3>
          <p>Yes. Every tool works in a mobile browser — no app to install, nothing to download.</p>
        </div>
      </section>
    </>
  );
}
