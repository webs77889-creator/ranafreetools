"use client";
import { useState } from "react";
export default function TextRepeater() {
  const [text, setText] = useState("Hello");
  const [n, setN] = useState(10);
  const [sep, setSep] = useState("newline");
  const [customSep, setCustomSep] = useState(", ");
  const [numbering, setNumbering] = useState(false);
  const [prefix, setPrefix] = useState("");
  const [suffix, setSuffix] = useState("");
  const [out, setOut] = useState("");
  const go = () => {
    const count = Math.min(10000, Math.max(1, n || 1));
    const s = sep === "newline" ? "\n" : sep === "space" ? " " : sep === "comma" ? ", " : customSep;
    const parts = Array.from({ length: count }, (_, i) => `${numbering ? `${i + 1}. ` : ""}${prefix}${text}${suffix}`);
    setOut(parts.join(s));
  };
  return (
    <div>
      <label>Text to repeat</label>
      <input value={text} onChange={(e) => setText(e.target.value)} />
      <div className="row">
        <div><label>Repeat (max 10,000)</label><input type="number" value={n} onChange={(e) => setN(+e.target.value || 0)} /></div>
        <div><label>Separator</label><select value={sep} onChange={(e) => setSep(e.target.value)}><option value="newline">New line</option><option value="space">Space</option><option value="comma">Comma</option><option value="custom">Custom</option></select></div>
      </div>
      {sep === "custom" && <div><label>Custom separator</label><input value={customSep} onChange={(e) => setCustomSep(e.target.value)} /></div>}
      <div className="row">
        <div><label>Prefix</label><input value={prefix} onChange={(e) => setPrefix(e.target.value)} /></div>
        <div><label>Suffix</label><input value={suffix} onChange={(e) => setSuffix(e.target.value)} /></div>
      </div>
      <label><input type="checkbox" checked={numbering} onChange={(e) => setNumbering(e.target.checked)} /> Add numbering (1. 2. 3.…)</label>
      <p><button className="btn" onClick={go}>Repeat</button> {out && <><button className="btn secondary" onClick={() => navigator.clipboard.writeText(out)}>Copy</button> <a className="btn secondary" href={URL.createObjectURL(new Blob([out], { type: "text/plain" }))} download="repeated-text.txt">Download</a></>}</p>
      {out && <><label>Result ({out.length.toLocaleString()} characters)</label><textarea readOnly value={out} style={{ minHeight: 180 }} /></>}
    </div>
  );
}
