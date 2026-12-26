import "./globals.css";
import Link from "next/link";
import Script from "next/script";
import SiteNav from "../components/SiteNav";
import BackToTop from "../components/BackToTop";
import { SITE_NAME, TAGLINE, SITE_URL, CONTACT_EMAIL, GA_MEASUREMENT_ID } from "../site.config";
import { TOOLS } from "../lib/tools";
import { CATEGORIES_DATA } from "../lib/categories";

export const viewport = { themeColor: [{ media: "(prefers-color-scheme: light)", color: "#4f46e5" }, { media: "(prefers-color-scheme: dark)", color: "#0b1220" }] };

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Free Online Tools — Calculators & More | RanaFreeTools", template: "%s | RanaFreeTools" },
  description: "Free online tools: word counter, BMI & loan calculator, image resizer, QR code generator and YouTube thumbnail downloader. No sign-up, fast and private.",
  alternates: { canonical: "/", languages: { en: SITE_URL }, types: { "application/rss+xml": [{ url: "/feed.xml", title: "RanaFreeTools Blog" }] } },
  openGraph: { siteName: SITE_NAME, type: "website", locale: "en_US", url: SITE_URL, title: "Free Online Tools — Calculators & More | RanaFreeTools", description: "Free online tools: word counter, BMI & loan calculator, image resizer, QR code generator and YouTube thumbnail downloader. No sign-up, fast and private.", images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "RanaFreeTools — Best Free Online Tools for Everyday Tasks" }] },
  twitter: { card: "summary_large_image", title: "Free Online Tools — Calculators & More | RanaFreeTools", description: "Free online tools: word counter, BMI & loan calculator, image resizer, QR code generator and YouTube thumbnail downloader. No sign-up, fast and private.", images: ["/og-image.jpg"] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
};

const ORG_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: SITE_NAME, url: SITE_URL, logo: `${SITE_URL}/images/rana-logo.png`, slogan: TAGLINE, description: "Free online tools for everyday tasks — calculators, text tools, image tools, finance and health calculators. 100% free, no sign-up.", email: CONTACT_EMAIL, foundingDate: "2026", areaServed: "Worldwide", knowsAbout: ["Free online tools", "Calculators", "Text tools", "Image tools", "Finance calculators", "Health calculators", "Exam tools"], founder: { "@id": `${SITE_URL}/about#person` }, contactPoint: { "@type": "ContactPoint", email: CONTACT_EMAIL, contactType: "customer support" }, sameAs: ["https://github.com/pro951410-create", "https://dev.to/pro951410create", "https://hashnode.com/@ranazamin", "https://www.producthunt.com/@ranafreetools", "https://gitlab.com/pro951410-create", "https://stackoverflow.com/users/33310421/ranafreetools", "https://www.pinterest.com/ranafreetools/"] },
    { "@type": "WebSite", "@id": `${SITE_URL}/#website`, url: SITE_URL, name: SITE_NAME, description: "Best free online tools for everyday tasks — calculators, text tools, image tools, finance and health tools. 100% free, no sign-up, instant results.", publisher: { "@id": `${SITE_URL}/#organization` }, inLanguage: "en", potentialAction: { "@type": "SearchAction", target: { "@type": "EntryPoint", urlTemplate: `${SITE_URL}/tools?q={search_term_string}` }, "query-input": "required name=search_term_string" } },
  ],
};

const POPULAR_FOOTER = ["word-counter", "youtube-thumbnail-downloader", "bmi-calculator", "loan-calculator", "image-resizer", "mathkit", { slug: "emi-calculator", name: "EMI Calculator" }, "age-calculator", "percentage-calculator", "qr-code-generator", "calorie-calculator", { slug: "statistics-calculator", name: "Statistics Calculator" }];

// Every tool page gets a sitewide footer link: pages not in Popular live here
// so no tool is left with only hub/related in-links (audit 13 Dec 2026).
const MORE_FOOTER = ["image-to-pdf-converter", "lorem-ipsum-generator", "area-calculator", "json-formatter", "time-table-maker", "discount-calculator", "compound-interest-calculator", { slug: "compress-image-to-20kb", name: "Compress Image to 20KB" }, { slug: "compress-image-to-50kb", name: "Compress Image to 50KB" }, { slug: "compress-image-to-100kb", name: "Compress Image to 100KB" }, { slug: "compress-image-to-200kb", name: "Compress Image to 200KB" }, { slug: "passport-size-photo-maker", name: "Passport Size Photo Maker" }, { slug: "mdcat-negative-marking-calculator", name: "MDCAT Negative Marking Calculator" }, { slug: "ecat-negative-marking-calculator", name: "ECAT Negative Marking Calculator" }];

