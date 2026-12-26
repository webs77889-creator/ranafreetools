"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";

const POPULAR = [
  { slug: "image-resizer", name: "Image Resizer", icon: "▣", cls: "icon-purple" },
  { slug: "loan-calculator", name: "Loan", icon: "▤", cls: "icon-orange" },
  { slug: "bmi-calculator", name: "BMI", icon: "♥", cls: "icon-pink" },
  { slug: "mathkit", name: "MathKit", icon: "Σ", cls: "icon-blue" },
  { slug: "negative-marks-calculator", name: "Negative Marks", icon: "✎", cls: "icon-pink" },
  { slug: "text-repeater", name: "Text Repeater", icon: "↻", cls: "icon-cyan" },
  { slug: "emi-calculator", name: "EMI Calculator", icon: "₨", cls: "icon-orange" },
  { slug: "age-calculator", name: "Age Calculator", icon: "◷", cls: "icon-cyan" },
  { slug: "percentage-calculator", name: "Percentage", icon: "%", cls: "icon-blue" },
];

const NAV_POPULAR = [
  { slug: "word-counter", name: "Word Counter" },
  { slug: "youtube-thumbnail-downloader", name: "YouTube Thumbnail Downloader" },
  { slug: "bmi-calculator", name: "BMI Calculator" },
  { slug: "loan-calculator", name: "Loan Calculator" },
  { slug: "image-resizer", name: "Image Resizer & Compressor" },
  { slug: "mathkit", name: "MathKit" },
  { slug: "emi-calculator", name: "EMI Calculator" },
  { slug: "area-calculator", name: "Area Calculator" },
  { slug: "discount-calculator", name: "Discount Calculator" },
  { slug: "json-formatter", name: "JSON Formatter" },
  { slug: "compound-interest-calculator", name: "Compound Interest Calculator" },
];

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/tools", label: "All Tools" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function SiteNav() {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState("light");
  const [dropOpen, setDropOpen] = useState(false);
  const dropRef = useRef(null);

  useEffect(() => {
    if (!dropOpen) return;
    function onDocClick(e) {
      if (dropRef.current && !dropRef.current.contains(e.target)) setDropOpen(false);
    }
    function onKey(e) {
      if (e.key === "Escape") setDropOpen(false);
    }
    document.addEventListener("click", onDocClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onDocClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [dropOpen]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("rft-theme");
      const t = saved || (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
      setTheme(t);
      document.documentElement.setAttribute("data-theme", t);
    } catch (e) { /* storage unavailable — stay light */ }
  }, []);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    try { localStorage.setItem("rft-theme", next); } catch (e) { /* ignore */ }
  };

  return (
    <>
      <div className="nav">
        <Link href="/" className="logo" onClick={() => setOpen(false)}>
          <Image src="/images/rana-logo-small.png" alt="RanaFreeTools logo" className="logo-img" width={40} height={40} />
          Rana<span className="blue-text">FreeTools</span>
        </Link>
        <nav aria-label="Main navigation">
          <Link href="/">Home</Link>
          <Link href="/tools">Tools</Link>
          <div className="nav-drop" ref={dropRef}>
            <button type="button" className="nav-drop-btn" aria-haspopup="true" aria-expanded={dropOpen} onClick={() => setDropOpen((v) => !v)}>
              Popular tools {dropOpen ? "▴" : "▾"}
            </button>
            {dropOpen && (
              <div className="nav-drop-panel" role="menu">
                {NAV_POPULAR.map((t) => (
                  <Link key={t.slug} href={`/tools/${t.slug}`} role="menuitem" onClick={() => setDropOpen(false)}>{t.name}</Link>
                ))}
                <Link href="/tools" className="nav-drop-all" onClick={() => setDropOpen(false)}>All tools →</Link>
              </div>
            )}
          </div>
          <Link href="/blog">Blog</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
        </nav>
        <Link href="/tools" className="btn nav-cta">Use Free Tools</Link>
        <button className="theme-toggle" aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"} onClick={toggleTheme}>
          {theme === "dark" ? "☀️" : "🌙"}
        </button>
        <button className="hamburger" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen((v) => !v)}>
          {open ? "✕" : "☰"}
        </button>
      </div>
      <div className={`mobile-menu${open ? " open" : ""}`} id="mobile-menu">
        <div className="menu-close">
          <button aria-label="Close menu" onClick={() => setOpen(false)}>✕</button>
        </div>
        <div className="menu-links">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</Link>
          ))}
        </div>
        <p className="menu-label">Popular Tools</p>
        <div className="mobile-popular">
          {POPULAR.map((t) => (
            <Link key={t.slug} href={`/tools/${t.slug}`} onClick={() => setOpen(false)}>
              <span className={`pop-icon ${t.cls}`}>{t.icon}</span>
              {t.name}
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
