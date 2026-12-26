import Link from "next/link";
import { notFound } from "next/navigation";
import { POSTS, getPost } from "../../../lib/posts";
import { SITE_URL } from "../../../site.config";
import BreadcrumbJsonLd from "../../../components/BreadcrumbJsonLd";
import { renderRich } from "../../../components/RichText";

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const post = getPost(params.slug);
  if (!post) return { title: "Post not found" };
  const image = `/images/blog/${post.slug}.jpg`;
  return {
    title: { absolute: `${post.seoTitle || post.title} | RanaFreeTools` },
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}`, languages: { en: `${SITE_URL}/blog/${post.slug}` } },
    openGraph: { title: `${post.seoTitle || post.title} | RanaFreeTools`, description: post.description, type: "article", url: `/blog/${post.slug}`, images: [{ url: image, width: 1200, height: 630, alt: post.title }] },
    twitter: { card: "summary_large_image", title: `${post.seoTitle || post.title} | RanaFreeTools`, description: post.description, images: [image] },
  };
}

export default function PostPage({ params }) {
  const post = getPost(params.slug);
  if (!post) notFound();
  const url = `${SITE_URL}/blog/${post.slug}`;
  const imageUrl = `${SITE_URL}/images/blog/${post.slug}.jpg`;
  // Article + FAQPage + HowTo (when the post has a step-by-step procedure) —
  // generated from the post's own fields, so the markup always matches what
  // is visible on the page.
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${url}#article`,
        headline: post.title,
        description: post.description,
        image: imageUrl,
        datePublished: post.date,
        dateModified: post.date,
        author: { "@type": "Person", "@id": `${SITE_URL}/about#person`, name: "Rana Zamin", url: `${SITE_URL}/about` },
        articleSection: "Guides",
        wordCount: post.sections.reduce((n, s) => n + s.p.join(" ").split(/\s+/).length, 0),
        speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1"] },
        publisher: { "@id": `${SITE_URL}/#organization` },
        mainEntityOfPage: url,
        inLanguage: "en",
      },
      {
        "@type": "FAQPage",
        mainEntity: (post.faqs || []).map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
      ...(post.howTo
        ? [
            {
              "@type": "HowTo",
              "@id": `${url}#howto`,
              name: post.howTo.name,
              step: post.howTo.steps.map((s, i) => ({ "@type": "HowToStep", position: i + 1, name: `Step ${i + 1}`, text: s })),
            },
          ]
        : []),
    ],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <BreadcrumbJsonLd crumbs={[{ name: "Home", path: "/" }, { name: "Blog", path: "/blog" }, { name: post.title, path: `/blog/${post.slug}` }]} />
    <article>
      <p className="muted"><Link href="/blog">← Back to Blog</Link> · {post.dateLabel} · By <Link href="/about">Rana Zamin</Link>, Digital Marketer, Multan</p>
      <h1>{post.title}</h1>
      <p><b>{post.description}</b></p>
      <img src={`/images/blog/${post.slug}.jpg`} alt={post.title} width={1200} height={630} style={{ width: "100%", height: "auto", borderRadius: 12 }} />
      {post.sections.map((s, i) => (
        <section key={i}>
          <h2>{s.h}</h2>
          {s.p.map((para, j) => (
            <p key={j}>{renderRich(para)}</p>
          ))}
        </section>
      ))}
      <section className="faq">
        <h2>Frequently Asked Questions</h2>
        {post.faqs.map((f, i) => (
          <div key={i}>
            <h3>{f.q}</h3>
            <p>{f.a}</p>
          </div>
        ))}
      </section>
      <p>
        <Link href={`/tools/${post.toolSlug}`} className="btn">Try the {post.toolName} →</Link>
      </p>
      <p className="muted">More guides:</p>
      <ul>
        {POSTS.filter((p) => p.slug !== post.slug).map((p) => (
          <li key={p.slug}><Link href={`/blog/${p.slug}`}>{p.title}</Link></li>
        ))}
      </ul>
      <p className="muted">All tools: <Link href="/tools">All Tools</Link></p>
    </article>
    </>
  );
}
