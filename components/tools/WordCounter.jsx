"use client";
import { useState, useMemo } from "react";
export default function WordCounter() {
  const [text, setText] = useState("");
  const s = useMemo(() => {
    const words = text.trim() ? text.trim().split(/\s+/) : [];
    const sentences = text.trim() ? (text.match(/[^.!?]+[.!?]+/g) || []).length : 0;
    const paras = text.trim() ? text.split(/\n\s*\n/).filter(Boolean).length : 0;
    const freq = {};
    words.forEach((w) => { const k = w.toLowerCase().replace(/[^a-z0-9]/g, ""); if (k.length > 2) freq[k] = (freq[k] || 0) + 1; });
    const top = Object.entries(freq).sort((a, b) => b[1] - a[1]).slice(0, 10);
    return { words: words.length, chars: text.length, noSpace: text.replace(/\s/g, "").length, sentences, paras, lines: text ? text.split("\n").length : 0, read: Math.ceil(words.length / 200), top };
  }, [text]);
  return (
    <div>
      <label htmlFor="wc">Write or paste your text</label>
      <textarea id="wc" value={text} onChange={(e) => setText(e.target.value)} placeholder="Type or paste text here…" />
      <p><button className="btn secondary" onClick={() => navigator.clipboard.writeText(text)}>Copy text</button> <button className="btn secondary" onClick={() => setText("")}>Clear</button></p>
      <div className="result">
        <p>Words: <b>{s.words}</b> · Characters: <b>{s.chars}</b> · Without spaces: <b>{s.noSpace}</b></p>
        <p>Sentences: {s.sentences} · Paragraphs: {s.paras} · Lines: {s.lines} · Reading time: {s.read} min</p>
      </div>
      <p><b>Most used words</b></p>
      {s.top.length ? <ul>{s.top.map(([w, c]) => <li key={w}>{w} — {c}</li>)}</ul> : <p className="muted">Start typing to see word frequency.</p>}
    </div>
  );
}
