"use client";
import { useState, useEffect } from "react";
const KEY = "ranafreetools-new-year-planner";
const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const CATS = ["Health","Career","Money","Learning","Family","Personal"];
const TYPES = {
  "New Year": { goals: [["Save money every month","Money"],["Exercise and stay healthy","Health"],["Learn a new skill","Learning"]], habits: ["30 min walk","Read 10 pages","Save daily"] },
  "Study": { goals: [["Finish full syllabus revision","Learning"],["Improve weak subject marks","Learning"],["Practice past papers weekly","Learning"]], habits: ["Revise 1 chapter","Solve 20 MCQs","No phone while studying"] },
  "Fitness": { goals: [["Reach target weight","Health"],["Walk 8,000 steps daily","Health"],["Build strength with home workout","Health"]], habits: ["30 min exercise","Drink 8 glasses water","No sugar"] },
  "Money / Budget": { goals: [["Save an emergency fund","Money"],["Clear all small debts","Money"],["Start a side income","Money"]], habits: ["Track daily expenses","Save before spending","No impulse buying"] },
  "Career": { goals: [["Get a better job / promotion","Career"],["Build a strong portfolio","Career"],["Grow professional network","Career"]], habits: ["Apply / outreach daily","Learn 1 new thing","Update portfolio weekly"] },
  "Business": { goals: [["Increase monthly sales","Money"],["Get repeat customers","Career"],["Launch one new product / service","Career"]], habits: ["Post on social media","Reply to customers fast","Check accounts daily"] },
  "Wedding": { goals: [["Book venue and catering","Family"],["Complete shopping list","Family"],["Finalize guest list and cards","Family"]], habits: ["Check budget weekly","Confirm one vendor","Keep documents ready"] },
  "Travel": { goals: [["Save for the trip","Money"],["Book tickets and hotel early","Personal"],["Plan places to visit","Personal"]], habits: ["Save daily for trip","Research one place","Keep documents ready"] },
  "Ramadan": { goals: [["Complete Quran reading","Personal"],["Pray Taraweeh regularly","Personal"],["Give charity every week","Money"]], habits: ["Read Quran daily","Pray on time","Help someone daily"] },
  "Website SEO": { goals: [["Publish 2 blog articles every week","Career"],["Build 5 free backlinks daily","Career"],["Fix Search Console indexing issues","Learning"],["Grow organic traffic every month","Money"],["Improve Core Web Vitals and site speed","Learning"],["Update old content with fresh keywords","Learning"]], habits: ["Check Search Console daily","Write / update 1 page","Build 5 quality backlinks"] },
  "Custom": { goals: [["","Personal"],["","Personal"],["","Personal"]], habits: ["","",""] },
};
export default function NewYearPlanner() {
  const [name, setName] = useState("");
  const [dob, setDob] = useState("");
  const [year, setYear] = useState(2027);
  const [word, setWord] = useState("");
  const [type, setType] = useState("New Year");
  const [goals, setGoals] = useState(TYPES["New Year"].goals.map(([text, cat]) => ({ text, cat })));
  const [habits, setHabits] = useState(TYPES["New Year"].habits);
  const [loaded, setLoaded] = useState(false);
  useEffect(() => { try { const s = JSON.parse(localStorage.getItem(KEY) || "null"); if (s) { setName(s.name || ""); setDob(s.dob || ""); setYear(s.year || 2027); setWord(s.word || ""); if (s.type) setType(s.type); if (Array.isArray(s.goals)) setGoals(s.goals); if (Array.isArray(s.habits)) setHabits(s.habits); } } catch {} setLoaded(true); }, []);
  useEffect(() => { if (loaded) try { localStorage.setItem(KEY, JSON.stringify({ name, dob, year, word, type, goals, habits })); } catch {} }, [name, dob, year, word, type, goals, habits, loaded]);
  const pickType = (t) => { setType(t); setGoals(TYPES[t].goals.map(([text, cat]) => ({ text, cat }))); setHabits(TYPES[t].habits); };
  const setGoal = (i, k, v) => setGoals(goals.map((g, j) => j === i ? { ...g, [k]: v } : g));
  const filled = goals.filter((g) => g.text.trim());
  const ready = name.trim() && dob;
  const birth = dob ? new Date(dob + "T00:00:00") : null;
  const ageInYear = birth ? year - birth.getFullYear() : null;
  const birthday = birth ? birth.toLocaleDateString("en-GB", { day: "numeric", month: "long" }) : "";
  const stage = ageInYear == null ? "" : ageInYear < 18 ? "school years — build study habits now and they will carry you for life" : ageInYear < 25 ? "building years — skills and savings started now grow the fastest" : ageInYear < 40 ? "growth years — career, family and money goals all compete, so focus matters most" : ageInYear < 60 ? "peak years — protect health while you build wealth and security" : "wisdom years — health, family time and peace of mind come first";
  const printPlan = () => { if (!ready) { alert("Please enter your name and date of birth first — then your free plan is ready to print."); return; } window.print(); };
  return (
    <div>
      <div className="row noprint">
        <div><label>Plan type</label><select value={type} onChange={(e) => pickType(e.target.value)}>{Object.keys(TYPES).map((t) => <option key={t}>{t}</option>)}</select></div>
        <div><label>Your name *</label><input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Rana Zamin" /></div>
        <div><label>Date of birth *</label><input type="date" value={dob} onChange={(e) => setDob(e.target.value)} /></div>
        <div><label>Year</label><select value={year} onChange={(e) => setYear(+e.target.value)}>{[2026,2027,2028,2029,2030].map((y) => <option key={y} value={y}>{y}</option>)}</select></div>
        <div><label>Word of the year</label><input value={word} onChange={(e) => setWord(e.target.value)} placeholder="e.g. Focus" /></div>
      </div>
      <p className="muted noprint">Choose any plan type — New Year, Study, Fitness, Money, Career, Business, Wedding, Travel, Ramadan, Website SEO or Custom. Ready-made goals and habits load automatically; edit them to make the plan yours.</p>
      <h3 className="noprint">Your {type} goals for {year}</h3>
      {goals.map((g, i) => (
        <div className="row noprint" key={i}>
          <div style={{ flex: 3 }}><label>Goal {i + 1}</label><input value={g.text} onChange={(e) => setGoal(i, "text", e.target.value)} placeholder="e.g. Save Rs 100,000" /></div>
          <div><label>Area</label><select value={g.cat} onChange={(e) => setGoal(i, "cat", e.target.value)}>{CATS.map((c) => <option key={c}>{c}</option>)}</select></div>
          {goals.length > 1 && <div><label>&nbsp;</label><button className="btn secondary" onClick={() => setGoals(goals.filter((_, j) => j !== i))}>Remove</button></div>}
        </div>
      ))}
      <p className="noprint">{goals.length < 6 && <button className="btn secondary" onClick={() => setGoals([...goals, { text: "", cat: "Personal" }])}>+ Add goal</button>}</p>
      <h3 className="noprint">Daily habits to build</h3>
      <div className="row noprint">
        {habits.map((h, i) => (<div key={i}><label>Habit {i + 1}</label><input value={h} onChange={(e) => setHabits(habits.map((x, j) => j === i ? e.target.value : x))} placeholder="e.g. 30 min walk" /></div>))}
      </div>
      <p className="noprint"><button className="btn" onClick={printPlan}>Get my free plan — Print / Save as PDF</button></p>
      <div className="planner-sheet">
        <h2 style={{ textAlign: "center" }}>{name ? `${name}'s` : "My"} {type} Plan {year}</h2>
        {word && <p style={{ textAlign: "center" }}>Word of the year: <strong>{word}</strong></p>}
        {ready ? <p style={{ textAlign: "center" }}>{name} turns <strong>{ageInYear}</strong> on {birthday} {year} — your {stage}.</p> : <p className="muted" style={{ textAlign: "center" }}>Enter your name and date of birth above to unlock your free personal plan.</p>}
        <h3>Goals for {year}</h3>
        {filled.length ? <ol>{filled.map((g, i) => <li key={i}><strong>[{g.cat}]</strong> {g.text}</li>)}</ol> : <p className="muted">Add your goals above — they will appear here.</p>}
        <h3>Daily habits</h3>
        <ul>{habits.filter(Boolean).length ? habits.filter(Boolean).map((h, i) => <li key={i}>{h}</li>) : <li className="muted">Add up to three daily habits above.</li>}</ul>
        <h3>Month by month</h3>
        <table>
          <thead><tr><th>Month</th><th>Main focus</th><th>Done? ✓</th></tr></thead>
          <tbody>{MONTHS.map((m, i) => <tr key={m}><td>{m} {year}</td><td>{filled.length ? filled[i % filled.length].text : ""}</td><td></td></tr>)}</tbody>
        </table>
        <p className="muted">Made free at RanaFreeTools — ranafreetools.online. Saved automatically in your browser; nothing is uploaded.</p>
      </div>
    </div>
  );
}
