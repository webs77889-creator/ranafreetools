"use client";
import { useState } from "react";
export default function BmiCalculator() {
  const [unit, setUnit] = useState("metric");
  const [cm, setCm] = useState(170);
  const [kg, setKg] = useState(70);
  const [ft, setFt] = useState(5);
  const [inch, setInch] = useState(7);
  const [lb, setLb] = useState(154);
  const m = unit === "metric" ? cm / 100 : ((ft * 12 + inch) * 0.0254);
  const w = unit === "metric" ? kg : lb * 0.453592;
  const bmi = m > 0 ? w / (m * m) : 0;
  const cat = bmi < 18.5 ? "Underweight" : bmi < 25 ? "Normal weight" : bmi < 30 ? "Overweight" : "Obese";
  const lo = (18.5 * m * m).toFixed(1), hi = (24.9 * m * m).toFixed(1);
  return (
    <div>
      <label>Units</label>
      <select value={unit} onChange={(e) => setUnit(e.target.value)}><option value="metric">Metric (kg / cm)</option><option value="us">US (lb / ft / in)</option></select>
      {unit === "metric" ? (
        <div className="row">
          <div><label>Height (cm)</label><input type="number" value={cm} onChange={(e) => setCm(+e.target.value || 0)} /></div>
          <div><label>Weight (kg)</label><input type="number" value={kg} onChange={(e) => setKg(+e.target.value || 0)} /></div>
        </div>
      ) : (
        <div className="row">
          <div><label>Height (ft)</label><input type="number" value={ft} onChange={(e) => setFt(+e.target.value || 0)} /></div>
          <div><label>Height (in)</label><input type="number" value={inch} onChange={(e) => setInch(+e.target.value || 0)} /></div>
          <div><label>Weight (lb)</label><input type="number" value={lb} onChange={(e) => setLb(+e.target.value || 0)} /></div>
        </div>
      )}
      <div className="result">
        <p>BMI: <b>{bmi.toFixed(1)}</b> — {cat}</p>
        <p>Healthy weight range for your height: {lo} – {hi} kg</p>
        <p className="muted">Underweight &lt; 18.5 · Normal 18.5–24.9 · Overweight 25–29.9 · Obese 30+. BMI is a guide, not a diagnosis.</p>
      </div>
    </div>
  );
}
