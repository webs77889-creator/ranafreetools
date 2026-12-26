"use client";
import { useState } from "react";
const fmt = (n) => n.toLocaleString("en-US", { maximumFractionDigits: 2 });
export default function LoanCalculator({ defaultAmount = 500000, defaultRate = 12, defaultYears = 5 }) {
  const [amount, setAmount] = useState(defaultAmount);
  const [rate, setRate] = useState(defaultRate);
  const [years, setYears] = useState(defaultYears);
  const n = years * 12;
  const r = rate / 100 / 12;
  const emi = r === 0 ? amount / n : (amount * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
  const total = emi * n;
  return (
    <div>
      <div className="row">
        <div><label>Loan amount</label><input type="number" value={amount} onChange={(e) => setAmount(+e.target.value || 0)} /></div>
        <div><label>Annual interest rate (%)</label><input type="number" value={rate} onChange={(e) => setRate(+e.target.value || 0)} /></div>
      </div>
      <label>Term (years)</label>
      <input type="number" value={years} onChange={(e) => setYears(+e.target.value || 0)} />
      <div className="result">
        <p>Monthly payment: <b>{fmt(emi)}</b></p>
        <p>Total interest: {fmt(total - amount)} · Total repayment: {fmt(total)} · {n} monthly payments</p>
        <p className="muted">Estimate only — real lenders may add fees or different rounding.</p>
      </div>
    </div>
  );
}
