"use client";
import { useState } from "react";
export default function NegativeMarks({ defaultTotal = 100, defaultCorrect = 70, defaultWrong = 20, defaultNeg = "0.25", defaultMarks = 1 }) {
  const [total, setTotal] = useState(defaultTotal);
  const [correct, setCorrect] = useState(defaultCorrect);
  const [wrong, setWrong] = useState(defaultWrong);
  const [neg, setNeg] = useState(defaultNeg);
  const [custom, setCustom] = useState(0.25);
  const [marks, setMarks] = useState(defaultMarks);
  const negVal = neg === "custom" ? custom : +neg;
  const attempted = correct + wrong;
  const score = correct * marks - wrong * negVal;
  const totalMarks = total * marks;
  const pct = totalMarks ? (score / totalMarks) * 100 : 0;
  const acc = attempted ? (correct / attempted) * 100 : 0;
  return (
    <div>
      <div className="row">
        <div><label>Total questions</label><input type="number" value={total} onChange={(e) => setTotal(+e.target.value || 0)} /></div>
        <div><label>Correct answers</label><input type="number" value={correct} onChange={(e) => setCorrect(+e.target.value || 0)} /></div>
      </div>
      <div className="row">
        <div><label>Wrong answers</label><input type="number" value={wrong} onChange={(e) => setWrong(+e.target.value || 0)} /></div>
        <div><label>Marks per correct answer</label><input type="number" min="1" step="1" value={marks} onChange={(e) => setMarks(+e.target.value || 1)} /></div>
      </div>
      <div className="row">
        <div><label>Negative marking</label><select value={neg} onChange={(e) => setNeg(e.target.value)}><option value="0">None (0) — no negative marking</option><option value="0.25">1/4 (0.25)</option><option value="0.333">1/3 (0.33)</option><option value="0.5">1/2 (0.5)</option><option value="1">1 (1.0)</option><option value="custom">Custom</option></select></div>
      </div>
      {neg === "custom" && <div><label>Custom negative marks per wrong answer</label><input type="number" step="0.01" value={custom} onChange={(e) => setCustom(+e.target.value || 0)} /></div>}
      <div className="result">
        <p>Score: <b>{score.toFixed(2)} / {totalMarks}</b> · Percentage: <b>{pct.toFixed(2)}%</b></p>
        <p>Attempted: {attempted} · Unattempted: {Math.max(0, total - attempted)} · Accuracy: {acc.toFixed(1)}% · Marks lost to negative marking: {(wrong * negVal).toFixed(2)}</p>
        <p className="muted">Used for MDCAT, ECAT, NTS, CSS and other entry tests. Always confirm the official marking scheme.</p>
      </div>
    </div>
  );
}
