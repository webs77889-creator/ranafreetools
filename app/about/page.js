import Link from "next/link";
import BreadcrumbJsonLd from "../../components/BreadcrumbJsonLd";
import { SITE_URL } from "../../site.config";

export const metadata = {
  title: { absolute: "About RanaFreeTools — Free Online Tools by Rana Zamin" },
  description: "Meet Rana Zamin from Multan, Pakistan, the maker behind RanaFreeTools: 19 free online tools in 8 categories, no sign-up, with your data staying in your browser.",
  alternates: { canonical: "/about", languages: { en: "https://www.ranafreetools.online/about" } },
  openGraph: { title: "About RanaFreeTools — Free Online Tools by Rana Zamin", description: "Meet Rana Zamin from Multan, Pakistan, the maker behind RanaFreeTools: 19 free online tools in 8 categories, no sign-up, with your data staying in your browser.", type: "website", url: "/about", images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "RanaFreeTools — Best Free Online Tools for Everyday Tasks" }] },
  twitter: { card: "summary_large_image", title: "About RanaFreeTools — Free Online Tools by Rana Zamin", description: "Meet Rana Zamin from Multan, Pakistan, the maker behind RanaFreeTools: 19 free online tools in 8 categories, no sign-up, with your data staying in your browser.", images: ["/og-image.jpg"] },
};

const PROFILES = [
  { name: "GitHub", url: "https://github.com/pro951410-create" },
  { name: "dev.to", url: "https://dev.to/pro951410create" },
  { name: "Hashnode", url: "https://hashnode.com/@ranazamin" },
  { name: "Product Hunt", url: "https://www.producthunt.com/@ranafreetools" },
  { name: "GitLab", url: "https://gitlab.com/pro951410-create" },
  { name: "Stack Overflow", url: "https://stackoverflow.com/users/33310421/ranafreetools" },
  { name: "Pinterest", url: "https://www.pinterest.com/ranafreetools/" },
];

const ABOUT_FAQS = [
  { q: "Who is behind RanaFreeTools?", a: "One person: Rana Zamin, a digital marketer from Multan, Pakistan. The tools here began as things he needed for his own study, client work and daily tasks. Publishing them free means a student, writer or creator facing the same job can finish it just as quickly." },
  { q: "Why is every tool free — where is the catch?", a: "There is no catch in the tools themselves: no accounts, no paywalls and no trial limits. Running a website still costs money, so the site may show advertising from third-party networks to help cover hosting and development. The tools stay free either way." },
  { q: "Does the site keep what I type into a tool?", a: "No. Most tools do their work inside your browser, so your text, numbers and photos stay on your own device and are never uploaded to our servers. The YouTube Thumbnail Downloader is the exception people ask about — it simply loads the public thumbnail image directly from YouTube." },
  { q: "I found a mistake, or I want a new tool. What should I do?", a: "Send a message to digitalmarketingskills46@gmail.com or use the Contact page. Tell us the tool name and the values you entered, and a confirmed mistake gets fixed. Requests from readers also decide which tool gets built next." },
];

