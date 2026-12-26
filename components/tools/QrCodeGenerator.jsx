"use client";
import { useState, useRef, useEffect } from "react";

// QR Code Generator — free static QR codes.
// Modes: URL, Text, WiFi, vCard, Email, SMS, Phone, Image.
// Options: foreground/background colours, dot style (square, rounded, dots,
// classy, extra-rounded, diamond, heart, star), corner style, size,
// error-correction level, centre logo. Downloads: PNG + SVG.
// Nothing is uploaded anywhere — the code is drawn in your browser —
// EXCEPT Image mode: the photo is compressed in the browser, then uploaded
// to ImgBB (via the site's own /api/upload-image route, key kept server-side)
// so the QR code can link to it. A photo can never fit inside a QR code
// itself (max ~3 KB); the QR always holds the image link.
// Static codes only: the destination is baked into the code and cannot be
// changed after printing, and there is no scan tracking. Codes never expire.
//
// Rendering note (verified against the library source, 13 Nov 2026): the
// library's update() clears the container and re-appends, but the preview
// stopped updating after the first render in live testing — so this
// component re-creates the QRCodeStyling instance on every change instead
// (constructor + append, the path proven to work). Do NOT switch back to
// update() without a live interaction test.

const MODES = [["url", "Website URL"], ["text", "Text"], ["wifi", "WiFi"], ["vcard", "Contact (vCard)"], ["email", "Email"], ["sms", "SMS"], ["phone", "Phone"], ["image", "Image"]];

const DOT_STYLES = [["square", "Square"], ["rounded", "Rounded"], ["dot", "Dots"], ["classy", "Classy"], ["extra-rounded", "Extra rounded"], ["diamond", "Diamond"], ["heart", "Heart"], ["star", "Star"]];

const CORNER_STYLES = [["square", "Square"], ["extra-rounded", "Extra rounded"], ["dot", "Dot"], ["classy", "Classy"]];

