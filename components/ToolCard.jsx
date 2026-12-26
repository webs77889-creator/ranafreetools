import Link from "next/link";

// Coloured icon + symbol per category (hausamusics style, text glyphs — no images).
const CATEGORY_ICON = {
  Math: { icon: "Σ", cls: "icon-blue" },
  Finance: { icon: "$", cls: "icon-orange" },
  Health: { icon: "♥", cls: "icon-pink" },
  Text: { icon: "Aa", cls: "icon-cyan" },
  Image: { icon: "▣", cls: "icon-purple" },
  YouTube: { icon: "▶", cls: "icon-red" },
  Developer: { icon: "{ }", cls: "icon-teal" },
  Education: { icon: "✎", cls: "icon-green" },
};

export default function ToolCard({ tool }) {
  const c = CATEGORY_ICON[tool.category] || { icon: "✦", cls: "icon-blue" };
  return (
    <div className="card">
      <div className="card-top">
        <span className={`tool-icon ${c.cls}`} aria-hidden="true">{c.icon}</span>
        <span className="badge">{tool.category}</span>
      </div>
      <span className="free-bar">Free</span>
      <h3><Link href={`/tools/${tool.slug}`}>{tool.name}</Link></h3>
      <p>{tool.short}</p>
      <Link href={`/tools/${tool.slug}`}>Use tool →</Link>
    </div>
  );
}
