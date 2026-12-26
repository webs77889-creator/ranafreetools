"use client";
import { useState } from "react";
const ACT = { sedentary: 1.2, light: 1.375, moderate: 1.55, active: 1.725, very: 1.9 };
export default function CalorieCalculator() {
  const [age, setAge] = useState(25);
  const [gender, setGender] = useState("male");
  const [cm, setCm] = useState(170);
  const [kg, setKg] = useState(70);
  const [act, setAct] = useState("moderate");
  const bmr = gender === "male" ? 10 * kg + 6.25 * cm - 5 * age + 5 : 10 * kg + 6.25 * cm - 5 * age - 161;
  const tdee = bmr * ACT[act];
  return (
    <div>
      <div className="row">
        <div><label>Age (years)</label><input type="number" value={age} onChange={(e) => setAge(+e.target.value || 0)} /></div>
        <div><label>Gender</label><select value={gender} onChange={(e) => setGender(e.target.value)}><option value="male">Male</option><option value="female">Female</option></select></div>
      </div>
      <div className="row">
        <div><label>Height (cm)</label><input type="number" value={cm} onChange={(e) => setCm(+e.target.value || 0)} /></div>
        <div><label>Weight (kg)</label><input type="number" value={kg} onChange={(e) => setKg(+e.target.value || 0)} /></div>
      </div>
      <label>Activity level</label>
      <select value={act} onChange={(e) => setAct(e.target.value)}>
        <option value="sedentary">Sedentary (little or no exercise)</option>
        <option value="light">Light (1–3 days/week)</option>
        <option value="moderate">Moderate (3–5 days/week)</option>
        <option value="active">Active (6–7 days/week)</option>
        <option value="very">Very active (physical job / twice daily)</option>
      </select>
      <div className="result">
        <p>BMR: <b>{Math.round(bmr)} kcal/day</b></p>
        <p>Daily calorie needs: <b>{Math.round(tdee)} kcal/day</b></p>
        <p className="muted">Mifflin-St Jeor equation × activity factor. Estimate only — talk to a doctor or dietitian before changing your diet.</p>
      </div>
    </div>
  );
}
