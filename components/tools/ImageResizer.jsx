"use client";
import { useState, useRef, useEffect, useCallback } from "react";

// Image Resizer & Compressor + Passport Photo Maker.
// Two modes in ONE tool (same page, same slug):
//  1. Resize & Compress — the original resize feature.
//  2. Passport Photo — passport-size crop and background change.
// Everything runs in the browser with canvas — no image is uploaded anywhere.
// Rebuilt cutout.pro-style: country size presets + search + custom size,
// Classical + Stylish background colours.
// Download is FREE here — no sign-in, no credits.

// Sizes at 300 dpi (px = mm x 11.811, inch = 300 px).
const SIZE_PRESETS = [
  { label: "Pakistan Passport — 35 × 45 mm", w: 413, h: 531, common: true },
  { label: "US Visa — 2 × 2 inch", w: 600, h: 600, common: true },
  { label: "ID Card — 30 × 40 mm", w: 354, h: 472, common: true },
  { label: "2 × 2 inch — 500 × 500 px", w: 500, h: 500, common: true },
  { label: "India Passport — 2 × 2 inch", w: 600, h: 600 },
  { label: "India — 3.5 × 3.5 cm", w: 413, h: 413 },
  { label: "UK Passport — 35 × 45 mm", w: 413, h: 531 },
  { label: "Canada Passport — 50 × 70 mm", w: 591, h: 827 },
  { label: "Canada Visa — 35 × 45 mm", w: 413, h: 531 },
  { label: "Australia Passport — 35 × 45 mm", w: 413, h: 531 },
  { label: "China Passport — 33 × 48 mm", w: 390, h: 567 },
  { label: "China Visa — 33 × 48 mm", w: 390, h: 567 },
  { label: "Japan Passport — 35 × 45 mm", w: 413, h: 531 },
  { label: "Japan Visa — 45 × 45 mm", w: 531, h: 531 },
  { label: "Germany Passport — 35 × 45 mm", w: 413, h: 531 },
  { label: "France Passport — 35 × 45 mm", w: 413, h: 531 },
  { label: "Italy Passport — 35 × 45 mm", w: 413, h: 531 },
  { label: "Netherlands Passport — 35 × 45 mm", w: 413, h: 531 },
  { label: "Russia Passport — 35 × 45 mm", w: 413, h: 531 },
  { label: "Spain Passport — 30 × 40 mm", w: 354, h: 472 },
  { label: "Iran Passport — 30 × 40 mm", w: 354, h: 472 },
  { label: "Turkey Passport — 50 × 60 mm", w: 591, h: 709 },
  { label: "Saudi Arabia Passport — 40 × 60 mm", w: 472, h: 709 },
  { label: "UAE Visa — 45 × 35 mm", w: 531, h: 413 },
  { label: "Bangladesh Passport — 40 × 40 mm", w: 472, h: 472 },
  { label: "Malaysia Passport — 35 × 50 mm", w: 413, h: 591 },
  { label: "Philippines Passport — 45 × 45 mm", w: 531, h: 531 },
  { label: "Indonesia Passport — 40 × 60 mm", w: 472, h: 709 },
  { label: "Brazil Passport — 50 × 70 mm", w: 591, h: 827 },
  { label: "Mexico Passport — 25 × 30 mm", w: 295, h: 354 },
  { label: "South Africa Passport — 35 × 45 mm", w: 413, h: 531 },
  { label: "New Zealand Passport — 35 × 45 mm", w: 413, h: 531 },
  { label: "Nigeria Passport — 35 × 45 mm", w: 413, h: 531 },
  { label: "Kenya Passport — 2 × 2 inch", w: 600, h: 600 },
];

// Background colours (cutout.pro groups: Classical + Stylish).
const BG_CLASSICAL = [
  { name: "White", v: "#FFFFFF" },
  { name: "Red", v: "#FF0000" },
  { name: "Blue", v: "#438EDB" },
  { name: "Navy", v: "#2A385B" },
  { name: "Light blue", v: "#00BFF3" },
];
const BG_STYLISH = [
  "#66B5F2", "#CBE8FB", "#F7BEB3", "#B8DDE6", "#999999", "#FFFFFF",
  "#E0B97E", "#CCE2D6", "#40896E", "#C42134", "#777E90", "#ABB2C5",
  "#3F64BF", "#D16541", "#FDDAE1", "#000000", "#CDE9DF", "#DFCCB0",
];

