import LandingShell from "../../../components/LandingShell";
import { landingJsonLd } from "../../../lib/landing";
import ImageResizerTool from "../../../components/tools/ImageResizer";

const SLUG = "compress-image-to-50kb";
const NAME = "Compress Image to 50KB";
const DESCRIPTION =
  "Compress image to 50KB online free for job portals and application forms — shrink JPG, PNG or WebP under 50KB. No sign-up, files stay on your device.";

export const metadata = {
  title: { absolute: "Compress Image to 50KB Online Free — JPG, PNG & WebP" },
  description: DESCRIPTION,
  alternates: { canonical: `/tools/${SLUG}`, languages: { en: `https://www.ranafreetools.online/tools/${SLUG}` } },
  openGraph: { title: "Compress Image to 50KB Online Free — JPG, PNG & WebP", description: DESCRIPTION, type: "website", images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "RanaFreeTools — Best Free Online Tools for Everyday Tasks" }], url: `/tools/${SLUG}` },
  twitter: { card: "summary_large_image", images: ["/og-image.jpg"], title: "Compress Image to 50KB Online Free — JPG, PNG & WebP", description: DESCRIPTION },
};

const SECTIONS = [
  {
    h2: "How to compress an image to 50KB",
    steps: [
      "Upload the photo or scan your application needs — JPG, PNG or WebP.",
      "The target is already set to 50 KB, the cap job portals and online forms use most.",
      "Choose JPG (or WebP) as the output. PNG is lossless, so it cannot be squeezed down to a target size.",
      "Press “Compress to 50 KB”. The tool resizes the image to about 1000 pixels wide, then tests quality levels from high to low and keeps the best one under 50 KB.",
      "Confirm the size under the preview reads below 50 KB, download, and upload it to the portal.",
    ],
  },
  {
    h2: "How the 50KB target is reached",
    paragraphs: [
      "Fifty kilobytes is the workhorse limit of Pakistani online applications, so this page is tuned around it. The tool works in two passes. First it brings your image down to a sensible width — around 1000 pixels is plenty for an application photo — and then it walks the JPG or WebP quality down step by step, 92%, 85%, 75% and so on, stopping at the first level whose file fits under 50 KB. Because it stops at the first fit, the result is always the best-looking version that satisfies the limit.",
      "A concrete case: a 1.8 MB scanned photo at 2000 × 1500 pixels, resized to 1000 × 750 and saved at 75% quality, comes out near 47 KB — inside the limit with room to spare, and still sharp on screen. One shortcut worth knowing: if your image starts as a PNG, converting it to JPG before compressing does most of the work. The same picture can be 3–4 MB as a PNG and only a few hundred KB as a JPG, before any quality reduction begins.",
    ],
  },
  {
    h2: "Built for job portals and application forms",
    paragraphs: [
      "Job applications are where the 50 KB cap bites most often. Government job portals, testing-service registrations and company career pages routinely ask for a passport-size photo — and often a scanned CNIC — under 50 KB, while a phone photo is thirty times that size. The form simply refuses the upload until the file shrinks, usually at the worst possible moment, an hour before the deadline.",
      "University admissions, scholarship applications, school and college registration forms and NADRA-related online submissions lean on the same limit, which is why one page tuned to 50 KB covers so many errands. It is handy beyond forms, too: a 50 KB photo uploads instantly on a weak mobile signal, and several of them attach to a single email without tripping size limits. Only step up to 100 KB or 200 KB when the photo will be displayed large, like a public profile page.",
    ],
  },
  {
    h2: "Why 50KB became the standard form size",
    paragraphs: [
      "Portals settled on 50 KB because it sits in the middle of every trade-off. It holds a clear photo about 1000 pixels wide at roughly 75% quality, a scanned CNIC or passport photo at 150 dpi fits comfortably, and text on a scanned document stays readable. At the same time the file is cheap for the portal to store and quick for an applicant on a slow connection to upload.",
      "That balance is why the identical limit appears on admissions, job portals and scholarship forms across Pakistan: one size that serves both a photograph and a scan. If your form asks for less, the 20 KB page is the stricter sibling; if it allows more and people will actually look at the photo, 100 KB looks noticeably better.",
    ],
  },
  {
    h2: "50KB ID photos and signatures for online applications",
    paragraphs: [
      "Most online applications want two images: an ID photo and a signature. Fifty kilobytes accommodates both without strain. The ID photo at about 1000 pixels wide and 75% quality lands under the cap and still looks sharp, while a signature — a few pen strokes on white paper — fits easily with space left over. One target size for both uploads is exactly why portals standardised on it.",
      "Prepare each image before compressing. For the ID photo, crop to head and shoulders so the face fills most of the frame; at 1000 pixels wide it stays clear at the size the portal displays. For the signature, sign on plain white paper, crop tightly around the strokes, and save as JPG — and if the signature alone still exceeds the limit, reduce its width a little rather than crushing the quality. Upload the two files separately, checking each size under the preview first: a file even 1 KB over the cap gets rejected, so that printed number is the one that matters.",
    ],
  },
  {
    h2: "Tips before you submit",
    paragraphs: [
      "Scanning a document? Use 150 dpi instead of 300. The scan starts at half the size, and 150 dpi remains perfectly readable on screen. For photographs, crop away empty background first — sky and blank wall spend your 50 KB without adding anything. Then open the downloaded result once before submitting: an ordinary photo looks good at this size, but a detailed one — a group shot, a document dense with small text — can go soft, and a slightly smaller width usually fixes it.",
      "Finally, protect the original. Compression discards detail permanently, so if the portal later asks for a larger version you will want the untouched file. Save the compressed copy under its own name, something like photo-50kb.jpg, so the two never get confused in your downloads folder.",
    ],
  },
];

