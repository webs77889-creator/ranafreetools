"use client";
import { useState } from "react";
// Safe evaluator: tokenise + recursive descent, PEMDAS. No eval.
function evaluate(src, deg) {
  const s = src.replace(/×/g, "*").replace(/÷/g, "/").replace(/−/g, "-").replace(/π/g, "pi");
  let i = 0;
  const peek = () => s[i];
  const fact = (n) => { if (n < 0 || !Number.isInteger(n)) throw new Error("Factorial needs a whole number ≥ 0"); let r = 1; for (let k = 2; k <= n; k++) r *= k; return r; };
  const toRad = (x) => deg ? x * Math.PI / 180 : x;
  const fromRad = (x) => deg ? x * 180 / Math.PI : x;
  const FUNCS = { sin: x => Math.sin(toRad(x)), cos: x => Math.cos(toRad(x)), tan: x => Math.tan(toRad(x)), asin: x => fromRad(Math.asin(x)), acos: x => fromRad(Math.acos(x)), atan: x => fromRad(Math.atan(x)), log: x => Math.log10(x), ln: x => Math.log(x), sqrt: x => Math.sqrt(x) };
  function expr() { let v = term(); while (peek() === "+" || peek() === "-") { const op = s[i++]; const r = term(); v = op === "+" ? v + r : v - r; } return v; }
  function term() { let v = power(); while (peek() === "*" || peek() === "/" || peek() === "%") { const op = s[i++]; const r = power(); v = op === "*" ? v * r : op === "/" ? v / r : v % r; } return v; }
  function power() { const base = unary(); if (peek() === "^") { i++; return Math.pow(base, power()); } return base; }
  function unary() { if (peek() === "-") { i++; return -unary(); } if (peek() === "+") { i++; return unary(); } return postfix(); }
  function postfix() { let v = atom(); while (peek() === "!") { i++; v = fact(v); } return v; }
  function atom() {
    if (peek() === "(") { i++; const v = expr(); if (peek() !== ")") throw new Error("Missing )"); i++; return v; }
    const num = /^[0-9]*\.?[0-9]+/.exec(s.slice(i));
    if (num) { i += num[0].length; return parseFloat(num[0]); }
    const name = /^[a-z]+/.exec(s.slice(i));
    if (name) {
      const n = name[0]; i += n.length;
      if (n === "pi") return Math.PI;
      if (n === "e") return Math.E;
      if (FUNCS[n]) { if (peek() !== "(") throw new Error(n + " needs ("); i++; const v = expr(); if (peek() !== ")") throw new Error("Missing )"); i++; return FUNCS[n](v); }
      throw new Error("Unknown: " + n);
    }
    throw new Error("Invalid expression");
  }
  const v = expr();
  if (i < s.length) throw new Error("Invalid expression");
  if (!isFinite(v) || isNaN(v)) throw new Error("Math error");
  return Math.round(v * 1e10) / 1e10;
}
export default function ScientificCalculator() {
  const [display, setDisplay] = useState("");
  const [deg, setDeg] = useState(true);
  const [mem, setMem] = useState(0);
  const [ans, setAns] = useState(0);
  const [hist, setHist] = useState([]);
  const [err, setErr] = useState("");
  const press = (t) => { setErr(""); setDisplay(display + t); };
  const equals = () => {
    if (!display.trim()) return;
    try { const v = evaluate(display, deg); setHist([{ e: display, v }, ...hist].slice(0, 10)); setAns(v); setDisplay(String(v)); setErr(""); }
    catch (e) { setErr(e.message); }
  };
  const memOp = (op) => { const v = parseFloat(display) || 0; if (op === "MC") setMem(0); if (op === "MR") setDisplay(String(mem)); if (op === "M+") setMem(mem + v); if (op === "M−") setMem(mem - v); };
  const B = ({ t, ins, cls }) => <button className={"btn " + (cls || "secondary")} style={{ padding: "10px 0" }} onClick={() => press(ins ?? t)}>{t}</button>;
  const grid = { display: "grid", gridTemplateColumns: "repeat(6,1fr)", gap: 6, maxWidth: 520 };
  return (
    <div>
      <div className="row" style={{ alignItems: "end" }}>
        <div style={{ flex: 3 }}><label>Expression</label><input value={display} onChange={(e) => setDisplay(e.target.value)} onKeyDown={(e) => e.key === "Enter" && equals()} placeholder="e.g. sin(30)+sqrt(16)" style={{ fontSize: 20, textAlign: "right" }} /></div>
        <div><label>Angle</label><select value={deg ? "deg" : "rad"} onChange={(e) => setDeg(e.target.value === "deg")}><option value="deg">Degrees</option><option value="rad">Radians</option></select></div>
      </div>
      {err && <p style={{ color: "crimson" }}>{err}</p>}
      <div style={grid}>
        {["MC","MR","M+","M−"].map(m => <button key={m} className="btn secondary" style={{ padding: "10px 0" }} onClick={() => memOp(m)}>{m}</button>)}
        <button className="btn secondary" style={{ padding: "10px 0" }} onClick={() => press(String(ans))}>Ans</button>
        <button className="btn secondary" style={{ padding: "10px 0" }} onClick={() => { setDisplay(""); setErr(""); }}>AC</button>
        <B t="sin" ins="sin(" /><B t="cos" ins="cos(" /><B t="tan" ins="tan(" /><B t="sin⁻¹" ins="asin(" /><B t="cos⁻¹" ins="acos(" /><B t="tan⁻¹" ins="atan(" />
        <B t="log" ins="log(" /><B t="ln" ins="ln(" /><B t="√" ins="sqrt(" /><B t="x²" ins="^2" /><B t="x^y" ins="^" /><B t="n!" ins="!" />
        <B t="π" ins="π" /><B t="e" ins="e" /><B t="(" /><B t=")" /><B t="%" /><button className="btn secondary" style={{ padding: "10px 0" }} onClick={() => setDisplay(display.slice(0, -1))}>⌫</button>
        <B t="7" /><B t="8" /><B t="9" /><B t="÷" /><B t="×" /><B t="−" />
        <B t="4" /><B t="5" /><B t="6" /><B t="+" /><B t="." /><button className="btn" style={{ padding: "10px 0" }} onClick={equals}>=</button>
        <B t="1" /><B t="2" /><B t="3" /><B t="0" />
      </div>
      <p className="muted">Memory: {mem} · Ans: {ans} · Mode: {deg ? "Degrees" : "Radians"}. You can also type the expression and press Enter.</p>
      {hist.length > 0 && (<div><h3>History</h3><table><tbody>{hist.map((h, i) => <tr key={i}><td>{h.e}</td><td>= {h.v}</td></tr>)}</tbody></table></div>)}
    </div>
  );
}
