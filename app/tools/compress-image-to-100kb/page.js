import LandingShell from "../../../components/LandingShell";
import { landingJsonLd } from "../../../lib/landing";
import ImageResizerTool from "../../../components/tools/ImageResizer";

const SLUG = "compress-image-to-100kb";
const NAME = "Compress Image to 100KB";
const DESCRIPTION =
  "Compress image to 100KB online free for admissions and profile photos — reduce JPG, PNG or WebP under 100KB. Fast, no sign-up, files stay on your device.";

export const metadata = {
  title: { absolute: "Compress Image to 100KB Online Free — JPG, PNG & WebP" },
  description: DESCRIPTION,
  alternates: { canonical: `/tools/${SLUG}`, languages: { en: `https://www.ranafreetools.online/tools/${SLUG}` } },
  openGraph: { title: "Compress Image to 100KB Online Free — JPG, PNG & WebP", description: DESCRIPTION, type: "website", images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "RanaFreeTools — Best Free Online Tools for Everyday Tasks" }], url: `/tools/${SLUG}` },
  twitter: { card: "summary_large_image", images: ["/og-image.jpg"], title: "Compress Image to 100KB Online Free — JPG, PNG & WebP", description: DESCRIPTION },
};

const SECTIONS = [
  {
    h2: "How to compress an image to 100KB",
    steps: [
      "Upload the photo your admission form or profile needs — JPG, PNG or WebP.",
      "The target is already set to 100 KB, the allowance most admission portals and profile uploads give.",
      "Pick JPG as the output: every portal accepts it, whereas PNG is lossless and cannot be squeezed to a target size.",
      "Press “Compress to 100 KB”. The tool keeps the photo near 1200 pixels wide and tests quality levels from high to low, stopping at the best one under 100 KB.",
      "Check the size under the preview, download, and upload the photo to the portal.",
    ],
  },
  {
    h2: "How it works: room for real quality",
    paragraphs: [
      "At 100 KB there is finally breathing room. A photo 1200 pixels wide saved at 80% JPG quality usually lands between 80 and 100 KB and is nearly indistinguishable from the original on screen. The tool gets there by testing qualities from 92% downward and stopping at the first one whose file fits under 100 KB, so what you download is always the best-looking version the limit allows.",
      "Worked example: a 3.1 MB phone photo at 4032 × 3024 pixels, resized to 1200 × 900 and compressed at 80% quality, comes out around 96 KB. Force that same photo down to 20 KB and quality would sink near 40%, with visible artefacts around edges and faces. At 100 KB the squeeze is gentle enough that even a side-by-side comparison struggles to find the difference.",
    ],
  },
  {
    h2: "Admissions, registrations and profile photos",
    paragraphs: [
      "Admission season is this page's busiest time. University and college admission portals, scholarship applications and online exam registrations commonly accept a photo or scanned document up to 100 KB — generous compared with the 20 KB and 50 KB caps, but still far below the 3 MB a phone produces. A sharp photo at this size also survives being printed on an admit card or enrolment form without looking washed out.",
      "The same size suits anywhere your photo represents you: Rozee and LinkedIn profile pictures, freelance platform profiles, a photo on your CV or portfolio page. Bloggers treat 100 KB as a rule of thumb for article images, too — light enough to load quickly on mobile data, detailed enough to look good. And attached to an email, a 100 KB photo keeps the message lean without making the recipient squint.",
    ],
  },
  {
    h2: "100KB: where a profile photo starts to look professional",
    paragraphs: [
      "A profile photo is the one image people judge before reading a word, and 100 KB is where it begins to look the part. Around 1200 pixels wide at roughly 80% quality, eyes stay sharp, skin tones stay smooth, and the file still uploads in a second. On Rozee or LinkedIn, where a recruiter sees the photo before the CV, that quality is worth having.",
      "It is equally at home as a CV photo, a portfolio image or a blog illustration — big enough for a laptop screen, small enough for a fast page load. If the picture will only ever appear as a tiny avatar, 50 KB is plenty; if it will be printed at any real size, skip compression entirely and use the original.",
    ],
  },
  {
    h2: "100KB for passport and visa photo uploads",
    paragraphs: [
      "Passport and visa photos are checked against the person standing at the counter, so the face, eyes and edges must stay crisp. That makes 100 KB a sensible size for them: at about 1200 pixels wide and 80% quality a head-and-shoulders photo keeps its detail, while the file remains small enough for any online upload form. The typical requirement is a recent, front-facing photo on a plain light background with the face clearly visible — but each authority sets its own rules for size, background and dimensions, so read your form's instructions before uploading. This page only shrinks the file; the photograph itself still has to satisfy the form.",
      "Shoot against a plain white or light wall in even light, with no shadow falling across the face. Crop to head and shoulders, centre the face, then compress to under 100 KB — at this size the eyes stay sharp and skin tones stay smooth, which is what these photos are judged on. If the form also specifies exact pixel dimensions, set those first with the [Passport Photo Maker](/tools/passport-size-photo-maker), then bring the result here to meet the file-size limit.",
    ],
  },
  {
    h2: "Tips for the sharpest 100KB",
    paragraphs: [
      "Width matters more than quality at this size. A photo at 1200 pixels wide and 80% quality looks better than the same photo kept at 3000 pixels wide and crushed to 40%, even though both files weigh about the same. So resize first and let the tool choose the quality. For a profile picture, crop square or head-and-shoulders before compressing — a tight crop keeps the face large, and large is what reads as sharp.",
      "Text changes the calculation. A scanned certificate or screenshot saved as JPG at 85–90% keeps its lettering readable within 100 KB; reserve PNG for cases where text must stay perfectly crisp, and accept the larger file that comes with it. Whatever you compress, open the download once before submitting. If the face or text looks soft, reduce the width slightly and try again rather than pushing quality lower.",
    ],
  },
];

