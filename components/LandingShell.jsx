import Link from "next/link";
import { getTool } from "../lib/tools";
import { getReviews, getAggregate } from "../lib/reviews";
import ToolCard from "./ToolCard";
import RateTool from "./RateTool";
import { renderRich } from "./RichText";

// Shared shell for keyword landing pages (Task 5): a preset version of an
// existing tool plus original content — same look as ToolShell, but the data
// comes from the page file, not lib/tools.js.
export default function LandingShell({ slug, title, lead, mainTool, children, sections, faqs, related, relatedPages, author, category }) {
  const relatedTools = (related || []).map((slug) => getTool(slug)).filter(Boolean);
  const reviews = slug ? getReviews(slug) : [];
  const agg = slug ? getAggregate(slug) : null;
  return (
    <article>
      <nav aria-label="Breadcrumb"><p className="muted"><Link href="/">Home</Link> / <Link href="/tools">All tools</Link> / {category ? (<><Link href={`/tools/${category.toLowerCase()}`}>{category}</Link> / </>) : null}{title}</p></nav>
      <div className="tool-head">
        <p className="eyebrow">RanaFreeTools · Free online tool</p>
        <h1>{title}</h1>
        <p className="lead">{lead}</p>
        <p><span className="badge free">Free · No signup · Instant</span></p>
      </div>
      <div className="toolbox">{children}</div>
      {author && (
        <p className="muted">Written and reviewed by <Link href="/about">Rana Zamin</Link>, Digital Marketer, Multan, Pakistan.</p>
      )}
      {(sections || []).map((s, i) => (
        <section key={i}>
          <h2>{s.h2}</h2>
          {s.steps ? <ol>{s.steps.map((st, j) => <li key={j}>{st}</li>)}</ol> : null}
          {(s.paragraphs || []).map((p, j) => <p key={j}>{renderRich(p)}</p>)}
          {(s.bullets || []).length > 0 && (
            <ul>{s.bullets.map((b, k) => <li key={k}>{b}</li>)}</ul>
          )}
        </section>
      ))}
      <section className="faq">
        <h2>Frequently Asked Questions</h2>
        {(faqs || []).map((f, i) => (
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
      {slug ? <RateTool slug={slug} toolName={title} /> : null}
      {mainTool && (
        <p>Looking for the full tool? Use the <Link href={`/tools/${mainTool.slug}`}>{mainTool.name}</Link> — free, no sign-up, with more sizes and options.</p>
      )}
      {relatedTools.length > 0 && (
        <section className="related">
          <h2>Related free tools</h2>
          <div className="grid">
            {relatedTools.map((r) => <ToolCard key={r.slug} tool={r} />)}
          </div>
          {(relatedPages || []).length > 0 && (
            <p>Related pages: {(relatedPages || []).map((p, i) => (
              <span key={p.slug}>{i > 0 ? " · " : ""}<Link href={`/tools/${p.slug}`}>{p.name}</Link></span>
            ))}</p>
          )}
        </section>
      )}
      <p>Looking for something else? Browse <Link href="/tools">all free tools</Link>.</p>
    </article>
  );
}