export default function ImageResizer({ defaultMode, defaultTargetKb }) {
  // ---- shared / resize mode ----
  const [mode, setMode] = useState(defaultMode || "resize");
  const [img, setImg] = useState(null);
  const [w, setW] = useState(800);
  const [h, setH] = useState(600);
  const [ratio, setRatio] = useState(true);
  const [fmt, setFmt] = useState("image/jpeg");
  const [q, setQ] = useState(0.85);
  const [out, setOut] = useState("");
  const [targetKb, setTargetKb] = useState(defaultTargetKb ? String(defaultTargetKb) : "");
  const [outKb, setOutKb] = useState(null);
  const orig = useRef({ w: 0, h: 0 });

  // ---- passport mode ----
  const [pImg, setPImg] = useState(null);
  const [size, setSize] = useState({ w: 413, h: 531, label: "Pakistan Passport — 35 × 45 mm" });
  const [sizeSearch, setSizeSearch] = useState("");
  const [customW, setCustomW] = useState("");
  const [customH, setCustomH] = useState("");
  const [zoom, setZoom] = useState(1);
  const [off, setOff] = useState({ x: 0, y: 0 });
  const [bgRemove, setBgRemove] = useState(false);
  const [tol, setTol] = useState(60);
  const [bgColor, setBgColor] = useState("#FFFFFF");
  const [bgTab, setBgTab] = useState("classical");
  const [fmtP, setFmtP] = useState("image/png");
  const [outP, setOutP] = useState("");
  const canvasRef = useRef(null);
  const drag = useRef(null);

  const load = (e) => {
    const f = e.target.files[0]; if (!f) return;
    const r = new FileReader();
    r.onload = () => {
      const im = new Image();
      im.onload = () => { orig.current = { w: im.naturalWidth, h: im.naturalHeight }; setW(im.naturalWidth); setH(im.naturalHeight); setImg(r.result); setOut(""); };
      im.src = r.result;
    };
    r.readAsDataURL(f);
  };
  const changeW = (v) => { setW(v); if (ratio && orig.current.w) setH(Math.round((v / orig.current.w) * orig.current.h)); };
  const dataUrlKb = (u) => {
    const b64 = (u.split(",")[1] || "");
    return Math.max(1, Math.round((b64.length * 3) / 4 / 1024));
  };
  const run = () => {
    if (!img) return;
    const im = new Image();
    im.onload = () => {
      const c = document.createElement("canvas"); c.width = w; c.height = h;
      c.getContext("2d").drawImage(im, 0, 0, w, h);
      const url = c.toDataURL(fmt, q);
      setOut(url); setOutKb(dataUrlKb(url));
    };
    im.src = img;
  };
  // Compress to a target file size: try qualities from high to low and keep
  // the highest quality whose output fits the target. Works with JPG/WebP
  // (PNG is lossless, so quality does not change its size).
  const runToSize = () => {
    if (!img) return;
    const target = parseInt(targetKb, 10);
    if (!target || target <= 0) { run(); return; }
    if (fmt === "image/png") { run(); return; }
    const im = new Image();
    im.onload = () => {
      const c = document.createElement("canvas"); c.width = w; c.height = h;
      c.getContext("2d").drawImage(im, 0, 0, w, h);
      const quals = [0.92, 0.85, 0.75, 0.65, 0.55, 0.45, 0.35, 0.25, 0.15, 0.08];
      let best = null, bestQ = quals[quals.length - 1];
      for (const qq of quals) {
        const url = c.toDataURL(fmt, qq);
        if (dataUrlKb(url) <= target) { best = url; bestQ = qq; break; }
        best = url; bestQ = qq;
      }
      setQ(bestQ); setOut(best); setOutKb(dataUrlKb(best));
    };
    im.src = img;
  };

  const loadPassport = (e) => {
    const f = e.target.files[0]; if (!f) return;
    const r = new FileReader();
    r.onload = () => {
      const im = new Image();
      im.onload = () => { setPImg(im); setZoom(1); setOff({ x: 0, y: 0 }); setOutP(""); };
      im.src = r.result;
    };
    r.readAsDataURL(f);
  };

  const applyCustomSize = () => {
    const cw = parseInt(customW, 10), ch = parseInt(customH, 10);
    if (cw >= 50 && cw <= 2000 && ch >= 50 && ch <= 2000) {
      setSize({ w: cw, h: ch, label: `Custom — ${cw} × ${ch} px` });
      setOutP("");
    }
  };

  const drawPassport = useCallback(() => {
    const c = canvasRef.current;
    if (!c || !pImg) return;
    const W = size.w, H = size.h;
    c.width = W; c.height = H;
    // Step 1: draw the photo cover-fit with zoom + drag offset onto a temp canvas.
    const t = document.createElement("canvas");
    t.width = W; t.height = H;
    const tc = t.getContext("2d");
    const scale = Math.max(W / pImg.naturalWidth, H / pImg.naturalHeight) * zoom;
    const dw = pImg.naturalWidth * scale, dh = pImg.naturalHeight * scale;
    tc.drawImage(pImg, (W - dw) / 2 + off.x, (H - dh) / 2 + off.y, dw, dh);
    // Step 2: background removal (plain backgrounds work best) — sample the corners.
    // Flood fill from the border: only pixels CONNECTED to the edge through
    // similar colours are background. The old version removed every matching
    // pixel anywhere, so the colour also landed ON the person (face/shirt).
    if (bgRemove) {
      const d = tc.getImageData(0, 0, W, H);
      const px = d.data;
      const sample = (x, y) => { const i = (y * W + x) * 4; return [px[i], px[i + 1], px[i + 2]]; };
      const corners = [sample(4, 4), sample(W - 5, 4), sample(4, H - 5), sample(W - 5, H - 5)];
      const bg = [0, 1, 2].map((k) => Math.round(corners.reduce((s, cc) => s + cc[k], 0) / 4));
      const thr = tol;
      const distAt = (i) => Math.sqrt((px[i] - bg[0]) ** 2 + (px[i + 1] - bg[1]) ** 2 + (px[i + 2] - bg[2]) ** 2);
      const seen = new Uint8Array(W * H);
      const stack = [];
      const push = (x, y) => {
        if (x < 0 || y < 0 || x >= W || y >= H) return;
        const idx = y * W + x;
        if (seen[idx]) return;
        seen[idx] = 1;
        if (distAt(idx * 4) < thr) stack.push(idx);
      };
      for (let x = 0; x < W; x++) { push(x, 0); push(x, H - 1); }
      for (let y = 0; y < H; y++) { push(0, y); push(W - 1, y); }
      while (stack.length) {
        const idx = stack.pop();
        const i = idx * 4;
        const dist = distAt(i);
        if (dist < thr * 0.55) px[i + 3] = 0;
        else px[i + 3] = Math.round(px[i + 3] * ((dist - thr * 0.55) / (thr * 0.45)));
        const x = idx % W, y = (idx / W) | 0;
        push(x + 1, y); push(x - 1, y); push(x, y + 1); push(x, y - 1);
      }
      tc.putImageData(d, 0, 0);
    }
    // Step 3: fill the chosen background colour, then the photo on top.
    const ctx = c.getContext("2d");
    ctx.fillStyle = bgColor;
    ctx.fillRect(0, 0, W, H);
    ctx.drawImage(t, 0, 0);
  }, [pImg, size, zoom, off, bgRemove, tol, bgColor]);

  useEffect(() => { drawPassport(); }, [drawPassport]);

  const onPointerDown = (e) => {
    if (!pImg) return;
    drag.current = { x: e.clientX, y: e.clientY, ox: off.x, oy: off.y };
    e.target.setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e) => {
    if (!drag.current || !canvasRef.current) return;
    const k = canvasRef.current.width / canvasRef.current.clientWidth;
    setOff({ x: drag.current.ox + (e.clientX - drag.current.x) * k, y: drag.current.oy + (e.clientY - drag.current.y) * k });
  };
  const onPointerUp = () => { drag.current = null; };

  const downloadPassport = () => {
    const c = canvasRef.current;
    if (!c || !pImg) return;
    drawPassport();
    const url = c.toDataURL(fmtP, 0.92);
    setOutP(url);
    const a = document.createElement("a");
    a.href = url;
    a.download = `passport-${size.w}x${size.h}.${fmtP.split("/")[1]}`;
    a.click();
  };

  // Picking a colour must also remove the background — otherwise the colour
  // is painted UNDER the fully-opaque photo and nothing visibly changes.
  const pickBgColor = (v) => { setBgColor(v); setBgRemove(true); };

  const swatch = (list, value, onPick) => (
    <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 6 }}>
      {list.map((s) => {
        const v = typeof s === "string" ? s : s.v;
        const name = typeof s === "string" ? s : s.name;
        return (
          <button
            key={v}
            type="button"
            title={name}
            aria-label={name}
            onClick={() => onPick(v)}
            style={{
              width: 30, height: 30, borderRadius: "50%", cursor: "pointer",
              background: v, border: value === v ? "3px solid #4f46e5" : "1px solid #cbd5e1",
            }}
          />
        );
      })}
    </div>
  );

  const filteredSizes = SIZE_PRESETS.filter((p) => p.label.toLowerCase().includes(sizeSearch.trim().toLowerCase()));

  return (
    <div>
      <div className="mode-cards">
        <button type="button" className={`mode-card${mode === "resize" ? " active" : ""}`} onClick={() => setMode("resize")}>
          <span className="mc-icon">▣</span>
          <span>
            <span className="mc-title">Resize &amp; Compress</span>
            <span className="mc-desc">Resize, compress and convert any image — JPG, PNG or WebP, in seconds.</span>
            <span className="mc-free">FREE · No sign-up</span>
          </span>
        </button>
        <button type="button" className={`mode-card${mode === "passport" ? " active" : ""}`} onClick={() => setMode("passport")}>
          <span className="mc-icon">🪪</span>
          <span>
            <span className="mc-title">Passport Photo Maker</span>
            <span className="mc-desc">Passport-size photo with a new background colour — free, no sign-up.</span>
            <span className="mc-free">FREE · No sign-up</span>
          </span>
        </button>
      </div>

      {mode === "resize" && (
        <div>
          <label>Upload an image</label>
          <input type="file" accept="image/*" onChange={load} />
          {img && <>
            <div style={{ marginTop: 12 }}>
              <p className="muted">Original preview:</p>
              <img src={img} alt="Original" style={{ maxWidth: 320, maxHeight: 320, objectFit: "contain", border: "1px solid #cbd5e1", borderRadius: 12 }} />
            </div>
            <div className="row">
              <div><label>Width (px)</label><input type="number" value={w} onChange={(e) => changeW(+e.target.value || 0)} /></div>
              <div><label>Height (px)</label><input type="number" value={h} onChange={(e) => setH(+e.target.value || 0)} /></div>
            </div>
            <label><input type="checkbox" checked={ratio} onChange={(e) => setRatio(e.target.checked)} /> Keep aspect ratio</label>
            <div className="row">
              <div><label>Format</label><select value={fmt} onChange={(e) => setFmt(e.target.value)}><option value="image/jpeg">JPG</option><option value="image/png">PNG</option><option value="image/webp">WebP</option></select></div>
              <div><label>Quality ({Math.round(q * 100)}%)</label><input type="range" min="0.1" max="1" step="0.05" value={q} onChange={(e) => setQ(+e.target.value)} /></div>
            </div>
            <div><label>Target file size (KB) — optional</label><input type="number" min="5" placeholder="e.g. 100" value={targetKb} onChange={(e) => setTargetKb(e.target.value)} /><p className="muted">Leave empty to resize normally. With a target, the tool picks the best quality that fits — works with JPG and WebP (PNG is lossless, so pick JPG or WebP for a target size).</p></div>
            <p>{targetKb ? <button className="btn" onClick={runToSize}>Compress to {targetKb} KB</button> : <button className="btn" onClick={run}>Resize &amp; Compress</button>}</p>
            <p className="muted">Original: {orig.current.w} × {orig.current.h} px. Processing happens in your browser — nothing is uploaded.</p>
          </>}
          {out && <div className="result"><img src={out} alt="Resized" width={w} height={h} style={{ maxWidth: "100%" }} />{outKb !== null && <p>Output size: <b>~{outKb} KB</b>{targetKb ? ` (target: ${targetKb} KB)` : ""}</p>}<p><a className="btn" href={out} download={`resized-${w}x${h}.${fmt.split("/")[1]}`}>Download image</a></p></div>}
        </div>
      )}

      {mode === "passport" && (
        <div>
          <p className="muted">Make a passport-size photo and change the background colour — all in your browser, free. Your photo is never uploaded.</p>
          <label>Upload your photo</label>
          <input type="file" accept="image/*" onChange={loadPassport} />
          {pImg && (
            <>
              <div style={{ marginTop: 12 }}>
                <label>Photo size — {size.label} ({size.w} × {size.h} px)</label>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 6 }}>
                  {SIZE_PRESETS.filter((p) => p.common).map((p) => (
                    <button key={p.label} type="button" className={size.label === p.label ? "btn" : "btn outline"} style={{ fontSize: 13, padding: "8px 12px" }} onClick={() => { setSize(p); setOutP(""); }}>{p.label}</button>
                  ))}
                </div>
                <input type="text" placeholder="Search country — e.g. India, UK, Canada…" value={sizeSearch} onChange={(e) => setSizeSearch(e.target.value)} style={{ marginTop: 10 }} />
                {sizeSearch.trim() !== "" && (
                  <div style={{ maxHeight: 180, overflowY: "auto", border: "1px solid #e2e8f0", borderRadius: 10, marginTop: 6 }}>
                    {filteredSizes.length === 0 && <p className="muted" style={{ padding: "8px 12px" }}>No size found — use custom size below.</p>}
                    {filteredSizes.map((p) => (
                      <button key={p.label} type="button" onClick={() => { setSize(p); setOutP(""); setSizeSearch(""); }} style={{ display: "block", width: "100%", textAlign: "left", background: "none", border: "none", borderBottom: "1px solid #f1f5f9", padding: "9px 12px", cursor: "pointer", fontSize: 14 }}>{p.label} — {p.w} × {p.h} px</button>
                    ))}
                  </div>
                )}
                <div className="row" style={{ marginTop: 10 }}>
                  <div><label>Custom width (px)</label><input type="number" placeholder="e.g. 413" value={customW} onChange={(e) => setCustomW(e.target.value)} /></div>
                  <div><label>Custom height (px)</label><input type="number" placeholder="e.g. 531" value={customH} onChange={(e) => setCustomH(e.target.value)} /></div>
                </div>
                <p><button type="button" className="btn outline" onClick={applyCustomSize}>Apply custom size</button></p>
              </div>
              <div className="preview-sticky" style={{ textAlign: "center", marginTop: 16 }}>
                <canvas
                  ref={canvasRef}
                  onPointerDown={onPointerDown}
                  onPointerMove={onPointerMove}
                  onPointerUp={onPointerUp}
                  style={{ maxWidth: 320, width: "100%", height: "auto", border: "1px solid #cbd5e1", borderRadius: 12, touchAction: "none", cursor: "grab" }}
                />
                <p className="muted">Drag the photo to position it. Use zoom to fit your face in the frame.</p>
              </div>
              <div><label>Zoom ({zoom.toFixed(2)}×)</label><input type="range" min="1" max="3" step="0.05" value={zoom} onChange={(e) => setZoom(+e.target.value)} /></div>
              <label style={{ marginTop: 12 }}><input type="checkbox" checked={bgRemove} onChange={(e) => setBgRemove(e.target.checked)} /> Remove background (works best on plain backgrounds)</label>
              {bgRemove && <div><label>Removal sensitivity ({tol})</label><input type="range" min="10" max="140" step="5" value={tol} onChange={(e) => setTol(+e.target.value)} /></div>}
              <div style={{ marginTop: 12 }}>
                <label>Background colour</label>
                <div style={{ display: "flex", gap: 8, marginTop: 6 }}>
                  <button type="button" className={bgTab === "classical" ? "btn" : "btn outline"} style={{ fontSize: 13, padding: "6px 12px" }} onClick={() => setBgTab("classical")}>Classical</button>
                  <button type="button" className={bgTab === "stylish" ? "btn" : "btn outline"} style={{ fontSize: 13, padding: "6px 12px" }} onClick={() => setBgTab("stylish")}>Stylish</button>
                  <label style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13, marginLeft: 4 }}>Custom <input type="color" value={bgColor} onChange={(e) => pickBgColor(e.target.value)} style={{ width: 34, height: 30, padding: 0, border: "1px solid #cbd5e1", borderRadius: 6, background: "none" }} /></label>
                </div>
                {bgTab === "classical" ? swatch(BG_CLASSICAL, bgColor, pickBgColor) : swatch(BG_STYLISH, bgColor, pickBgColor)}
                <p className="muted">Colour chunte hi background remove ho jaye ga — plain background wali photo par behtreen result milta hai.</p>
              </div>
              <div className="row" style={{ marginTop: 12 }}>
                <div><label>Format</label><select value={fmtP} onChange={(e) => setFmtP(e.target.value)}><option value="image/png">PNG</option><option value="image/jpeg">JPG</option></select></div>
              </div>
              <p><button className="btn" onClick={downloadPassport}>Download Passport Photo</button></p>
              <p className="muted">Size: {size.w} × {size.h} px. Tip: use a front-facing photo with a plain background and good light for the best result.</p>
              {outP && <div className="result"><img src={outP} alt="Passport photo" width={size.w} height={size.h} style={{ maxWidth: 200 }} /><p><a className="btn" href={outP} download={`passport-${size.w}x${size.h}.${fmtP.split("/")[1]}`}>Download again</a></p></div>}
            </>
          )}
        </div>
      )}
    </div>
  );
}
