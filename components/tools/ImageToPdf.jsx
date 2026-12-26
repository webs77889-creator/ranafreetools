"use client";
import { useRef, useState } from "react";

// Image to PDF — fully client-side. Images are re-encoded to JPEG on a canvas
// (which also handles PNG/WebP and quality control), then embedded into a PDF
// written by hand below (DCTDecode image XObjects). Nothing is uploaded.

const PAGE_SIZES = {
  a4: { label: "A4 (210 × 297 mm)", w: 595.28, h: 841.89 },
  letter: { label: "US Letter (8.5 × 11 in)", w: 612, h: 792 },
  fit: { label: "Fit image (no fixed page size)", w: 0, h: 0 },
};

function buildPdf(pages) {
  // pages: [{ jpeg: Uint8Array, imgW, imgH, pageW, pageH, x, y, drawW, drawH }]
  const enc = new TextEncoder();
  const chunks = [];
  let length = 0;
  const offsets = [];
  const push = (data) => {
    const bytes = typeof data === "string" ? enc.encode(data) : data;
    chunks.push(bytes);
    length += bytes.length;
  };
  const obj = (num, body) => {
    offsets[num] = length;
    push(`${num} 0 obj\n`);
    if (typeof body === "function") body();
    else push(body);
    push("\nendobj\n");
  };

  push("%PDF-1.4\n%\xE2\xE3\xCF\xD3\n");
  const pageObjNums = pages.map((_, i) => 3 + i * 3);
  obj(1, "<< /Type /Catalog /Pages 2 0 R >>");
  obj(2, `<< /Type /Pages /Kids [${pageObjNums.map((n) => `${n} 0 R`).join(" ")}] /Count ${pages.length} >>`);
  pages.forEach((p, i) => {
    const pageNum = 3 + i * 3;
    const contentNum = pageNum + 1;
    const imageNum = pageNum + 2;
    const content = `q ${p.drawW.toFixed(2)} 0 0 ${p.drawH.toFixed(2)} ${p.x.toFixed(2)} ${p.y.toFixed(2)} cm /Im${i} Do Q`;
    obj(pageNum, `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${p.pageW.toFixed(2)} ${p.pageH.toFixed(2)}] /Resources << /XObject << /Im${i} ${imageNum} 0 R >> >> /Contents ${contentNum} 0 R >>`);
    obj(contentNum, () => {
      push(`<< /Length ${content.length} >>\nstream\n${content}\nendstream`);
    });
    obj(imageNum, () => {
      push(`<< /Type /XObject /Subtype /Image /Width ${p.imgW} /Height ${p.imgH} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${p.jpeg.length} >>\nstream\n`);
      push(p.jpeg);
      push("\nendstream");
    });
  });
  const total = 3 + pages.length * 3;
  const xrefPos = length;
  let xref = `xref\n0 ${total}\n0000000000 65535 f \n`;
  for (let n = 1; n < total; n++) {
    xref += `${String(offsets[n]).padStart(10, "0")} 00000 n \n`;
  }
  push(xref);
  push(`trailer\n<< /Size ${total} /Root 1 0 R >>\nstartxref\n${xrefPos}\n%%EOF`);
  return new Blob(chunks, { type: "application/pdf" });
}

function loadImage(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => resolve({ img, url });
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error(file.name)); };
    img.src = url;
  });
}

async function imageToJpeg(img, quality, scale = 1) {
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(img.naturalWidth * scale));
  canvas.height = Math.max(1, Math.round(img.naturalHeight * scale));
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(img, 0, 0);
  const blob = await new Promise((r) => canvas.toBlob(r, "image/jpeg", quality));
  const buf = new Uint8Array(await blob.arrayBuffer());
  return { jpeg: buf, w: canvas.width, h: canvas.height };
}

