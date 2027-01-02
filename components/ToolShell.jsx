import Link from "next/link";
import { getTool } from "../lib/tools";
import { getReviews, getAggregate } from "../lib/reviews";
import { renderRich } from "./RichText";
import { POSTS } from "../lib/posts";
import ToolCard from "./ToolCard";
import RateTool from "./RateTool";

export default function ToolShell({ tool, children }) {
  const related = (tool.related || []).map((slug) => getTool(slug)).filter(Boolean);
  const guide = POSTS.find((p) => p.toolSlug === tool.slug);
  const reviews = getReviews(tool.slug);
  const agg = getAggregate(tool.slug);
  const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  // dateModified matches the WebApplication JSON-LD in app/tools/[slug]/page.js:
  // all tool pages changed in the 13 Nov 2026 file-26 fixes.
  const dateModified = "2027-01-02";
  const toc = [
    { id: "how-to-use", label: `How to use the ${tool.name}` },
    ...(tool.example ? [{ id: "how-it-works", label: "How it works" }] : []),
    ...(tool.whoUses ? [{ id: "common-uses", label: "Common uses" }] : []),
    { id: "about", label: `About ${tool.name}` },
    ...(tool.longForm || []).map((s) => ({ id: slugify(s.h2), label: s.h2 })),
    ...(tool.tips ? [{ id: "tips", label: "Tips" }] : []),
    { id: "faq", label: "Frequently Asked Questions" },
  ];
  return (
    <article>
      <nav aria-label="Breadcrumb"><p className="muted"><Link href="/">Home</Link> / <Link href="/tools">All tools</Link> / <Link href={`/tools/${tool.category.toLowerCase()}`}>{tool.category}</Link> / {tool.name}</p></nav>
      <div className="tool-head">
        <p className="eyebrow">RanaFreeTools · Free online tool</p>
        <h1>{tool.h1 || tool.name}</h1>
        <p className="lead">{tool.intro || tool.description}</p>
        <p><span className="badge free">Free · No signup · Instant</span></p>
        <p className="muted">Written and reviewed by <Link href="/about">Rana Zamin</Link>, Digital Marketer, Multan, Pakistan. Last updated <time dateTime={dateModified}>December 2026</time>.</p>
      </div>
      <div className="toolbox">{children}</div>
      <nav className="toc" aria-label="On this page">
        <h2>On this page</h2>
        <ul>{toc.map((t) => <li key={t.id}><a href={`#${t.id}`}>{t.label}</a></li>)}</ul>
      </nav>
      <section id="how-to-use">
        <h2>How to use the {tool.name}</h2>
        <ol>{tool.howTo.map((s, i) => <li key={i}>{s}</li>)}</ol>
      </section>
      {tool.example && (
        <section id="how-it-works">
          <h2>How it works</h2>
          <p>{tool.example}</p>
        </section>
      )}
      {tool.whoUses && (
        <section id="common-uses">
          <h2>Common uses</h2>
          <p>{tool.whoUses}</p>
        </section>
      )}
      {(tool.extraSections || []).map((s, i) => (
        <section key={i} id={slugify(s.h)}>
          <h2>{s.h}</h2>
          <p>{s.p}</p>
        </section>
      ))}
      <section id="about">
        <h2>About {tool.name}</h2>
        <p>{tool.description} Everything runs in your browser, so your data stays private and results appear instantly. No signup and no payment — free to use.</p>
        {tool.image && (
          <figure>
            <img src={tool.image} alt={tool.seoTitle} width={900} height={672} style={{ width: "100%", height: "auto", borderRadius: 12 }} />
          </figure>
        )}
      </section>
      {(tool.longForm || []).map((s, i) => (
        <section key={i} id={slugify(s.h2)}>
          <h2>{s.h2}</h2>
          {s.paragraphs.map((p, j) => <p key={j}>{renderRich(p)}</p>)}
          {(s.bullets || []).length > 0 && (
            <ul>{s.bullets.map((b, k) => <li key={k}>{b}</li>)}</ul>
          )}
        </section>
      ))}
      {tool.tips && (
        <section id="tips">
          <h2>Tips</h2>
          <ul>{tool.tips.map((t, i) => <li key={i}>{t}</li>)}</ul>
        </section>
      )}
      <section className="faq" id="faq">
        <h2>Frequently Asked Questions</h2>
        {tool.faqs.map((f, i) => (
          <div key={i}><h3>{f.q}</h3><p>{f.a}</p></div>
        ))}
      </section>
      {reviews.length > 0 && (
        <section>
          <h2>Reviews</h2>
          <p><b>★ {agg.average} out of 5</b> · based on {agg.count} review{agg.count > 1 ? "s" : ""}</p>
          {reviews.map((r, i) => (
            <div key={i}>
              <p>{"★".repeat(r.rating)}{"☆".repeat(5 - r.rating)} · <b>{r.name}</b> · {r.date}</p>
              {r.text ? <p>{r.text}</p> : null}
            </div>
          ))}
        </section>
      )}
      <RateTool slug={tool.slug} toolName={tool.name} />
      {tool.disclaimer && (
        <section>
          <h2>Important note</h2>
          <p>{tool.disclaimer}</p>
        </section>
      )}
      {guide && (
        <section>
          <h2>Related guide</h2>
          <p>Learn more in our guide: <Link href={`/blog/${guide.slug}`}>{guide.title}</Link> — {guide.description}</p>
        </section>
      )}
      {related.length > 0 && (
        <section className="related">
          <h2>Related free tools</h2>
          <div className="grid">
            {related.map((r) => <ToolCard key={r.slug} tool={r} />)}
          </div>
          {(tool.relatedPages || []).length > 0 && (
            <p>Related pages: {(tool.relatedPages || []).map((p, i) => (
              <span key={p.slug}>{i > 0 ? " · " : ""}<Link href={`/tools/${p.slug}`}>{p.name}</Link></span>
            ))}</p>
          )}
        </section>
      )}
      <p>Looking for something else? Browse <Link href="/tools">all free tools</Link>.</p>
    </article>
  );
}
