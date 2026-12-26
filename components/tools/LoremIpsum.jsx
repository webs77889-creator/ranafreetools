"use client";
import { useState } from "react";
const SENT = ["Lorem ipsum dolor sit amet, consectetur adipiscing elit.", "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.", "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.", "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore.", "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."];
const WORDS = "lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua enim ad minim veniam quis nostrud exercitation ullamco laboris".split(" ");
export default function LoremIpsum() {
  const [unit, setUnit] = useState("paragraphs");
  const [count, setCount] = useState(3);
  const [out, setOut] = useState("");
  const gen = () => {
    if (unit === "paragraphs") setOut(Array.from({ length: count }, () => SENT.join(" ")).join("\n\n"));
    else if (unit === "sentences") setOut(Array.from({ length: count }, (_, i) => SENT[i % SENT.length]).join(" "));
    else setOut(Array.from({ length: count }, (_, i) => WORDS[i % WORDS.length]).join(" "));
  };
  return (
    <div>
      <div className="row">
        <div><label>Unit</label><select value={unit} onChange={(e) => setUnit(e.target.value)}><option value="paragraphs">Paragraphs</option><option value="sentences">Sentences</option><option value="words">Words</option></select></div>
        <div><label>How many</label><input type="number" min="1" max="100" value={count} onChange={(e) => setCount(+e.target.value || 1)} /></div>
      </div>
      <p><button className="btn" onClick={gen}>Generate</button> {out && <button className="btn secondary" onClick={() => navigator.clipboard.writeText(out)}>Copy</button>}</p>
      {out && <><label>Generated text</label><textarea readOnly value={out} style={{ minHeight: 180 }} /></>}
    </div>
  );
}
