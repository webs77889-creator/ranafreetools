"use client";
import { useState, useEffect } from "react";
const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const PERIODS = [1, 2, 3, 4, 5, 6, 7, 8];
const KEY = "ranafreetools-timetable";
export default function TimeTableMaker() {
  const [grid, setGrid] = useState({});
  const [subject, setSubject] = useState("");
  const [day, setDay] = useState("Monday");
  const [period, setPeriod] = useState(1);
  useEffect(() => { try { const s = JSON.parse(localStorage.getItem(KEY) || "{}"); if (s && typeof s === "object") setGrid(s); } catch {} }, []);
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(grid)); } catch {} }, [grid]);
  const add = () => { if (!subject.trim()) return; setGrid({ ...grid, [`${day}-${period}`]: subject.trim() }); setSubject(""); };
  const clear = (k) => { const g = { ...grid }; delete g[k]; setGrid(g); };
  return (
    <div>
      <div className="row noprint">
        <div><label>Subject</label><input value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="e.g. Maths" /></div>
        <div><label>Day</label><select value={day} onChange={(e) => setDay(e.target.value)}>{DAYS.map((d) => <option key={d}>{d}</option>)}</select></div>
        <div><label>Period</label><select value={period} onChange={(e) => setPeriod(+e.target.value)}>{PERIODS.map((p) => <option key={p} value={p}>Period {p}</option>)}</select></div>
      </div>
      <p className="noprint"><button className="btn" onClick={add}>Add to timetable</button> <button className="btn secondary" onClick={() => window.print()}>Print</button> <button className="btn secondary" onClick={() => setGrid({})}>Clear all</button></p>
      <table>
        <thead><tr><th>Day</th>{PERIODS.map((p) => <th key={p}>P{p}</th>)}</tr></thead>
        <tbody>
          {DAYS.map((d) => (
            <tr key={d}><th>{d}</th>{PERIODS.map((p) => { const k = `${d}-${p}`; return <td key={p}>{grid[k] || ""} {grid[k] && <button className="noprint" onClick={() => clear(k)} title="Remove">×</button>}</td>; })}</tr>
          ))}
        </tbody>
      </table>
      <p className="muted">Saved automatically in your browser (localStorage) — it stays there when you return. Nothing is sent to a server.</p>
    </div>
  );
}
