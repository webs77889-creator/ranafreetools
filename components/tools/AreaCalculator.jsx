"use client";
import { useState } from "react";
const CONV = { sqft: 1, sqyd: 9, acre: 43560, kanal: 5445, marla: 272.25, hectare: 107639, sqm: 10.7639 };
export default function AreaCalculator() {
  const [shape, setShape] = useState("rectangle");
  const [a, setA] = useState(20);
  const [b, setB] = useState(30);
  const [r, setR] = useState(10);
  let sqft = 0;
  if (shape === "rectangle") sqft = a * b;
  if (shape === "square") sqft = a * a;
  if (shape === "circle") sqft = Math.PI * r * r;
  if (shape === "triangle") sqft = 0.5 * a * b;
  const fmt = (n) => n.toLocaleString("en-US", { maximumFractionDigits: 2 });
  return (
    <div>
      <label>Shape</label>
      <select value={shape} onChange={(e) => setShape(e.target.value)}>
        <option value="rectangle">Rectangle (length × width)</option>
        <option value="square">Square (side × side)</option>
        <option value="circle">Circle (radius)</option>
        <option value="triangle">Triangle (½ × base × height)</option>
      </select>
      {shape === "circle" ? (
        <div><label>Radius (ft)</label><input type="number" value={r} onChange={(e) => setR(+e.target.value || 0)} /></div>
      ) : (
        <div className="row">
          <div><label>{shape === "square" ? "Side (ft)" : shape === "triangle" ? "Base (ft)" : "Length (ft)"}</label><input type="number" value={a} onChange={(e) => setA(+e.target.value || 0)} /></div>
          <div><label>{shape === "square" ? "Side (ft)" : shape === "triangle" ? "Height (ft)" : "Width (ft)"}</label><input type="number" value={b} onChange={(e) => setB(+e.target.value || 0)} /></div>
        </div>
      )}
      <div className="result">
        <p>Area: <b>{fmt(sqft)} sq ft</b></p>
        <p>{fmt(sqft / CONV.sqyd)} sq yd · {fmt(sqft / CONV.acre)} acre · {fmt(sqft / CONV.kanal)} kanal · {fmt(sqft / CONV.marla)} marla · {fmt(sqft / CONV.sqm)} sq m · {fmt(sqft / CONV.hectare)} hectare</p>
        <p className="muted">1 kanal = 20 marla · 1 marla = 272.25 sq ft</p>
      </div>
    </div>
  );
}
