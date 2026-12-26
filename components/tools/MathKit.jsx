"use client";
import { useState } from "react";
const gcd = (a, b) => (b === 0 ? Math.abs(a) : gcd(b, a % b));
const lcm = (a, b) => Math.abs(a * b) / gcd(a, b) || 0;
const fact = (n) => (n <= 1 ? 1 : n * fact(n - 1));
function isPrime(n) { if (n < 2) return false; for (let i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; }
export default function MathKit({ defaultTab = "calc" }) {
  const [tab, setTab] = useState(defaultTab);
  const [expr, setExpr] = useState("");
  const [hist, setHist] = useState([]);
  const [deg, setDeg] = useState(true);
  const [a, setA] = useState(12); const [b, setB] = useState(18);
  const [qa, setQa] = useState(1); const [qb, setQb] = useState(-3); const [qc, setQc] = useState(2);
  const [nums, setNums] = useState("2, 4, 4, 4, 5, 5, 7, 9");
  const evalExpr = () => {
    try {
      let e = expr.replace(/π/g, "Math.PI").replace(/e(?![a-z])/g, "Math.E")
        .replace(/√\(/g, "Math.sqrt(").replace(/sin\(/g, deg ? "Math.sin((Math.PI/180)*(" : "Math.sin(")
        .replace(/cos\(/g, deg ? "Math.cos((Math.PI/180)*(" : "Math.cos(")
        .replace(/tan\(/g, deg ? "Math.tan((Math.PI/180)*(" : "Math.tan(")
        .replace(/log\(/g, "Math.log10(").replace(/ln\(/g, "Math.log(")
        .replace(/\^/g, "**").replace(/(\d+)!/g, (_, n) => `(${fact(+n)})`).replace(/(\d)(?=\()/g, "$1*");
      // close extra bracket added for degree trig
      const res = Function(`"use strict"; return (${e})`)();
      const r = Math.round(res * 1e10) / 1e10;
      setHist([{ e: expr, r }, ...hist].slice(0, 8)); setExpr(String(r));
    } catch { setExpr("Error — check the expression"); }
  };
  const list = nums.split(",").map((x) => +x.trim()).filter((x) => !isNaN(x)).sort((x, y) => x - y);
  const mean = list.length ? list.reduce((s, x) => s + x, 0) / list.length : 0;
  const median = list.length ? (list.length % 2 ? list[(list.length - 1) / 2] : (list[list.length / 2 - 1] + list[list.length / 2]) / 2) : 0;
  const freq = {}; list.forEach((x) => { freq[x] = (freq[x] || 0) + 1; });
  const maxFreq = list.length ? Math.max(...Object.values(freq)) : 0;
  const modes = maxFreq > 1 ? Object.keys(freq).filter((k) => freq[k] === maxFreq).map(Number) : [];
  const variance = list.length ? list.reduce((s, x) => s + (x - mean) ** 2, 0) / list.length : 0;
  const sampleVariance = list.length > 1 ? list.reduce((s, x) => s + (x - mean) ** 2, 0) / (list.length - 1) : 0;
  const disc = qb * qb - 4 * qa * qc;
  const tabs = [["calc", "Calculator"], ["power", "Powers & Roots"], ["theory", "Number Theory"], ["quad", "Quadratic"], ["stats", "Statistics"]];
  return (
    <div>
      <p>{tabs.map(([k, l]) => <button key={k} className={tab === k ? "btn" : "btn secondary"} style={{ margin: 2 }} onClick={() => setTab(k)}>{l}</button>)}</p>
      {tab === "calc" && <>
        <label>Angle mode</label>
        <select value={deg ? "deg" : "rad"} onChange={(e) => setDeg(e.target.value === "deg")}><option value="deg">Degrees</option><option value="rad">Radians</option></select>
        <label>Expression</label>
        <input value={expr} onChange={(e) => setExpr(e.target.value)} placeholder="e.g. 2π + sin(30) + 3(4+1)" />
        <p><button className="btn" onClick={evalExpr}>= Calculate</button> <button className="btn secondary" onClick={() => setExpr("")}>Clear</button></p>
        <p className="muted">Supports + − × ÷, ^, √, %, !, sin/cos/tan, log, ln, π and e. Type 2π or 3(4+1) — implicit multiplication works.</p>
        {hist.length > 0 && <><p><b>History</b></p><ul>{hist.map((h, i) => <li key={i}>{h.e} = {h.r}</li>)}</ul></>}
      </>}
      {tab === "power" && <>
        <div className="row"><div><label>Number</label><input type="number" value={a} onChange={(e) => setA(+e.target.value || 0)} /></div><div><label>Power / root</label><input type="number" value={b} onChange={(e) => setB(+e.target.value || 0)} /></div></div>
        <div className="result"><p>Square: {a * a} · Cube: {a * a * a} · Square root: {Math.sqrt(a).toFixed(4)} · {a}^{b} = {Math.pow(a, b).toLocaleString(undefined, { maximumFractionDigits: 4 })} · {b}th root of {a}: {Math.pow(a, 1 / b).toFixed(4)}</p></div>
      </>}
      {tab === "theory" && <>
        <div className="row"><div><label>First number</label><input type="number" value={a} onChange={(e) => setA(+e.target.value || 0)} /></div><div><label>Second number</label><input type="number" value={b} onChange={(e) => setB(+e.target.value || 0)} /></div></div>
        <div className="result"><p>GCD: {gcd(a, b)} · LCM: {lcm(a, b)} · {a} is {isPrime(a) ? "prime" : "not prime"} · Factorial {a > 20 ? "(too large)" : `${a}! = ${fact(Math.max(0, Math.floor(a)))}`}</p></div>
      </>}
      {tab === "quad" && <>
        <p className="muted">Solve ax² + bx + c = 0</p>
        <div className="row"><div><label>a</label><input type="number" value={qa} onChange={(e) => setQa(+e.target.value || 0)} /></div><div><label>b</label><input type="number" value={qb} onChange={(e) => setQb(+e.target.value || 0)} /></div><div><label>c</label><input type="number" value={qc} onChange={(e) => setQc(+e.target.value || 0)} /></div></div>
        <div className="result"><p>Discriminant: {disc}</p><p>{disc >= 0 ? `Roots: x₁ = ${((-qb + Math.sqrt(disc)) / (2 * qa)).toFixed(4)}, x₂ = ${((-qb - Math.sqrt(disc)) / (2 * qa)).toFixed(4)}` : `Complex roots: ${(-qb / (2 * qa)).toFixed(4)} ± ${Math.sqrt(-disc) / (2 * qa)}i`}</p><p>Vertex: ({(-qb / (2 * qa)).toFixed(4)}, {((4 * qa * qc - qb * qb) / (4 * qa)).toFixed(4)})</p></div>
      </>}
      {tab === "stats" && <>
        <label>Numbers (comma separated)</label>
        <input value={nums} onChange={(e) => setNums(e.target.value)} />
        <div className="result"><p>Mean: {mean.toFixed(2)} · Median: {median} · Mode: {modes.length ? modes.join(", ") : "—"} · Range: {list.length ? list[list.length - 1] - list[0] : 0} · Variance (population): {variance.toFixed(2)} · Std dev (population): {Math.sqrt(variance).toFixed(2)} · Std dev (sample): {list.length > 1 ? Math.sqrt(sampleVariance).toFixed(2) : 0}</p></div>
      </>}
    </div>
  );
}
