"use client";
import { useState } from "react";
export default function PercentageCalculator() {
  const [mode, setMode] = useState("of");
  const [x, setX] = useState(20);
  const [y, setY] = useState(1500);
  const [oldV, setOldV] = useState(100);
  const [newV, setNewV] = useState(120);
  let ans = "";
  if (mode === "of") ans = `${x}% of ${y} = ${(x / 100 * y).toLocaleString(undefined, { maximumFractionDigits: 2 })}`;
  if (mode === "what") ans = `${x} is ${y ? ((x / y) * 100).toFixed(2) : 0}% of ${y}`;
  if (mode === "change") { const d = oldV ? (((newV - oldV) / oldV) * 100) : 0; ans = `Change: ${d.toFixed(2)}% ${d >= 0 ? "increase" : "decrease"}`; }
  return (
    <div>
      <label>Mode</label>
      <select value={mode} onChange={(e) => setMode(e.target.value)}>
        <option value="of">What is X% of Y?</option>
        <option value="what">X is what % of Y?</option>
        <option value="change">% increase / decrease</option>
      </select>
      {mode !== "change" ? (
        <div className="row">
          <div><label>X</label><input type="number" value={x} onChange={(e) => setX(+e.target.value || 0)} /></div>
          <div><label>Y</label><input type="number" value={y} onChange={(e) => setY(+e.target.value || 0)} /></div>
        </div>
      ) : (
        <div className="row">
          <div><label>Old value</label><input type="number" value={oldV} onChange={(e) => setOldV(+e.target.value || 0)} /></div>
          <div><label>New value</label><input type="number" value={newV} onChange={(e) => setNewV(+e.target.value || 0)} /></div>
        </div>
      )}
      <div className="result"><b>{ans}</b></div>
    </div>
  );
}