export default function RootLayout({ children }) {
  const popular = POPULAR_FOOTER.map((s) => (typeof s === "string" ? TOOLS.find((t) => t.slug === s) : s)).filter(Boolean);
  const more = MORE_FOOTER.map((s) => (typeof s === "string" ? TOOLS.find((t) => t.slug === s) : s)).filter(Boolean);
  return (
    <html lang="en">
      <head>
        <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5174899061326605" crossOrigin="anonymous"></script>
      </head>
      <body>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("rft-theme");if(!t&&window.matchMedia&&matchMedia("(prefers-color-scheme: dark)").matches)t="dark";if(t)document.documentElement.setAttribute("data-theme",t);}catch(e){}})();`,
          }}
        />
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`} strategy="lazyOnload" />
        <Script
          id="ga4"
          strategy="lazyOnload"
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${GA_MEASUREMENT_ID}');`,
          }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ORG_SCHEMA) }} />
        <header className="site">
          <SiteNav />
        </header>
        <main>{children}</main>
        <footer className="site">
          <div className="footer-inner">
            <div className="footer-grid">
              <div className="footer-col footer-brand">
                <div className="footer-logo">
                  <span className="logo-mark">⚡</span>
                  Rana<span className="blue-text">FreeTools</span>
                </div>
                <p>The best free online utilities for writers, students and creators — word counter, BMI calculator, loan calculator, image resizer, YouTube thumbnail downloader and more. Fast, private and free forever — no sign-up.</p>
                <p>Built by <Link href="/about">Rana Zamin</Link>, Digital Marketer, Local SEO Expert &amp; WordPress Developer.</p>
                <p>Contact us: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></p>
              </div>
              <div className="footer-col">
                <h3>Popular</h3>
                <ul>
                  {popular.map((t) => (
                    <li key={t.slug}><Link href={`/tools/${t.slug}`}>{t.name}</Link></li>
                  ))}
                  <li><Link href="/tools">All →</Link></li>
                </ul>
              </div>
              <div className="footer-col">
                <h3>Categories</h3>
                <ul>
                  {CATEGORIES_DATA.map((c) => (
                    <li key={c.slug}><Link href={`/tools/${c.slug}`}>{c.name}</Link></li>
                  ))}
                </ul>
              </div>
              <div className="footer-col">
                <h3>More tools</h3>
                <ul>
                  {more.map((t) => (
                    <li key={t.slug}><Link href={`/tools/${t.slug}`}>{t.name}</Link></li>
                  ))}
                </ul>
              </div>
              <div className="footer-col">
                <h3>Quick Links</h3>
                <ul>
                  <li><Link href="/">Home</Link></li>
                  <li><Link href="/tools">All</Link></li>
                  <li><Link href="/about">About Us</Link></li>
                  <li><Link href="/contact">Contact Us</Link></li>
                  <li><Link href="/blog">Blog</Link></li>
                  <li><Link href="/#faq">FAQ</Link></li>
                </ul>
              </div>
              <div className="footer-col">
                <h3>Legal</h3>
                <ul>
                  <li><Link href="/privacy">Privacy Policy</Link></li>
                  <li><Link href="/terms">Terms &amp; Conditions</Link></li>
                  <li><Link href="/disclaimer">Disclaimer</Link></li>
                  <li><Link href="/sitemap.xml">Sitemap</Link></li>
                </ul>
              </div>
            </div>
            <div className="footer-bottom">
              <span>© 2026 {SITE_NAME}. All rights reserved. · {TAGLINE}</span>
              <span><Link href="/privacy">Privacy</Link> · <Link href="/terms">Terms</Link> · <Link href="/contact">Contact</Link></span>
            </div>
          </div>
        </footer>
        <BackToTop />
      </body>
    </html>
  );
}
