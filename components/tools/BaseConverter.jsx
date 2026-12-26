"use client";
import { useState } from "react";
export default function BaseConverter() {
  const [num, setNum] = useState("255");
  const [base, setBase] = useState(10);
  const s = num.trim().toUpperCase().replace(/^0X/, "");
  let val = null, err = "";
  if (s) {
    const valid = [...s].every(ch => { const d = parseInt(ch, 36); return !isNaN(d) && d < base; });
    if (!valid) err = `"${num}" is not a valid base-${base} number.`;
    else { val = parseInt(s, base); if (!isSafeInteger(val)) { err = "Number too large to convert exactly."; val = null; } }
  }
  const conv = (b) => val === null ? "—" : val.toString(b).toUpperCase();
  return (
    <div>
      <div className="row">
        <div style={{ flex: 2 }}><label>Number</label><input value={num} onChange={(e) => setNum(e.target.value)} placeholder="e.g. 255 or FF or 1010" /></div>
        <div><label>From base</label><select value={base} onChange={(e) => setBase(+e.target.value)}>{Array.from({ length: 35 }, (_, i) => i + 2).map(b => <option key={b} value={b}>{b}{b === 2 ? " (binary)" : b === 8 ? " (octal)" : b === 10 ? " (decimal)" : b === 16 ? " (hex)" : ""}</option>)}</select></div>
      </div>
      {err && <p style={{ color: "crimson" }}>{err}</p>}
      <table><tbody>
        <tr><td>Binary (base 2)</td><td><strong>{conv(2)}</strong></td></tr>
        <tr><td>Octal (base 8)</td><td><strong>{conv(8)}</strong></td></tr>
        <tr><td>Decimal (base 10)</td><td><strong>{conv(10)}</strong></td></tr>
        <tr><td>Hexadecimal (base 16)</td><td><strong>{conv(16)}</strong></td></tr>
      </tbody></table>
      <h3>All bases 2–36</h3>
      <table><tbody>
        {Array.from({ length: 35 }, (_, i) => i + 2).map(b => <tr key={b}><td>Base {b}</td><td>{conv(b)}</td></tr>)}
      </tbody></table>
    </div>
  );
}
function isSafeInteger(n) { return Number.isSafeInteger(n); }