const escWifi = (s) => s.replace(/([\\;,":])/g, "\\$1");

export default function QrCodeGenerator() {
  const [mode, setMode] = useState("url");
  const [url, setUrl] = useState("https://www.ranafreetools.online");
  const [text, setText] = useState("");
  const [wifiSsid, setWifiSsid] = useState("");
  const [wifiPass, setWifiPass] = useState("");
  const [wifiEnc, setWifiEnc] = useState("WPA");
  const [wifiHidden, setWifiHidden] = useState(false);
  const [vcFirst, setVcFirst] = useState("");
  const [vcLast, setVcLast] = useState("");
  const [vcPhone, setVcPhone] = useState("");
  const [vcEmail, setVcEmail] = useState("");
  const [vcOrg, setVcOrg] = useState("");
  const [emailTo, setEmailTo] = useState("");
  const [emailSubject, setEmailSubject] = useState("");
  const [emailBody, setEmailBody] = useState("");
  const [smsNumber, setSmsNumber] = useState("");
  const [smsMessage, setSmsMessage] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [imageName, setImageName] = useState("");
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const [fg, setFg] = useState("#000000");
  const [bg, setBg] = useState("#ffffff");
  const [dotType, setDotType] = useState("square");
  const [cornerType, setCornerType] = useState("square");
  const [size, setSize] = useState(512);
  const [ecLevel, setEcLevel] = useState("Q");
  const [logo, setLogo] = useState(null);
  const [lib, setLib] = useState(null);

  const boxRef = useRef(null);
  const qrRef = useRef(null);

  // The library touches the DOM, so load it only in the browser.
  useEffect(() => {
    let live = true;
    import("@liquid-js/qr-code-styling").then((m) => { if (live) setLib(m); });
    return () => { live = false; };
  }, []);

  const data = (() => {
    switch (mode) {
      case "url": { let u = url.trim(); if (u && !/^[a-z][a-z0-9+.-]*:/i.test(u)) u = "https://" + u; return u; }
      case "text": return text;
      case "wifi": return wifiSsid.trim() ? `WIFI:T:${wifiEnc};S:${escWifi(wifiSsid.trim())};P:${escWifi(wifiPass)};H:${wifiHidden ? "true" : "false"};;` : "";
      case "vcard": {
        if (!vcFirst.trim() && !vcLast.trim()) return "";
        const lines = ["BEGIN:VCARD", "VERSION:3.0", `N:${vcLast.trim()};${vcFirst.trim()};;;`, `FN:${(vcFirst.trim() + " " + vcLast.trim()).trim()}`];
        if (vcPhone.trim()) lines.push(`TEL:${vcPhone.trim()}`);
        if (vcEmail.trim()) lines.push(`EMAIL:${vcEmail.trim()}`);
        if (vcOrg.trim()) lines.push(`ORG:${vcOrg.trim()}`);
        lines.push("END:VCARD");
        return lines.join("\n");
      }
      case "email": {
        if (!emailTo.trim()) return "";
        const q = [];
        if (emailSubject.trim()) q.push("subject=" + encodeURIComponent(emailSubject.trim()));
        if (emailBody.trim()) q.push("body=" + encodeURIComponent(emailBody.trim()));
        return `mailto:${emailTo.trim()}${q.length ? "?" + q.join("&") : ""}`;
      }
      case "sms": return smsNumber.trim() ? `SMSTO:${smsNumber.trim()}:${smsMessage}` : "";
      case "phone": return phoneNumber.trim() ? `tel:${phoneNumber.trim()}` : "";
      case "image": return imageUrl;
      default: return "";
    }
  })();

  // A logo covers the middle of the code, so error correction must be High.
  const effectiveEc = logo ? "H" : ecLevel;

  // Re-create the QR instance on every change (see the rendering note above).
  useEffect(() => {
    if (!lib || !boxRef.current) return;
    if (!data) { boxRef.current.innerHTML = ""; qrRef.current = null; return; }
    const qr = new lib.QRCodeStyling({
      width: size, height: size, size, data,
      image: logo || undefined,
      dotsOptions: { color: fg, type: dotType, size: 10 },
      cornersSquareOptions: { color: fg, type: cornerType },
      cornersDotOptions: { color: fg, type: cornerType },
      backgroundOptions: { color: bg },
      imageOptions: { crossOrigin: "anonymous", margin: 1, imageSize: 0.4 },
      qrOptions: { errorCorrectionLevel: effectiveEc },
    });
    qr.append(boxRef.current);
    qrRef.current = qr;
    return () => { if (boxRef.current) boxRef.current.innerHTML = ""; qrRef.current = null; };
  }, [lib, data, size, logo, fg, bg, dotType, cornerType, effectiveEc]);

  const onLogo = (e) => {
    const f = e.target.files && e.target.files[0];
    if (!f) return;
    const r = new FileReader();
    r.onload = () => setLogo(String(r.result));
    r.readAsDataURL(f);
  };

  // Shrink the photo in the browser before uploading: max 1600px on the
  // long edge, JPEG quality 0.85 (PNG stays PNG so transparency survives).
  // A smaller file uploads faster and the QR link opens quicker.
  // The file is read as a data URL, NOT a blob: URL — the site's CSP
  // (img-src 'self' data: https:) blocks blob: images, so a blob URL
  // would fail to load here.
  const compressImage = (file) => new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, 1600 / Math.max(img.width, img.height));
        const w = Math.max(1, Math.round(img.width * scale));
        const h = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement("canvas");
        canvas.width = w; canvas.height = h;
        canvas.getContext("2d").drawImage(img, 0, 0, w, h);
        const type = file.type === "image/png" ? "image/png" : "image/jpeg";
        canvas.toBlob((blob) => {
          if (!blob) return reject(new Error("Could not compress the image."));
          const r = new FileReader();
          r.onload = () => resolve(String(r.result));
          r.onerror = () => reject(new Error("Could not read the image."));
          r.readAsDataURL(blob);
        }, type, 0.85);
      };
      img.onerror = () => reject(new Error("That file could not be opened as an image."));
      img.src = String(reader.result);
    };
    reader.onerror = () => reject(new Error("Could not read the image."));
    reader.readAsDataURL(file);
  });

  const onImage = async (e) => {
    const f = e.target.files && e.target.files[0];
    if (!f) return;
    setUploadError("");
    if (!f.type.startsWith("image/")) { setUploadError("Please choose an image file (JPG, PNG or WebP)."); return; }
    if (f.size > 32 * 1024 * 1024) { setUploadError("That image is over 32 MB — please choose a smaller one."); return; }
    setUploading(true);
    try {
      const dataUrl = await compressImage(f);
      const res = await fetch("/api/upload-image", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ image: dataUrl }) });
      const out = await res.json();
      if (!res.ok || !out.url) throw new Error(out.error || "Upload failed.");
      setImageUrl(out.url);
      setImageName(f.name);
    } catch (err) {
      setUploadError(err.message || "Upload failed. Please try again.");
    } finally {
      setUploading(false);
    }
  };

  const download = (ext) => {
    if (!lib || !qrRef.current || !data) return;
    lib.browserUtils.download(qrRef.current, { extension: ext }, { width: size, height: size });
  };

  return (
    <div>
      <p>{MODES.map(([k, l]) => <button key={k} className={mode === k ? "btn" : "btn secondary"} style={{ margin: 2 }} onClick={() => setMode(k)}>{l}</button>)}</p>
      {mode === "url" && <>
        <label>Website URL</label>
        <input value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://example.com" />
      </>}
      {mode === "text" && <>
        <label>Text</label>
        <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Any text — a message, a code, a link" />
      </>}
      {mode === "wifi" && <>
        <label>Network name (SSID)</label>
        <input value={wifiSsid} onChange={(e) => setWifiSsid(e.target.value)} placeholder="MyHomeWiFi" />
        <label>Password</label>
        <input type="password" value={wifiPass} onChange={(e) => setWifiPass(e.target.value)} placeholder="WiFi password" />
        <div className="row"><div><label>Security</label><select value={wifiEnc} onChange={(e) => setWifiEnc(e.target.value)}><option value="WPA">WPA / WPA2</option><option value="WEP">WEP</option><option value="nopass">No password</option></select></div><div><label>Hidden network?</label><select value={wifiHidden ? "yes" : "no"} onChange={(e) => setWifiHidden(e.target.value === "yes")}><option value="no">No</option><option value="yes">Yes</option></select></div></div>
      </>}
      {mode === "vcard" && <>
        <div className="row"><div><label>First name</label><input value={vcFirst} onChange={(e) => setVcFirst(e.target.value)} placeholder="Rana" /></div><div><label>Last name</label><input value={vcLast} onChange={(e) => setVcLast(e.target.value)} placeholder="Zamin" /></div></div>
        <div className="row"><div><label>Phone</label><input value={vcPhone} onChange={(e) => setVcPhone(e.target.value)} placeholder="+92 320 0000000" /></div><div><label>Email</label><input value={vcEmail} onChange={(e) => setVcEmail(e.target.value)} placeholder="name@example.com" /></div></div>
        <label>Organisation (optional)</label>
        <input value={vcOrg} onChange={(e) => setVcOrg(e.target.value)} placeholder="Company or shop name" />
      </>}
      {mode === "email" && <>
        <label>Email address</label>
        <input value={emailTo} onChange={(e) => setEmailTo(e.target.value)} placeholder="name@example.com" />
        <label>Subject (optional)</label>
        <input value={emailSubject} onChange={(e) => setEmailSubject(e.target.value)} placeholder="Hello" />
        <label>Message (optional)</label>
        <input value={emailBody} onChange={(e) => setEmailBody(e.target.value)} placeholder="Your message" />
      </>}
      {mode === "sms" && <>
        <label>Phone number</label>
        <input value={smsNumber} onChange={(e) => setSmsNumber(e.target.value)} placeholder="+92 320 0000000" />
        <label>Message (optional)</label>
        <input value={smsMessage} onChange={(e) => setSmsMessage(e.target.value)} placeholder="Your message" />
      </>}
      {mode === "phone" && <>
        <label>Phone number</label>
        <input value={phoneNumber} onChange={(e) => setPhoneNumber(e.target.value)} placeholder="+92 320 0000000" />
        <p className="muted">Scanning this code opens the phone dialler with the number filled in.</p>
      </>}
      {mode === "image" && <>
        <label>Choose a photo</label>
        <input type="file" accept="image/*" onChange={onImage} />
        <p className="muted">Your photo is compressed in your browser first (max 1600px), then uploaded to ImgBB so the QR code can link to it. A photo can never fit inside a QR code itself — a QR holds about 3 KB, while even a small compressed photo is bigger than that. Anyone who scans the code opens the photo in their browser.</p>
        {uploading && <p>Uploading your photo…</p>}
        {uploadError && <p style={{ color: "#b91c1c" }}>{uploadError}</p>}
        {imageUrl && <>
          <p><img src={imageUrl} alt={imageName || "Uploaded photo"} style={{ maxWidth: 220, borderRadius: 12 }} /></p>
          <p><a href={imageUrl} target="_blank" rel="noopener noreferrer">Open the uploaded photo</a> · <button className="btn secondary" onClick={() => { setImageUrl(""); setImageName(""); }}>Remove photo</button></p>
        </>}
      </>}
      <div className="row"><div><label>Code colour</label><input type="color" value={fg} onChange={(e) => setFg(e.target.value)} /></div><div><label>Background colour</label><input type="color" value={bg} onChange={(e) => setBg(e.target.value)} /></div></div>
      <div className="row"><div><label>Dot style</label><select value={dotType} onChange={(e) => setDotType(e.target.value)}>{DOT_STYLES.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select></div><div><label>Corner style</label><select value={cornerType} onChange={(e) => setCornerType(e.target.value)}>{CORNER_STYLES.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select></div></div>
      <div className="row"><div><label>Size (px)</label><select value={size} onChange={(e) => setSize(+e.target.value)}><option value={256}>256 × 256</option><option value={512}>512 × 512</option><option value={1024}>1024 × 1024</option></select></div><div><label>Error correction</label><select value={ecLevel} onChange={(e) => setEcLevel(e.target.value)} disabled={!!logo}><option value="L">L — Low (7%)</option><option value="M">M — Medium (15%)</option><option value="Q">Q — Quartile (25%)</option><option value="H">H — High (30%)</option></select></div></div>
      <div><label>Logo in the centre (optional)</label><input type="file" accept="image/png,image/jpeg,image/svg+xml" onChange={onLogo} />{logo && <p><button className="btn secondary" onClick={() => setLogo(null)}>Remove logo</button></p>}</div>
      {logo && <p className="muted">Logo added — error correction is set to High (30%) so the code still scans with the middle covered.</p>}
      <div className="result">
        <div ref={boxRef} style={{ maxWidth: 320, margin: "0 auto" }} />
        {!data && <p className="muted">Enter something above to generate your QR code.</p>}
        {data && <p><button className="btn" onClick={() => download("png")}>Download PNG</button> <button className="btn secondary" onClick={() => download("svg")}>Download SVG</button></p>}
      </div>
      <p className="muted">Test-scan your code with your phone before printing — especially with a logo, a fancy shape or light colours. Static codes never expire and the destination cannot be changed after printing, so check the link first. Your data never leaves your browser, except in Image mode, where the photo is uploaded to ImgBB so the QR code can link to it.</p>
    </div>
  );
}