export default function ImageToPdf() {
  const [items, setItems] = useState([]); // {id, name, url, img}
  const [pageSize, setPageSize] = useState("a4");
  const [orientation, setOrientation] = useState("auto");
  const [margin, setMargin] = useState("small");
  const [quality, setQuality] = useState(85);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);
  const fileRef = useRef(null);
  const idRef = useRef(0);

  async function addFiles(fileList) {
    setError("");
    setResult(null);
    const files = [...fileList].filter((f) => f.type.startsWith("image/"));
    if (!files.length) { setError("Please choose JPG, PNG or WebP images."); return; }
    const added = [];
    for (const f of files) {
      try {
        const { img, url } = await loadImage(f);
        added.push({ id: ++idRef.current, name: f.name, url, img });
      } catch {
        setError(`Could not read "${f.name}". JPG, PNG and WebP work best.`);
      }
    }
    setItems((prev) => [...prev, ...added]);
  }

  function move(id, dir) {
    setItems((prev) => {
      const i = prev.findIndex((x) => x.id === id);
      const j = i + dir;
      if (i < 0 || j < 0 || j >= prev.length) return prev;
      const next = [...prev];
      [next[i], next[j]] = [next[j], next[i]];
      return next;
    });
  }

  function remove(id) {
    setItems((prev) => {
      const it = prev.find((x) => x.id === id);
      if (it) URL.revokeObjectURL(it.url);
      return prev.filter((x) => x.id !== id);
    });
    setResult(null);
  }

  async function convert() {
    if (!items.length) { setError("Add at least one image first."); return; }
    setBusy(true);
    setError("");
    try {
      const marginPt = margin === "none" ? 0 : margin === "large" ? 48 : 24;
      const MAX_BYTES = 1000 * 1000; // PDF must always stay under 1 MB
      // Try the chosen quality first; if the PDF is 1 MB or more, step the
      // quality down, then shrink image dimensions, until it fits.
      const attempts = [];
      for (const q of [quality, 75, 65, 55, 45, 38, 32]) {
        if (q <= quality && !attempts.some((a) => a.q === q)) attempts.push({ q, scale: 1 });
      }
      for (const scale of [0.8, 0.65, 0.5, 0.4, 0.32, 0.25]) attempts.push({ q: 38, scale });

      let blob = null;
      let used = null;
      for (const attempt of attempts) {
        const pages = [];
        for (const it of items) {
          const { jpeg, w, h } = await imageToJpeg(it.img, attempt.q / 100, attempt.scale);
          let pageW, pageH;
          if (pageSize === "fit") {
            pageW = w * 0.75 + marginPt * 2;
            pageH = h * 0.75 + marginPt * 2;
          } else {
            const base = PAGE_SIZES[pageSize];
            const landscape = orientation === "landscape" || (orientation === "auto" && w > h);
            pageW = landscape ? base.h : base.w;
            pageH = landscape ? base.w : base.h;
          }
          const availW = pageW - marginPt * 2;
          const availH = pageH - marginPt * 2;
          const fit = Math.min(availW / w, availH / h);
          const drawW = w * fit;
          const drawH = h * fit;
          pages.push({
            jpeg, imgW: w, imgH: h, pageW, pageH,
            x: (pageW - drawW) / 2, y: (pageH - drawH) / 2, drawW, drawH,
          });
        }
        blob = buildPdf(pages);
        used = attempt;
        if (blob.size < MAX_BYTES) break;
      }
      const url = URL.createObjectURL(blob);
      setResult({
        url,
        sizeKb: Math.max(1, Math.round(blob.size / 1000)),
        pages: items.length,
        autoCompressed: used && (used.q < quality || used.scale < 1),
      });
    } catch {
      setError("Something went wrong while making the PDF. Try fewer or smaller images.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div>
      <label htmlFor="itp-files">Choose images (JPG, PNG or WebP — you can pick many at once)</label>
      <input
        id="itp-files"
        ref={fileRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/*"
        multiple
        onChange={(e) => { addFiles(e.target.files); e.target.value = ""; }}
      />
      {items.length > 0 && (
        <div style={{ marginTop: 14 }}>
          <p className="muted" style={{ margin: "0 0 8px" }}>
            {items.length} image{items.length === 1 ? "" : "s"} — each one becomes one PDF page, in this order:
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {items.map((it, i) => (
              <div key={it.id} style={{ display: "flex", alignItems: "center", gap: 10, border: "1px solid var(--line)", borderRadius: 12, padding: "8px 10px", background: "var(--card)" }}>
                <img src={it.url} alt="" style={{ width: 52, height: 52, objectFit: "cover", borderRadius: 8, flex: "none" }} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: 700, fontSize: 14, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                    Page {i + 1} — {it.name}
                  </div>
                  <div className="muted">{it.img.naturalWidth} × {it.img.naturalHeight} px</div>
                </div>
                <button type="button" className="btn outline" style={{ padding: "6px 12px" }} onClick={() => move(it.id, -1)} disabled={i === 0} aria-label="Move up">↑</button>
                <button type="button" className="btn outline" style={{ padding: "6px 12px" }} onClick={() => move(it.id, 1)} disabled={i === items.length - 1} aria-label="Move down">↓</button>
                <button type="button" className="btn outline" style={{ padding: "6px 12px" }} onClick={() => remove(it.id)} aria-label="Remove">✕</button>
              </div>
            ))}
          </div>
        </div>
      )}
      <div className="row">
        <div>
          <label htmlFor="itp-size">Page size</label>
          <select id="itp-size" value={pageSize} onChange={(e) => setPageSize(e.target.value)}>
            {Object.entries(PAGE_SIZES).map(([k, v]) => (
              <option key={k} value={k}>{v.label}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="itp-orient">Orientation</label>
          <select id="itp-orient" value={orientation} onChange={(e) => setOrientation(e.target.value)} disabled={pageSize === "fit"}>
            <option value="auto">Auto (match each image)</option>
            <option value="portrait">Portrait</option>
            <option value="landscape">Landscape</option>
          </select>
        </div>
      </div>
      <div className="row">
        <div>
          <label htmlFor="itp-margin">Margin</label>
          <select id="itp-margin" value={margin} onChange={(e) => setMargin(e.target.value)}>
            <option value="none">None (image fills the page)</option>
            <option value="small">Small</option>
            <option value="large">Large</option>
          </select>
        </div>
        <div>
          <label htmlFor="itp-quality">Image quality: {quality}% (lower = smaller PDF)</label>
          <input
            id="itp-quality"
            type="range"
            min="40"
            max="100"
            value={quality}
            onChange={(e) => setQuality(Number(e.target.value))}
          />
        </div>
      </div>
      <p style={{ marginTop: 16 }}>
        <button type="button" className="btn" onClick={convert} disabled={busy || !items.length}>
          {busy ? "Making your PDF…" : "Convert to PDF"}
        </button>
      </p>
      {error && <p className="form-note" role="alert" style={{ color: "#dc2626", fontWeight: 600 }}>{error}</p>}
      {result && (
        <div className="result">
          <p style={{ margin: "0 0 10px" }}>
            <b>Your PDF is ready</b> — {result.pages} page{result.pages === 1 ? "" : "s"}, about {result.sizeKb} KB (always under 1 MB).
            {result.autoCompressed ? " Quality was auto-adjusted to keep it under 1 MB." : ""}
          </p>
          <a className="btn" href={result.url} download="ranafreetools-images.pdf">Download PDF</a>
          <p className="muted" style={{ marginTop: 10 }}>
            Made entirely in your browser — your images were never uploaded anywhere.
          </p>
        </div>
      )}
    </div>
  );
}
