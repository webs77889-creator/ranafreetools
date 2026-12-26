"use client";
import { useState } from "react";
function vid(url) {
  const m = url.match(/(?:v=|youtu\.be\/|shorts\/|embed\/)([A-Za-z0-9_-]{11})/);
  return m ? m[1] : null;
}
export default function YouTubeThumbnail() {
  const [url, setUrl] = useState("");
  const [id, setId] = useState("");
  const [err, setErr] = useState("");
  const go = () => { const v = vid(url); if (!v) { setErr("Please paste a valid YouTube video URL."); setId(""); } else { setErr(""); setId(v); } };
  const sizes = [
    { label: "Max quality (1280×720)", file: "maxresdefault.jpg", w: 1280, h: 720 },
    { label: "High quality (480×360)", file: "hqdefault.jpg", w: 480, h: 360 },
    { label: "Medium (320×180)", file: "mqdefault.jpg", w: 320, h: 180 },
    { label: "Default (120×90)", file: "default.jpg", w: 120, h: 90 },
  ];
  return (
    <div>
      <label htmlFor="yt">YouTube video URL</label>
      <input id="yt" placeholder="https://www.youtube.com/watch?v=..." value={url} onChange={(e) => setUrl(e.target.value)} />
      <p><button className="btn" onClick={go}>Get Thumbnails</button></p>
      {err && <p style={{ color: "red" }}>{err}</p>}
      {id && sizes.map((s) => {
        const src = `https://img.youtube.com/vi/${id}/${s.file}`;
        return (
          <div className="thumb" key={s.file}>
            <img src={src} alt={s.label} width={s.w} height={s.h} />
            <div><b>{s.label}</b><br /><a href={src} download target="_blank" rel="noreferrer">Download</a></div>
          </div>
        );
      })}
      <p className="muted">Supported: watch URLs, youtu.be links and Shorts links.</p>
    </div>
  );
}
