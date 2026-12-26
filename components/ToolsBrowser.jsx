"use client";
import { useState } from "react";
import { TOOLS, CATEGORIES } from "../lib/tools";
import ToolCard from "./ToolCard";

const PILLS = ["All", ...CATEGORIES];

export default function ToolsBrowser({ initialQ = "" }) {
  const [q, setQ] = useState(initialQ);
  const [cat, setCat] = useState("All");
  const list = TOOLS.filter((t) => {
    const okCat = cat === "All" || t.category === cat;
    const okQ = (t.name + " " + t.short + " " + t.category + " " + (t.keywords || []).join(" ")).toLowerCase().includes(q.toLowerCase());
    return okCat && okQ;
  });
  return (
    <>
      <input className="search" placeholder="Search tools…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search tools" />
      <div className="pills" role="group" aria-label="Filter tools by category">
        {PILLS.map((c) => (
          <button key={c} type="button" className={`pill${cat === c ? " active" : ""}`} onClick={() => setCat(c)} aria-pressed={cat === c}>{c}</button>
        ))}
      </div>
      <p className="count-line">Showing <b>{list.length}</b> tools</p>
      <div className="grid">{list.map((t) => <ToolCard key={t.slug} tool={t} />)}</div>
      {list.length === 0 && <p>No tool matches your search. Try another keyword or category.</p>}
    </>
  );
}
