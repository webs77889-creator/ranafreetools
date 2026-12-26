"use client";
import { useState } from "react";
// factor = value in base unit (metre, kg, m², litre, m/s, second, byte)
const CATS = {
  Length: { base: "metre", units: { Millimetre: 0.001, Centimetre: 0.01, Metre: 1, Kilometre: 1000, Inch: 0.0254, Foot: 0.3048, Yard: 0.9144, Mile: 1609.344 } },
  Weight: { base: "kilogram", units: { Gram: 0.001, Kilogram: 1, Tonne: 1000, Pound: 0.45359237, Ounce: 0.028349523125, Maund: 37.3242 } },
  Area: { base: "square metre", units: { "Square metre": 1, "Square foot": 0.09290304, "Square yard": 0.83612736, Acre: 4046.8564224, Hectare: 10000, Kanal: 505.857, Marla: 25.2929 } },
  Volume: { base: "litre", units: { Millilitre: 0.001, Litre: 1, "Cubic metre": 1000, Gallon: 3.785411784, Cup: 0.2365882365 } },
  Speed: { base: "metre/second", units: { "Metre/second": 1, "Kilometre/hour": 1 / 3.6, "Mile/hour": 0.44704, Knot: 0.514444 } },
  Time: { base: "second", units: { Second: 1, Minute: 60, Hour: 3600, Day: 86400, Week: 604800 } },
  Data: { base: "byte", units: { Byte: 1, Kilobyte: 1000, Megabyte: 1e6, Gigabyte: 1e9, Terabyte: 1e12, Kibibyte: 1024, Mebibyte: 1048576, Gibibyte: 1073741824 } },
  Temperature: { base: "celsius", units: { Celsius: "C", Fahrenheit: "F", Kelvin: "K" } },
};
function convert(cat, v, from, to) {
  if (cat === "Temperature") {
    const c = from === "Celsius" ? v : from === "Fahrenheit" ? (v - 32) * 5 / 9 : v - 273.15;
    return to === "Celsius" ? c : to === "Fahrenheit" ? c * 9 / 5 + 32 : c + 273.15;
  }
  const u = CATS[cat].units;
  return v * u[from] / u[to];
}
const fmt = (n) => !isFinite(n) ? "—" : String(Math.round(n * 1e8) / 1e8);
export default function UnitConverter() {
  const [cat, setCat] = useState("Length");
  const units = Object.keys(CATS[cat].units);
  const [from, setFrom] = useState("Kilometre"), [to, setTo] = useState("Mile"), [val, setVal] = useState(1);
  const pickCat = (c) => { setCat(c); const u = Object.keys(CATS[c].units); setFrom(u[0]); setTo(u[1] || u[0]); };
  const v = parseFloat(val);
  const result = isFinite(v) ? convert(cat, v, from, to) : NaN;
  const swap = () => { setFrom(to); setTo(from); };
  return (
    <div>
      <div className="row">
        <div><label>Category</label><select value={cat} onChange={(e) => pickCat(e.target.value)}>{Object.keys(CATS).map(c => <option key={c}>{c}</option>)}</select></div>
        <div><label>Value</label><input type="number" value={val} onChange={(e) => setVal(e.target.value)} /></div>
        <div><label>From</label><select value={from} onChange={(e) => setFrom(e.target.value)}>{units.map(u => <option key={u}>{u}</option>)}</select></div>
        <div><label>&nbsp;</label><button className="btn secondary" onClick={swap}>⇄ Swap</button></div>
        <div><label>To</label><select value={to} onChange={(e) => setTo(e.target.value)}>{units.map(u => <option key={u}>{u}</option>)}</select></div>
      </div>
      <p style={{ fontSize: 20 }}><strong>{fmt(v)} {from} = {fmt(result)} {to}</strong></p>
      <p className="muted">{cat === "Temperature" ? "Formula: °F = °C × 9/5 + 32 · K = °C + 273.15" : `Formula: multiply by the ${from} factor and divide by the ${to} factor (base unit: ${CATS[cat].base}). 1 ${from} = ${fmt(convert(cat, 1, from, to))} ${to}.`}</p>
      <h3>{fmt(v)} {from} in all {cat.toLowerCase()} units</h3>
      <table><tbody>{units.map(u => <tr key={u}><td>{u}</td><td>{fmt(convert(cat, v, from, u))}</td></tr>)}</tbody></table>
    </div>
  );
}
