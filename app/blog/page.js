import Link from "next/link";
import { POSTS } from "../../lib/posts";
import BreadcrumbJsonLd from "../../components/BreadcrumbJsonLd";

export const metadata = {
  title: { absolute: "Free Tools Blog — Guides, Tips & How-Tos | RanaFreeTools" },
  description: "Practical guides for RanaFreeTools: how to count words, understand your BMI, use compound interest and download YouTube thumbnails — free, no sign-up.",
  alternates: { canonical: "/blog", languages: { en: "https://www.ranafreetools.online/blog" } },
  openGraph: { title: "Free Tools Blog — Guides, Tips & How-Tos | RanaFreeTools", description: "Practical guides for RanaFreeTools: how to count words, understand your BMI, use compound interest and download YouTube thumbnails — free, no sign-up.", type: "website", url: "/blog", images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "RanaFreeTools — Best Free Online Tools for Everyday Tasks" }] },
  twitter: { card: "summary_large_image", title: "Free Tools Blog — Guides, Tips & How-Tos | RanaFreeTools", description: "Practical guides for RanaFreeTools: how to count words, understand your BMI, use compound interest and download YouTube thumbnails — free, no sign-up.", images: ["/og-image.jpg"] },
};

export default function BlogPage() {
  return (
    <>
      <BreadcrumbJsonLd crumbs={[{ name: "Home", path: "/" }, { name: "Blog", path: "/blog" }]} />
      <h1>Blog</h1>
      <p>Simple, practical guides for the tools on this site — how they work, how to use them well, and what the results mean.</p>
      <p>Each guide answers one real question: how word and character counts actually work, what your BMI number really means, how compound interest grows small savings over time, and how to download a YouTube thumbnail in high quality. The guides are written in plain language, with worked examples you can check yourself, and every guide links straight to the free tool it explains — so you can read the idea and try it in the same visit.</p>
      <p>New guides appear here first, and the most useful ones are also linked from the tool pages and the homepage. If a guide does not answer your question, or you want a guide for a different tool, tell us on the <Link href="/contact">Contact page</Link> — reader questions decide what gets written next.</p>
      <p>Every guide follows the same idea: one tool, one real question, and a worked example you can check with the tool itself. The guides do not assume any background — they explain the idea first, show the calculation or the steps, and then point out the mistakes people usually make, such as counting characters the wrong way, reading a BMI number as a diagnosis, or forgetting that compound interest needs time as well as a good rate. If you are a student, a teacher, or someone who just needs a quick answer, start with the guide for the tool you are using and work through its example once — it takes two minutes and it makes the tool much easier to use well.</p>
      <h2>Latest guides</h2>
      <div className="grid">
        {POSTS.map((post) => (
          <article key={post.slug} className="card">
            <span className="badge">{post.dateLabel}</span>
            <h3><Link href={`/blog/${post.slug}`}>{post.title}</Link></h3>
            <p>{post.description}</p>
            <p><Link href={`/blog/${post.slug}`}>Read the guide →</Link></p>
            <p className="muted">Try the tool: <Link href={`/tools/${post.toolSlug}`}>{post.toolName}</Link></p>
          </article>
        ))}
      </div>
    </>
  );
}