const FAQS = [
  { q: "Is 100KB good quality for a profile photo?", a: "Yes. A 100 KB JPG around 1200 pixels wide looks sharp on LinkedIn, Rozee and every admission or job portal, and it matches the allowance most of them give. It is a far better balance than 20 KB, which looks visibly softer, and it still uploads instantly." },
  { q: "Why does my photo need compressing at all?", a: "Phone cameras save photos at 2–5 MB, while portals cap uploads at 100 KB or less because large files cost storage and load slowly. Compression removes data your screen cannot display at that size, so the photo looks the same while the file becomes 20–30 times smaller." },
  { q: "Is my photo uploaded to a server?", a: "No. The compression happens in your browser, on your own device — the photo is never uploaded, never stored, and never seen by anyone else." },
  { q: "JPG or WebP — which should I choose?", a: "For admission forms and portals, JPG: every system accepts it. WebP produces a slightly smaller file at the same quality, but a few older portals and apps still refuse it. When in doubt, pick JPG." },
  { q: "Can I compress several photos at once?", a: "This tool handles one photo at a time so each gets the best quality for its own content. For a batch, compress them one by one — each takes only a few seconds — and keep the originals in a separate folder." },
  { q: "The admission portal rejected my photo. Was it the size?", a: "Often, yes: portals reject uploads above their stated cap without always saying why, and a phone photo is many times larger than 100 KB. Compress the photo here, confirm the size under the preview is below the limit, and upload again. If it still fails, check the other usual suspects — the portal may want JPG only, or exact pixel dimensions as well as a file-size limit." },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(landingJsonLd({ slug: SLUG, name: NAME, description: DESCRIPTION, hub: "Image", category: "MultimediaApplication", features: ["Compress JPG, PNG and WebP to a 100KB target", "Quality auto-tuned to fit under 100KB", "Resize by width and height", "Runs in your browser — nothing is uploaded"], faqs: FAQS, dateModified: "2026-12-20", steps: SECTIONS[0].steps })) }} />
      <LandingShell slug={SLUG}
        category="Image"
        title={NAME}
        lead="Shrink a photo to under 100KB — sharp enough for admissions and profile pages, small enough for any portal. Free, in your browser."
        mainTool={{ slug: "image-resizer", name: "Image Resizer & Compressor" }}
        sections={SECTIONS}
        faqs={FAQS}
        related={["image-resizer", "youtube-thumbnail-downloader", "word-counter"]}
        relatedPages={[
          { slug: "compress-image-to-20kb", name: "Compress Image to 20KB" },
          { slug: "compress-image-to-50kb", name: "Compress Image to 50KB" },
          { slug: "compress-image-to-200kb", name: "Compress Image to 200KB" },
          { slug: "passport-size-photo-maker", name: "Passport Size Photo Maker" },
        ]}
      >
        <ImageResizerTool defaultTargetKb={100} />
      </LandingShell>
    </>
  );
}
