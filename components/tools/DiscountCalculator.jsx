"use client";
import { useState } from "react";
const fmt = (n) => n.toLocaleString("en-US", { maximumFractionDigits: 2 });
export default function DiscountCalculator() {
  const [price, setPrice] = useState(1000);
  const [pct, setPct] = useState(20);
  const save = (price * pct) / 100;
  return (
    <div>
      <div className="row">
        <div><label>Original price</label><input type="number" value={price} onChange={(e) => setPrice(+e.target.value || 0)} /></div>
        <div><label>Discount (%)</label><input type="number" value={pct} onChange={(e) => setPct(+e.target.value || 0)} /></div>
      </div>
      <div className="result">
        <p>Final price: <b>{fmt(price - save)}</b></p>
        <p>You save: {fmt(save)}</p>
      </div>
    </div>
  );
}
