"use client";
import { useState } from "react";
const gcd2 = (a, b) => b === 0 ? a : gcd2(b, a % b);
function factorize(n) { const f = {}; let x = n; for (let p = 2; p * p <= x; p++) while (x % p === 0) { f[p] = (f[p] || 0) + 1; x /= p; } if (x > 1) f[x] = (f[x] || 0) + 1; return f; }
const sup = (e) => e === 1 ? "" : "^" + e;
export default function LcmGcf() {
  const [input, setInput] = useState("12, 18, 30");
  const [num, setNum] = useState(48), [den, setDen] = useState(180);
  const nums = input.split(/[,\s]+/).filter(Boolean).map(Number).filter(n => Number.isInteger(n) && n > 0);
  let g = null, l = null;
  if (nums.length >= 2) { g = nums.reduce(gcd2); l = nums.reduce((a, b) => a / gcd2(a, b) * b); }
  const N = parseInt(num), D = parseInt(den);
  const fg = (Number.isInteger(N) && Number.isInteger(D) && D !== 0) ? gcd2(Math.abs(N), Math.abs(D)) : null;
  return (
    <div>
      <div className="row"><div style={{ flex: 3 }}><label>Numbers (comma separated)</label><input value={input} onChange={(e) => setInput(e.target.value)} placeholder="e.g. 12, 18, 30" /></div></div>
      {nums.length < 2 ? <p className="muted">Enter at least two positive whole numbers.</p> : (
        <div>
          <p><strong>LCM = {l}</strong> &nbsp;·&nbsp; <strong>GCF / HCF = {g}</strong></p>
          <table><thead><tr><th>Number</th><th>Prime factorization</th></tr></thead>
          <tbody>{nums.map((n, i) => <tr key={i}><td>{n}</td><td>{n === 1 ? "1" : Object.entries(factorize(n)).map(([p, e]) => p + sup(e)).join(" × ")}</td></tr>)}</tbody></table>
          <p className="muted">GCF takes the lowest power of each common prime; LCM takes the highest power of every prime.</p>
        </div>
      )}
      <h3>Simplify a fraction</h3>
      <div className="row">
        <div><label>Numerator</label><input type="number" value={num} onChange={(e) => setNum(e.target.value)} /></div>
        <div><label>Denominator</label><input type="number" value={den} onChange={(e) => setDen(e.target.value)} /></div>
      </div>
      {fg && <p>{N}/{D} = <strong>{N / fg}/{D / fg}</strong> (divided top and bottom by GCF {fg}){fg === 1 ? " — already in simplest form" : ""}</p>}
    </div>
  );
}