const FAQS = [
  { q: "Why is 50KB the most common limit?", a: "Many Pakistani job, university and government portals set their photo upload cap at 50 KB: small enough to store cheaply and upload on slow connections, large enough for a clear small photo or a readable scan. If your form specifies 20 KB or 100 KB instead, use the matching page on this site." },
  { q: "Will a 50KB photo look good?", a: "Yes, at the size it will be shown. A 50 KB JPG around 1000 pixels wide looks sharp on screen and in a printed application photo. It only turns soft if you zoom to full size or print it large — and application photos are never used that way." },
  { q: "Is my photo uploaded anywhere?", a: "No. The work happens on your device only — the photo is never sent anywhere, never stored, and nobody else can see it." },
  { q: "My image is a PNG and stays over 50KB. Why?", a: "PNG is lossless, so the quality setting has no effect on it. Change the format to JPG or WebP before compressing: a photograph saved as JPG is typically five to ten times smaller than the same photograph as PNG." },
  { q: "What if the result is 51 or 52 KB?", a: "Lower the width a little — from 1000 pixels to 900, say — and compress again. A small resize almost always brings the file under the limit with no visible change, because the quality steps the tool tries are quite fine." },
  { q: "Can I compress a scanned CNIC or document to 50KB?", a: "Yes, and 50 KB is usually enough for a scan to stay readable. Scan at 150 dpi, crop away the empty margins around the card or page, save as JPG, and compress here. If the small text still looks soft in the preview, the form may allow a larger file — the 100 KB or 200 KB page keeps document text crisper." },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(landingJsonLd({ slug: SLUG, name: NAME, description: DESCRIPTION, hub: "Image", category: "MultimediaApplication", features: ["Compress JPG, PNG and WebP to a 50KB target", "Quality auto-tuned to fit under 50KB", "Resize by width and height", "Runs in your browser — nothing is uploaded"], faqs: FAQS, dateModified: "2026-12-20", steps: SECTIONS[0].steps })) }} />
      <LandingShell slug={SLUG}
        category="Image"
        title={NAME}
        lead="Shrink a photo or scan to under 50KB — the size job portals and application forms ask for. Free, in your browser, no sign-up."
        mainTool={{ slug: "image-resizer", name: "Image Resizer & Compressor" }}
        sections={SECTIONS}
        faqs={FAQS}
        related={["image-resizer", "youtube-thumbnail-downloader", "word-counter"]}
        relatedPages={[
          { slug: "compress-image-to-20kb", name: "Compress Image to 20KB" },
          { slug: "compress-image-to-100kb", name: "Compress Image to 100KB" },
          { slug: "compress-image-to-200kb", name: "Compress Image to 200KB" },
          { slug: "passport-size-photo-maker", name: "Passport Size Photo Maker" },
        ]}
      >
        <ImageResizerTool defaultTargetKb={50} />
      </LandingShell>
    </>
  );
}