export default function Page() {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${SITE_URL}/about#person`,
        name: "Rana Zamin",
        jobTitle: "Digital Marketer & Web Developer",
        description: "Rana Zamin is a digital marketer and web developer based in Multan, Pakistan. He created RanaFreeTools, a website of free online tools that need no sign-up.",
        email: "digitalmarketingskills46@gmail.com",
        knowsAbout: ["Local SEO", "Digital marketing", "WordPress development", "Free online tools"],
        worksFor: { "@id": `${SITE_URL}/#organization` },
        url: `${SITE_URL}/about`,
        sameAs: PROFILES.map((p) => p.url),
      },
      {
        "@type": "FAQPage",
        mainEntity: ABOUT_FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
      <BreadcrumbJsonLd crumbs={[{ name: "Home", path: "/" }, { name: "About Us", path: "/about" }]} />
      <h1>About RanaFreeTools</h1>
      <p>One person, one simple promise: useful free online tools that open fast, ask for nothing and give you a clear answer. Maths, finance, health, text, images, YouTube, developer and education helpers — all in one place, all free.</p>

      <h2>Meet the maker</h2>
      <p>RanaFreeTools is made and looked after by Rana Zamin, a digital marketer from Multan, Pakistan. Almost every tool here exists because Rana needed it himself first — checking a percentage for study, counting words for a piece of writing, resizing an image for client work, or working out a figure for an everyday task. Once a tool solved his problem, it made sense to publish it, because someone else is always facing the same small job. There is no large company or big team behind the site. It is one person building in the open, reading reader messages, and fixing what people report.</p>

      <h2>Why the site was rebuilt</h2>
      <p>This is not Rana's first tools website. His earlier site, MasterKit, became impossible to reach when access to it was lost, and with it went the collection he had built there. In 2026 he chose to start again properly rather than give up on the idea: RanaFreeTools is that rebuild, made from scratch. The same kind of free tools returned, but this time each page was written with fuller explanations, worked examples and honest notes about what a result can and cannot tell you. The rebuild also set the pace the site still follows — tools arrive one at a time, only when each is finished and checked, never half-ready.</p>

      <h2>The collection today</h2>
      <p>Right now the site offers 19 free tools across 8 categories — maths, finance, health, text, image, YouTube, developer and education — along with 7 practical guides in the blog that explain the thinking behind the numbers. Every tool runs in the browser and none of them asks you to sign up. The pages people return to most are the Word Counter, the BMI Calculator, the Loan Calculator, the Image Resizer and MathKit, the scientific calculator toolkit. If you are new here, those five are a good place to see how the site works: open one, enter your values, and read the short explanation under the result.</p>

      <h2>What we believe about free tools</h2>
      <p>A small daily task should not need an account, a payment or a download. Counting words, checking a discount, shrinking a photo for a form — these are jobs that take seconds, and the tool should respect that. So the rule here is simple: if a tool can be free, it stays free. No paywalls appear halfway through, no result is locked behind registration, and most tools never send your input anywhere at all, because the work happens on your own device.</p>

      <h2>A tour of the categories</h2>
      <ul>
        <li>Maths and education — MathKit for scientific calculations, plus percentage, area and negative marks calculators and a printable time table maker for study planning.</li>
        <li>Finance and health — loan, compound interest and discount calculators for money questions, with BMI and daily calorie estimators for a first look at health numbers.</li>
        <li>Text and developer — a word counter for writers, a text repeater, a lorem ipsum generator for layouts, and a JSON formatter and validator for checking data.</li>
        <li>Image and YouTube — an image resizer and compressor, a passport photo maker for application forms, and a YouTube thumbnail downloader for creators.</li>
      </ul>

      <h2>How a tool page works</h2>
      <p>Open any tool and the working happens in your browser. Type your text, paste your JSON or choose your image, and the processing takes place on your phone or computer — the content you enter is not uploaded to our servers. Under each tool you will also find how to use it, a worked example, practical tips and answers to common questions, because a number on its own is rarely the whole story.</p>

      <h2>Honest about accuracy</h2>
      <p>A calculator gives an estimate, not professional advice, and this site says so plainly. A loan result is a planning figure, not a bank's offer. A BMI result is a screening number, not a diagnosis. An exam score depends on the official marking scheme for your exam and your year, and schemes do change. That is why tool pages explain their formulas and their limits. When a result really matters — borrowing money, a health decision, an exam form — check it against the official source before acting. And if you ever spot a wrong answer, tell us the numbers you entered; that single detail is the fastest route to a fix.</p>

      <h2>Keeping the site free</h2>
      <p>Hosting and development are not free, even when the tools are. To help cover those costs, RanaFreeTools may display advertising from third-party networks such as Google AdSense. Ads sit apart from tool results so they cannot be confused with your answer, and misleading or inappropriate advertising is not welcome here. How advertising cookies work, and how you can control them, is explained in the Privacy Policy.</p>

      <h2>Frequently Asked Questions</h2>
      {ABOUT_FAQS.map((f, i) => (
        <div key={i}>
          <h3>{f.q}</h3>
          <p>{f.a}</p>
        </div>
      ))}

      <h2>Find RanaFreeTools elsewhere</h2>
      <p>
        {PROFILES.map((p, i) => (
          <span key={p.url}>{i > 0 ? " · " : ""}<a href={p.url} target="_blank" rel="noopener noreferrer">{p.name}</a></span>
        ))}
      </p>

      <h2>Say hello</h2>
      <p>Spotted a mistake, dreaming of a tool that does not exist yet, or stuck on what a result means? Write to <a href="mailto:digitalmarketingskills46@gmail.com">digitalmarketingskills46@gmail.com</a>. Messages from readers genuinely shape what gets fixed and what gets built next — this site grows one useful request at a time.</p>
    </>
  );
}
