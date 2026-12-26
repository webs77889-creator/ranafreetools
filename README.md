# RanaFreeTools

**Sab Tools, Ek Jagah, Bilkul Free** — free online tools for math, finance, health,
education, images, text, YouTube and developer tasks. No signup, no backend,
no AdSense code. All tools run in the browser.

Rebuilt from the MasterKit audit (6 Nov 2026) with its faults fixed:
robots.txt exists, sitemap lists only pages that exist, Time Table Maker
works (it was 404 on MasterKit), and every page has a unique title + meta.

## Tools (16)

YouTube Thumbnail Downloader, Image Resizer, JSON Formatter, Area Calculator,
Percentage Calculator, Compound Interest Calculator, Loan Calculator,
BMI Calculator, Calorie Calculator, Discount Calculator, Word Counter,
Lorem Ipsum Generator, MathKit, Negative Marks Calculator, Text Repeater,
Time Table Maker.

## Run locally

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
npm start
```

## Deploy to Vercel (after the GitHub repo exists)

1. Set your real domain in `site.config.js` (`SITE_URL`) — it is used for
   canonical URLs. The sitemap/robots in `public/` use the same domain;
   update them to match if you change it.
2. Push this folder to GitHub repo `ranafreetools` (owner: pro951410-create).
3. In Vercel: Add New Project → Import the repo → Framework: Next.js →
   Deploy. No environment variables are needed.
4. Add your domain in Vercel and point its DNS at Vercel.
5. Submit the live sitemap to Google Search Console.

## Tech

Next.js 14 (App Router), React 18, plain CSS (emerald/teal + slate, light,
mobile-first, no heavy images). No database, no API routes, no tracking.
