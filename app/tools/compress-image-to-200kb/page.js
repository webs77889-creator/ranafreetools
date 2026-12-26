import LandingShell from "../../../components/LandingShell";
import { landingJsonLd } from "../../../lib/landing";
import ImageResizerTool from "../../../components/tools/ImageResizer";

const SLUG = "compress-image-to-200kb";
const NAME = "Compress Image to 200KB";
const DESCRIPTION =
  "Compress image to 200KB online free for email and uploads — shrink large photos under 200KB with full detail. No sign-up, files stay on your device.";

export const metadata = {
  title: { absolute: "Compress Image to 200KB Online Free — JPG, PNG & WebP" },
  description: DESCRIPTION,
  alternates: { canonical: `/tools/${SLUG}`, languages: { en: `https://www.ranafreetools.online/tools/${SLUG}` } },
  openGraph: { title: "Compress Image to 200KB Online Free — JPG, PNG & WebP", description: DESCRIPTION, type: "website", images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "RanaFreeTools — Best Free Online Tools for Everyday Tasks" }], url: `/tools/${SLUG}` },
  twitter: { card: "summary_large_image", images: ["/og-image.jpg"], title: "Compress Image to 200KB Online Free — JPG, PNG & WebP", description: DESCRIPTION },
};

const SECTIONS = [
  {
    h2: "How to compress an image to 200KB",
    steps: [
      "Upload the photo you want to email or share — JPG, PNG or WebP.",
      "The target is already set to 200 KB, the gentle end of compression for photos that must still look their best.",
      "Keep JPG or WebP as the output: PNG is lossless and cannot be squeezed to a target size, so it cannot reach 200 KB this way.",
      "Press “Compress to 200 KB”. The tool keeps the photo around 1600 pixels wide and tests quality levels from high to low, keeping the best-looking one under 200 KB.",
      "Check the size under the preview, then download — on screen it should look identical to the original.",
    ],
  },
  {
    h2: "How it works: the gentle end of compression",
    paragraphs: [
      "Two hundred kilobytes leaves room for a large, detailed photo at high quality. A JPG 1600 pixels wide at 85–90% quality typically lands between 150 and 200 KB, and at that level compression artefacts are invisible in normal viewing — even when you look for them. The tool finds that sweet spot for you, rendering the image at qualities from 92% downward and stopping at the first one that fits under 200 KB.",
      "Worked example: a 4.5 MB phone photo at 4032 × 3024 pixels, resized to 1600 × 1200 and saved at 88% quality, comes out near 190 KB — over twenty times smaller than the original, with no visible loss. Keeping the full 4032-pixel width instead would force quality down near 50% to reach the same size, and the result would look worse. Resizing first is what makes 200 KB look this good.",
    ],
  },
  {
    h2: "Email attachments and everyday uploads",
    paragraphs: [
      "Email is the classic reason to compress to 200 KB. Attach a few photos to a Gmail or Outlook message at 200 KB each and the email stays light, sends quickly even on mobile data, and opens instantly on the recipient's phone — no waiting for a 4 MB download, no bouncing off an attachment limit. WhatsApp documents, website uploads and online portfolios all benefit from the same size: professional-looking, fast-loading.",
      "It is also a sensible size for keeping lighter copies on your phone. A 200 KB version of every photo takes a fraction of the storage while still looking great in the gallery. And where a form or portal sets its cap at 200 KB for scanned documents — a CNIC, a degree, a certificate — this page meets it while keeping the scan's text crisp, which is exactly what those uploads need.",
    ],
  },
  {
    h2: "When 200KB is worth the extra size",
    paragraphs: [
      "Choose 200 KB when the image will actually be looked at, not merely checked off a form. At 1600 pixels wide and 85–90% quality the result is indistinguishable from the original on screen, so it suits portfolio pieces, product photos, family pictures sent to relatives — anything where detail is the point. A handful of them still keeps an email light, and the recipient sees the full picture.",
      "Scanned documents are the other case. A CNIC, degree or certificate at 1600 pixels or wider keeps its small print crisp within 200 KB, where a 50 KB version would blur the letters into guesswork. Just remember the division of labour: the 200 KB copy is for sharing, the original is for keeping.",
    ],
  },
  {
    h2: "200KB for document scans and resume attachments",
    paragraphs: [
      "A scan is not a photograph; it is mostly text, and text has to stay readable. At 200 KB a scanned page — degree, certificate, CNIC, transcript — holds its small print at 1600 pixels wide, while a 50 KB version smears it. That is why 200 KB is the document size: big enough for the lettering, small enough to attach to a form or an email without drama. Online forms that accept scanned documents commonly allow around 200 KB per file, but the cap belongs to the form, so check its stated limit before you compress.",
      "The same size flatters a resume attachment. A one-page CV saved as an image, or a resume carrying a profile photo, stays sharp at 200 KB and opens instantly on a recruiter's phone. Scan at 150 dpi for on-screen use — 300 dpi doubles the file for no visible gain on a screen — keep the width at 1600 pixels or more so small text survives, and choose JPG at 85–90%. Keep the original scan as well: the compressed copy is for sending, not for archiving.",
    ],
  },
  {
    h2: "Tips",
    paragraphs: [
      "At 200 KB you will rarely need to touch quality at all; resizing a phone photo to 1600 pixels wide is often enough on its own. If the result lands well under the limit — 120 KB, say — leave it there. A smaller file is not a worse photo; it simply means the image compresses easily. Do not inflate the dimensions again just to chase the number.",
      "For scans, hold the width at 1600 pixels or more and pick JPG at 85–90% so small text stays readable. For photos of people, 1600 pixels is plenty for any screen. And as with every size on this site, keep the original backed up somewhere — the 200 KB copy is a sharing copy, never the archive.",
    ],
  },
];

