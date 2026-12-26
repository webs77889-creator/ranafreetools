"use client";
import { useState } from "react";
const fmt = (n) => n.toLocaleString("en-US", { maximumFractionDigits: 2 });
export default function CompoundInterest() {
  const [p, setP] = useState(100000);
  const [rate, setRate] = useState(10);
  const [years, setYears] = useState(5);
  const [monthly, setMonthly] = useState(5000);
  const r = rate / 100;
  const fvPrincipal = p * Math.pow(1 + r, years);
  // monthly contributions, compounded annually (approx, monthly deposits)
  let fvContrib = 0;
  for (let m = 0; m < years * 12; m++) fvContrib += monthly * Math.pow(1 + r, (years * 12 - m) / 12);
  const fv = fvPrincipal + fvContrib;
  const contrib = monthly * years * 12;
  const interest = fv - p - contrib;
  return (
    <div>
      <div className="row">
        <div><label>Principal amount</label><input type="number" value={p} onChange={(e) => setP(+e.target.value || 0)} /></div>
        <div><label>Annual interest rate (%)</label><input type="number" value={rate} onChange={(e) => setRate(+e.target.value || 0)} /></div>
      </div>
      <div className="row">
        <div><label>Years</label><input type="number" value={years} onChange={(e) => setYears(+e.target.value || 0)} /></div>
        <div><label>Monthly contribution</label><input type="number" value={monthly} onChange={(e) => setMonthly(+e.target.value || 0)} /></div>
      </div>
      <div className="result">
        <p>Future value: <b>{fmt(fv)}</b></p>
        <p>Total contributions: {fmt(p + contrib)} · Total interest earned: <b>{fmt(interest)}</b></p>
        <p className="muted">Formula: FV = P × (1 + r)^t, plus growth on regular contributions. Estimate only — not financial advice.</p>
      </div>
    </div>
  );
}
