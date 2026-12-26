"use client";
import { useState } from "react";
import Link from "next/link";
import { TOOLS } from "../lib/tools";
import { POSTS } from "../lib/posts";
import ToolCard from "../components/ToolCard";
import HeroCarousel from "../components/HeroCarousel";

const POPULAR = ["word-counter", "youtube-thumbnail-downloader", "bmi-calculator", "loan-calculator", "image-resizer", "mathkit"];

const FAQ = [
  { q: "Are these free online tools really free to use?", a: "Yes, completely. Every tool on RanaFreeTools is free, with no hidden charges, no trial period that runs out and no paid version waiting behind a lock. Open a tool, use it as often as you need, and pay nothing." },
  { q: "Do I have to sign up or make an account first?", a: "No account is needed at all. There is no registration form, no password to remember and no email address to hand over. Pick a tool, type in your numbers or text, and your answer appears straight away." },
  { q: "What happens to the text and numbers I enter?", a: "They stay with you. The tools do their work inside your own browser, so what you type or upload is not sent to our servers or stored by us. The one exception to know about is the YouTube Thumbnail Downloader, which loads the public thumbnail picture directly from YouTube so you can save it." },
  { q: "Will these tools work on my mobile phone?", a: "Yes. Each page adjusts to your screen, so the tools are comfortable to use on an Android phone, an iPhone, a tablet, a laptop or a desktop computer. Nothing needs to be installed." },
  { q: "Can I use the results for my shop, channel or client work?", a: "Yes. You are welcome to use the tools and what they produce for personal jobs, school and college work, and commercial projects too, all at no cost. Just double-check any figure before you rely on it for money or official paperwork." },
  { q: "What if the tool I need is not here yet?", a: "Tell us about it on the Contact page. New free tools are added from reader requests, and the ideas that solve a real daily problem — for students, shopkeepers, teachers or creators — are the ones that move up the list." },
  { q: "Why do some results say they are only estimates?", a: "Because a calculator can only work with the numbers you give it. A loan figure, for example, cannot know your bank's fees, and a BMI result cannot know your full health. Treat results as a helpful starting point, and confirm anything important with the official source or a qualified professional." },
];