const FAQS = [
  { q: "Is 200KB enough for a good photo?", a: "Yes. At 200 KB a photo 1600 pixels wide at 85–90% JPG quality looks essentially identical to the original on any screen. It is the best balance of size and quality for sharing, email and uploads, and most people cannot tell it apart from the full-size file." },
  { q: "Why not just send the original 4MB photo?", a: "You can, but it is slow: on mobile data a 4 MB photo takes many seconds to upload and to open, and several of them can push an email past its attachment limit. A 200 KB version opens instantly and looks the same on a phone or laptop screen." },
  { q: "Is my photo uploaded to a server?", a: "No. Everything is processed in your browser on your device — the photo never leaves it, is never stored, and is never seen by anyone else." },
  { q: "What if my photo is already under 200KB?", a: "Then nothing needs to change. The tool keeps the highest quality and the output is simply a resized copy of your photo — or you can download and send the original as it is, since no compression is needed." },
  { q: "JPG or WebP for email attachments?", a: "JPG. Every email app and every phone opens JPG without thinking. WebP is slightly smaller, but a few older apps still treat it as an unknown file — and an attachment nobody can open is worse than a slightly larger one." },
  { q: "How many 200KB photos can I attach to one email?", a: "Plenty. At 200 KB each, even twenty photos add up to about 4 MB, well inside the attachment limits of Gmail and Outlook. The same twenty photos at their original 4 MB each would be 80 MB and would never send. Compressing to 200 KB first is what makes a whole album emailable." },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(landingJsonLd({ slug: SLUG, name: NAME, description: DESCRIPTION, hub: "Image", category: "MultimediaApplication", features: ["Compress JPG, PNG and WebP to a 200KB target", "Quality auto-tuned to fit under 200KB", "Resize by width and height", "Runs in your browser — nothing is uploaded"], faqs: FAQS, dateModified: "2026-12-20", steps: SECTIONS[0].steps })) }} />
      <LandingShell slug={SLUG}
        category="Image"
        title={NAME}
        lead="Shrink large photos to under 200KB — full detail for email, uploads and sharing, at a fraction of the original size. Free."
        mainTool={{ slug: "image-resizer", name: "Image Resizer & Compressor" }}
        sections={SECTIONS}
        faqs={FAQS}
        related={["image-resizer", "youtube-thumbnail-downloader", "word-counter"]}
        relatedPages={[
          { slug: "compress-image-to-20kb", name: "Compress Image to 20KB" },
          { slug: "compress-image-to-50kb", name: "Compress Image to 50KB" },
          { slug: "compress-image-to-100kb", name: "Compress Image to 100KB" },
          { slug: "passport-size-photo-maker", name: "Passport Size Photo Maker" },
        ]}
      >
        <ImageResizerTool defaultTargetKb={200} />
      </LandingShell>
    </>
  );
}
