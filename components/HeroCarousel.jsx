"use client";
import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { TOOLS } from "../lib/tools";

// Full-bleed hero background carousel: the image fills the whole hero
// section and the hero text sits on top of it. Slides are ONLY the 4 best
// images (chosen by the user) — other tools have page images in
// lib/tools.js for their own tool pages, but they are NOT carousel slides.
const HERO_SLUGS = ["youtube-thumbnail-downloader", "image-resizer", "compound-interest-calculator", "bmi-calculator"];
const SLIDES = TOOLS.filter((t) => HERO_SLUGS.includes(t.slug)).map((t) => ({
  slug: t.slug,
  name: t.name,
  image: t.image,
  alt: t.short,
  caption: t.short,
}));

export default function HeroCarousel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = SLIDES.length;

  const go = useCallback((i) => {
    if (count === 0) return;
    setIndex(((i % count) + count) % count);
  }, [count]);

  useEffect(() => {
    if (paused || count < 2) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % count), 4000);
    return () => clearInterval(id);
  }, [paused, count]);

  if (count === 0) return null;
  const slide = SLIDES[index];

  return (
    <div
      className="carousel carousel-bg"
      role="region"
      aria-label="Featured tools"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <Link href={`/tools/${slide.slug}`} aria-label={slide.name}>
        <Image src={slide.image} alt={slide.alt} fill priority={index === 0} quality={60} sizes="100vw" />
      </Link>
      <div className="carousel-chip">
        <Link href={`/tools/${slide.slug}`}>{slide.name}</Link>
        <small>{slide.caption}</small>
      </div>
      {count > 1 && (
        <>
          <button className="carousel-arrow prev" aria-label="Previous image" onClick={() => go(index - 1)}>‹</button>
          <button className="carousel-arrow next" aria-label="Next image" onClick={() => go(index + 1)}>›</button>
          <div className="carousel-dots">
            {SLIDES.map((s, i) => (
              <button key={s.slug} className={i === index ? "active" : ""} aria-label={`Show ${s.name}`} onClick={() => go(i)} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
