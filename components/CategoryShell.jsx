import Link from "next/link";
import { getTool } from "../lib/tools";
import { CATEGORIES_DATA } from "../lib/categories";
import { renderRich } from "./RichText";
import ToolCard from "./ToolCard";

export default function CategoryShell({ category }) {
  const tools = (category.tools || []).map((slug) => getTool(slug)).filter(Boolean);
  const others = CATEGORIES_DATA.filter((c) => c.slug !== category.slug);
  return (
    <article>
      <p className="muted"><Link href="/">Home</Link> / <Link href="/tools">All tools</Link> / {category.name}</p>
      <p className="eyebrow">RanaFreeTools · {category.name} tools</p>
      <h1>{category.title.replace(" | RanaFreeTools", "")}</h1>
      <p className="lead">{category.description}</p>
      <p className="muted">Written and reviewed by <Link href="/about">Rana Zamin</Link>, Digital Marketer, Multan, Pakistan. Last updated <time dateTime="2026-11-12">November 2026</time>.</p>
      {category.intro.map((p, i) => <p key={i}>{renderRich(p)}</p>)}
      <section>
        <h2>{category.name} tools</h2>
        <div className="grid">
          {tools.map((t) => <ToolCard key={t.slug} tool={t} />)}
        </div>
        {(category.relatedPages || []).length > 0 && (
          <p>Related pages: {category.relatedPages.map((p, i) => (
            <span key={p.slug}>{i > 0 ? " · " : ""}<Link href={`/tools/${p.slug}`}>{p.name}</Link></span>
          ))}</p>
        )}
      </section>
      <section className="faq">
        <h2>Frequently Asked Questions</h2>
        {category.faqs.map((f, i) => (
          <div key={i}><h3>{f.q}</h3><p>{f.a}</p></div>
        ))}
      </section>
      <section>
        <h2>Browse other categories</h2>
        <p>{others.map((c, i) => (
          <span key={c.slug}>{i > 0 ? " · " : ""}<Link href={`/tools/${c.slug}`}>{c.name}</Link></span>
        ))}</p>
        <p>Or browse <Link href="/tools">all 19 free tools</Link>.</p>
      </section>
    </article>
  );
}
