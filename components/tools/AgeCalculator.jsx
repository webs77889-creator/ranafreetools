"use client";
import { useState } from "react";

function parseDate(s) {
  if (!s) return null;
  const parts = s.split("-").map(Number);
  if (parts.length !== 3 || !parts[0] || !parts[1] || !parts[2]) return null;
  return new Date(parts[0], parts[1] - 1, parts[2]);
}
function todayStr() {
  const t = new Date();
  const m = String(t.getMonth() + 1).padStart(2, "0");
  const d = String(t.getDate()).padStart(2, "0");
  return `${t.getFullYear()}-${m}-${d}`;
}
function fmt(dt) {
  return dt.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
}
function calcAge(from, to) {
  if (!from || !to || to < from) return null;
  let years = to.getFullYear() - from.getFullYear();
  let months = to.getMonth() - from.getMonth();
  let days = to.getDate() - from.getDate();
  if (days < 0) { months -= 1; days += new Date(to.getFullYear(), to.getMonth(), 0).getDate(); }
  if (months < 0) { years -= 1; months += 12; }
  const totalDays = Math.round((to - from) / 86400000);
  return { years, months, days, totalDays, totalMonths: years * 12 + months, totalWeeks: Math.floor(totalDays / 7) };
}

export default function AgeCalculator() {
  const [mode, setMode] = useState("age");
  const [dob, setDob] = useState("2000-01-01");
  const [asOf, setAsOf] = useState(todayStr());
  const [dobA, setDobA] = useState("1998-03-12");
  const [dobB, setDobB] = useState("2005-07-25");
  const [startD, setStartD] = useState("2026-01-01");
  const [endD, setEndD] = useState(todayStr());
  const [targetD, setTargetD] = useState("2027-01-01");
  const [baseD, setBaseD] = useState(todayStr());
  const [daysN, setDaysN] = useState(90);
  const [op, setOp] = useState("minus");

  let out = null;
  if (mode === "age") {
    const a = calcAge(parseDate(dob), parseDate(asOf));
    if (a) {
      const from = parseDate(dob);
      const to = parseDate(asOf);
      let nb = new Date(to.getFullYear(), from.getMonth(), from.getDate());
      if (nb < to) nb = new Date(to.getFullYear() + 1, from.getMonth(), from.getDate());
      const untilBday = Math.round((nb - to) / 86400000);
      out = (<>
        <p><b>{a.years} years, {a.months} months, {a.days} days</b></p>
        <p>That is {a.totalMonths.toLocaleString()} months, {a.totalWeeks.toLocaleString()} weeks, or {a.totalDays.toLocaleString()} days in total.</p>
        <p>Next birthday: {fmt(nb)} — in {untilBday} {untilBday === 1 ? "day" : "days"}.</p>
      </>);
    }
  } else if (mode === "diff") {
    const a = calcAge(parseDate(dobA), parseDate(dobB));
    if (a) {
      out = (<>
        <p><b>{a.years} years, {a.months} months, {a.days} days apart</b></p>
        <p>That is {a.totalDays.toLocaleString()} days in total.</p>
      </>);
    }
  } else if (mode === "duration") {
    const a = calcAge(parseDate(startD), parseDate(endD));
    if (a) {
      out = (<>
        <p><b>{a.totalDays.toLocaleString()} days</b></p>
        <p>That is {a.years} years, {a.months} months and {a.days} days — about {a.totalWeeks.toLocaleString()} weeks.</p>
      </>);
    }
  } else if (mode === "until") {
    const target = parseDate(targetD);
    const today = parseDate(todayStr());
    if (target && today) {
      const n = Math.round((target - today) / 86400000);
      if (n > 0) out = (<p><b>{n.toLocaleString()} days to go</b> until {fmt(target)}.</p>);
      else if (n === 0) out = (<p><b>That date is today</b> — {fmt(target)}.</p>);
      else out = (<p><b>{fmt(target)} was {Math.abs(n).toLocaleString()} days ago.</b></p>);
    }
  } else if (mode === "addsub") {
    const base = parseDate(baseD);
    if (base && daysN >= 0) {
      const r = new Date(base);
      r.setDate(r.getDate() + (op === "minus" ? -daysN : daysN));
      out = (<>
        <p><b>{fmt(r)}</b></p>
        <p>{fmt(base)} {op === "minus" ? "minus" : "plus"} {daysN} days is {r.toLocaleDateString("en-GB", { weekday: "long" })}.</p>
      </>);
    }
  }
  if (!out) out = (<p>Enter valid dates — the end date must be after the start date.</p>);

  return (
    <div>
      <label>Mode</label>
      <select value={mode} onChange={(e) => setMode(e.target.value)}>
        <option value="age">Age from date of birth</option>
        <option value="diff">Age difference between two dates</option>
        <option value="duration">Date duration (days between two dates)</option>
        <option value="until">Days until a date</option>
        <option value="addsub">Add or subtract days</option>
      </select>
      {mode === "age" && (
        <div className="row">
          <div><label>Date of birth</label><input type="date" value={dob} onChange={(e) => setDob(e.target.value)} /></div>
          <div><label>Age at this date</label><input type="date" value={asOf} onChange={(e) => setAsOf(e.target.value)} /></div>
        </div>
      )}
      {mode === "diff" && (
        <div className="row">
          <div><label>First date of birth</label><input type="date" value={dobA} onChange={(e) => setDobA(e.target.value)} /></div>
          <div><label>Second date of birth</label><input type="date" value={dobB} onChange={(e) => setDobB(e.target.value)} /></div>
        </div>
      )}
      {mode === "duration" && (
        <div className="row">
          <div><label>Start date</label><input type="date" value={startD} onChange={(e) => setStartD(e.target.value)} /></div>
          <div><label>End date</label><input type="date" value={endD} onChange={(e) => setEndD(e.target.value)} /></div>
        </div>
      )}
      {mode === "until" && (
        <div className="row">
          <div><label>Target date</label><input type="date" value={targetD} onChange={(e) => setTargetD(e.target.value)} /></div>
        </div>
      )}
      {mode === "addsub" && (
        <div className="row">
          <div><label>Start date</label><input type="date" value={baseD} onChange={(e) => setBaseD(e.target.value)} /></div>
          <div><label>Days</label><input type="number" min="0" value={daysN} onChange={(e) => setDaysN(+e.target.value || 0)} /></div>
          <div><label>Add or subtract</label><select value={op} onChange={(e) => setOp(e.target.value)}><option value="minus">Subtract</option><option value="plus">Add</option></select></div>
        </div>
      )}
      <div className="result">{out}</div>
    </div>
  );
}
