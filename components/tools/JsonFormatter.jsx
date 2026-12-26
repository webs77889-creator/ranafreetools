"use client";
import { useState } from "react";
export default function JsonFormatter() {
  const [input, setInput] = useState('{"name":"RanaFreeTools","tools":17,"free":true}');
  const [out, setOut] = useState("");
  const [err, setErr] = useState("");
  const fmt = () => { try { setOut(JSON.stringify(JSON.parse(input), null, 2)); setErr(""); } catch (e) { setErr(e.message); setOut(""); } };
  const min = () => { try { setOut(JSON.stringify(JSON.parse(input))); setErr(""); } catch (e) { setErr(e.message); setOut(""); } };
  return (
    <div>
      <label htmlFor="json">Paste JSON</label>
      <textarea id="json" value={input} onChange={(e) => setInput(e.target.value)} />
      <p><button className="btn" onClick={fmt}>Format</button> <button className="btn secondary" onClick={min}>Minify</button> <button className="btn secondary" onClick={() => { setInput(""); setOut(""); setErr(""); }}>Clear</button></p>
      {err && <p style={{ color: "red" }}>Invalid JSON: {err}</p>}
      {out && !err && <p style={{ color: "green" }}>Valid JSON ✓</p>}
      {out && <><label>Result</label><textarea readOnly value={out} /><p><button className="btn secondary" onClick={() => navigator.clipboard.writeText(out)}>Copy result</button></p></>}
    </div>
  );
}
