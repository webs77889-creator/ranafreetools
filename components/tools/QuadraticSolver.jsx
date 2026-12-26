"use client";
import { useState } from "react";
const fmt = (n) => { const r = Math.round(n * 1e6) / 1e6; return String(r); };
export default function QuadraticSolver() {
  const [a, setA] = useState(1), [b, setB] = useState(-5), [c, setC] = useState(6);
  const A = parseFloat(a), B = parseFloat(b), C = parseFloat(c);
  let out = null;
  if ([A, B, C].every(isFinite)) {
    if (A === 0) out = { err: "a cannot be 0 — that makes it a linear equation, not quadratic." };
    else {
      const d = B * B - 4 * A * C;
      const vx = -B / (2 * A), vy = A * vx * vx + B * vx + C;
      let roots;
      if (d > 0) roots = [`x₁ = ${fmt((-B + Math.sqrt(d)) / (2 * A))}`, `x₂ = ${fmt((-B - Math.sqrt(d)) / (2 * A))} (two real roots)`];
      else if (d === 0) roots = [`x = ${fmt(vx)} (one repeated real root)`];
      else { const re = fmt(vx), im = fmt(Math.sqrt(-d) / (2 * Math.abs(A))); roots = [`x₁ = ${re} + ${im}i`, `x₂ = ${re} − ${im}i (complex roots)`]; }
      out = { d, vx, vy, roots };
    }
  }
  return (
    <div>
      <p>Solve <strong>ax² + bx + c = 0</strong></p>
      <div className="row">
        <div><label>a</label><input type="number" value={a} onChange={(e) => setA(e.target.value)} /></div>
        <div><label>b</label><input type="number" value={b} onChange={(e) => setB(e.target.value)} /></div>
        <div><label>c</label><input type="number" value={c} onChange={(e) => setC(e.target.value)} /></div>
      </div>
      {out && out.err && <p style={{ color: "crimson" }}>{out.err}</p>}
      {out && !out.err && (
        <div>
          <h3>Solution</h3>
          <p><strong>{out.roots.join("   ·   ")}</strong></p>
          <table><tbody>
            <tr><td>Discriminant D = b² − 4ac</td><td>{fmt(B)}² − 4({fmt(A)})({fmt(C)}) = <strong>{fmt(out.d)}</strong> {out.d > 0 ? "(D > 0: two real roots)" : out.d === 0 ? "(D = 0: one repeated root)" : "(D < 0: complex roots)"}</td></tr>
            <tr><td>Quadratic formula</td><td>x = (−b ± √D) / 2a = ({fmt(-B)} ± √{fmt(out.d)}) / {fmt(2 * A)}</td></tr>
            <tr><td>Vertex</td><td>({fmt(out.vx)}, {fmt(out.vy)}) — parabola opens {A > 0 ? "upward (minimum)" : "downward (maximum)"}</td></tr>
            <tr><td>Axis of symmetry</td><td>x = {fmt(out.vx)}</td></tr>
            <tr><td>Sum of roots (−b/a)</td><td>{fmt(-B / A)}</td></tr>
            <tr><td>Product of roots (c/a)</td><td>{fmt(C / A)}</td></tr>
          </tbody></table>
        </div>
      )}
    </div>
  );
}