export default function HomePage() {
  const [q, setQ] = useState("");
  const [openFaq, setOpenFaq] = useState(0);
  const list = TOOLS.filter((t) => (t.name + " " + t.short + " " + t.category).toLowerCase().includes(q.toLowerCase()));
  const popular = POPULAR.map((s) => TOOLS.find((t) => t.slug === s)).filter(Boolean);
  // FAQPage schema — generated from the SAME array rendered below, so the
  // markup always matches the visible FAQs exactly (Google's rule).
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <section className="hero">
        <HeroCarousel />
        <div className="hero-overlay" aria-hidden="true" />
        <div className="hero-copy">
          <span className="hero-badge">⚡ Free Forever · No Account · Answer in Seconds</span>
          <h1>Free Online Tools for <span className="blue-text">Everyday Tasks</span></h1>
          <p className="lead">RanaFreeTools brings together free online tools you actually need — counters, calculators, converters and helpers for text, images, study and YouTube. Each one opens in your browser and gives an answer right away. No downloads, no sign-up, no limits on how often you come back.</p>
          <div className="search-row">
            <input className="search" placeholder='Search tools... try "word counter"' value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search tools" />
            <a href="#search-results" className="btn search-btn">Search</a>
          </div>
          <p className="popular-chips">Popular: <Link href="/tools/word-counter">Word Counter</Link> · <Link href="/tools/youtube-thumbnail-downloader">YouTube Thumbnail Downloader</Link> · <Link href="/tools/bmi-calculator">BMI Calculator</Link></p>
          <div className="hero-stats">
            <div className="hero-stat"><b>{TOOLS.length}</b><span>Free Tools</span></div>
            <div className="hero-stat"><b>100%</b><span>Free Forever</span></div>
            <div className="hero-stat"><b>0</b><span>Sign-Up Needed</span></div>
            <div className="hero-stat"><b>Instant</b><span>Results in Browser</span></div>
          </div>
        </div>
        <p className="tagline hero-tagline">RanaFreeTools · Sab Tools, Ek Jagah, Bilkul Free</p>
      </section>
      <div id="search-results">
        {q ? (
          <>
            <h2>Search results</h2>
            <div className="grid">{list.map((t) => <ToolCard key={t.slug} tool={t} />)}</div>
            {list.length === 0 && <p>Nothing matched that search. Try a shorter word such as “calculator” or “counter”, or browse the categories below.</p>}
          </>
        ) : (
          <>
            <div className="section-center">
              <p className="eyebrow">Start Here</p>
              <h2>Free Online Tools People Open Most</h2>
              <p>These are the tools visitors reach for again and again. Choose one, enter your values, and finish the job in seconds — on any phone or computer, without paying a rupee.</p>
            </div>
            <div className="grid grid-3">{popular.map((t) => <ToolCard key={t.slug} tool={t} />)}</div>
            <div style={{ textAlign: "center", marginTop: 24 }}>
              <Link href="/tools" className="btn outline">View All →</Link>
            </div>
            <div style={{ textAlign: "center", marginTop: 20 }}>
              <p className="muted">Or go straight to a category: <Link href="/tools/math">Math</Link> · <Link href="/tools/finance">Finance</Link> · <Link href="/tools/health">Health</Link> · <Link href="/tools/text">Text</Link> · <Link href="/tools/image">Image</Link> · <Link href="/tools/youtube">YouTube</Link> · <Link href="/tools/developer">Developer</Link> · <Link href="/tools/education">Education</Link></p>
              <p className="muted">Hunting for one particular job? Work out the size of a plot or a room with the <Link href="/tools/area-calculator">area calculator</Link>, turn any link into a code people can scan with the <Link href="/tools/qr-code-generator">QR code generator</Link>, or make sense of a list of numbers — mean, median and standard deviation — with the <Link href="/tools/statistics-calculator">statistics calculator</Link>.</p>
            </div>
          </>
        )}
      </div>
      <section style={{ marginTop: 40 }}>
        <div className="section-center">
          <p className="eyebrow">Why RanaFreeTools</p>
          <h2>Free Online Tools Without the Fuss</h2>
          <p>No accounts to create, no files to install, no waiting. Just open a page and get the answer you came for.</p>
        </div>
        <div className="grid grid-3">
          <div className="card"><h3>Answers in seconds</h3><p>Every tool is built for one clear job, so there is nothing to learn first. Type your values and the result updates straight away, ready to copy or use.</p></div>
          <div className="card"><h3>Your data stays yours</h3><p>Calculations happen on your own device wherever that is possible. Your text, numbers and photos are not uploaded to our servers or kept by us.</p></div>
          <div className="card"><h3>Any device will do</h3><p>Phone in hand or laptop on the desk — the pages resize to fit your screen and stay easy to tap, type in and read.</p></div>
          <div className="card"><h3>Eight handy categories</h3><p>Maths, finance, health, text, image, YouTube, developer and education tools sit side by side, so the next job is usually one click away.</p></div>
          <div className="card"><h3>Made to be simple</h3><p>Plain labels, sensible defaults and worked examples on each page mean you can get a correct answer even the first time you visit.</p></div>
          <div className="card"><h3>Getting better over time</h3><p>Reader requests shape what comes next. Tools are checked, explanations are improved and new free tools join the collection as they are finished.</p></div>
        </div>
      </section>
      <section id="guides" style={{ marginTop: 48 }}>
        <div className="section-center">
          <p className="eyebrow">Learn</p>
          <h2>Guides That Explain the Numbers</h2>
          <p className="muted">A result is only useful when you understand it. These short guides walk through the formulas, show worked examples and point out the mistakes people make most often.</p>
        </div>
        <div className="grid">
          {POSTS.map((post) => (
            <article key={post.slug} className="card">
              <span className="badge">{post.dateLabel}</span>
              <h3><Link href={`/blog/${post.slug}`}>{post.title}</Link></h3>
              <p>{post.description}</p>
              <p><Link href={`/blog/${post.slug}`}>Read the guide →</Link></p>
            </article>
          ))}
        </div>
      </section>
      <section id="faq" style={{ marginTop: 48 }}>
        <div className="section-center">
          <p className="eyebrow">FAQ</p>
          <h2>Questions Visitors Ask Us</h2>
        </div>
        <div className="faq-acc">
          {FAQ.map((f, i) => (
            <div key={i} className={`faq-acc-item${openFaq === i ? " open" : ""}`}>
              <button type="button" aria-expanded={openFaq === i} onClick={() => setOpenFaq(openFaq === i ? -1 : i)}>
                {f.q}<span className="chev">▼</span>
              </button>
              <p className="answer">{f.a}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="cta-panel">
        <h2>Your Next Task Is One Click Away</h2>
        <p>Students checking marks, writers counting words, creators saving thumbnails and shopkeepers working out discounts — pick your free online tool and finish the job now.</p>
        <Link href="/tools" className="btn white">Explore All →</Link>
      </section>
    </>
  );
}
