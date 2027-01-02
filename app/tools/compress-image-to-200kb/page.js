import LandingShell from "../../../components/LandingShell";
import { landingJsonLd } from "../../../lib/landing";
import ImageResizerTool from "../../../components/tools/ImageResizer";

const SLUG = "compress-image-to-200kb";
const NAME = "Compress Image to 200KB";
const DESCRIPTION =
  "Compress image to 200kb online free for email attachments, document scans and sharing photos. Shrink JPG, PNG or WebP under 200KB, nothing uploaded.";

export const metadata = {
  title: { absolute: "Compress Image to 200KB Online Free — JPG, PNG & WebP" },
  description: DESCRIPTION,
  alternates: { canonical: `/tools/${SLUG}`, languages: { en: `https://www.ranafreetools.online/tools/${SLUG}` } },
  openGraph: { title: "Compress Image to 200KB Online Free — JPG, PNG & WebP", description: DESCRIPTION, type: "website", images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "RanaFreeTools — Best Free Online Tools for Everyday Tasks" }], url: `/tools/${SLUG}` },
  twitter: { card: "summary_large_image", images: ["/og-image.jpg"], title: "Compress Image to 200KB Online Free — JPG, PNG & WebP", description: DESCRIPTION },
};

const SECTIONS = [
  {
    "h2": "How to compress an image to 200KB",
    "steps": [
      "Upload the photo you want to email or share, in JPG, PNG or WebP.",
      "The target is already 200 KB, the gentle end of compression for photos that must still look their best.",
      "Keep JPG or WebP as the output. PNG is lossless and cannot be squeezed to a target size, so it cannot reach 200 KB this way.",
      "Press “Compress to 200 KB”. The photo stays around 1600 pixels wide while quality levels are tested from high to low, keeping the best-looking one under 200 KB.",
      "Check the size under the preview, then download. On screen it should look the same as the original."
    ]
  },
  {
    "h2": "How it works: the gentle end of compression",
    "paragraphs": [
      "Two hundred kilobytes is enough room for a large, detailed photo at high quality. A JPG 1600 pixels wide at 85–90% quality typically lands between 150 and 200 KB, and at that level compression marks are invisible in normal viewing, even if you look for them. The tool finds that point for you, rendering at qualities from 92% downward and stopping at the first one under 200 KB.",
      "Example: a 4.5 MB phone photo at 4032 × 3024 pixels, resized to 1600 × 1200 and saved at 88% quality, comes out near 190 KB. That is over twenty times smaller with no visible loss. Keeping the full 4032-pixel width would force quality down near 50% for the same size, and the result would look worse. Resizing first is what makes 200 KB look this good."
    ]
  },
  {
    "h2": "Email attachments and everyday uploads",
    "paragraphs": [
      "Email is the classic reason for this size. Attach a few photos to a Gmail or Outlook message at 200 KB each and the email stays light, sends quickly on mobile data, and opens at once on the other person's phone. No waiting on a 4 MB download, no bouncing off an attachment limit. WhatsApp documents, website uploads and online portfolios benefit the same way: good-looking and fast to load.",
      "It is also a sensible size for lighter copies on your phone. A 200 KB version of every photo takes a fraction of the storage and still looks great in the gallery. Where a form sets its cap at 200 KB for scanned documents, a CNIC, degree or certificate, this page meets it while keeping the scan's text crisp."
    ]
  },
  {
    "h2": "When 200KB is worth the extra size",
    "paragraphs": [
      "Choose this size when the image will actually be looked at, not just checked off a form. At 1600 pixels wide and 85–90% quality the result looks the same as the original on screen, so it suits portfolio pieces, product photos and family pictures sent to relatives. A handful of them still keeps an email light, and the person receiving them sees the full picture.",
      "Scanned documents are the other case. A CNIC, degree or certificate at 1600 pixels or wider keeps its small print crisp within 200 KB, where a 50 KB version blurs the letters into guesswork. Keep the division in mind: the 200 KB copy is for sharing, the original is for keeping."
    ]
  },
  {
    "h2": "200KB for document scans and resume attachments",
    "paragraphs": [
      "A scan is not a photograph. It is mostly text, and text has to stay readable. At 200 KB a scanned degree, certificate, CNIC or transcript holds its small print at 1600 pixels wide, while a 50 KB version smears it. That is why 200 KB is the document size: big enough for the lettering, small enough to attach without drama. Forms that accept scanned documents commonly allow around 200 KB per file, but the cap belongs to the form, so check its stated limit before you compress.",
      "The same size suits a resume attachment. A one-page CV saved as an image, or a resume carrying a profile photo, stays sharp at 200 KB and opens instantly on a recruiter's phone. Scan at 150 dpi for screen use, since 300 dpi doubles the file for no visible gain on a screen. Keep the width at 1600 pixels or more so small text survives, and choose JPG at 85–90%. Keep the original scan too. The compressed copy is for sending, not archiving."
    ]
  },
  {
    "h2": "Tips",
    "paragraphs": [
      "At 200 KB you will rarely need to touch quality at all. Resizing a phone photo to 1600 pixels wide is often enough on its own. If the result lands well under the limit, 120 KB say, leave it there. A smaller file is not a worse photo; it just means the image compresses easily. Do not stretch the dimensions again to chase the number.",
      "For scans, hold the width at 1600 pixels or more and pick JPG at 85–90% so small text stays readable. For photos of people, 1600 pixels is plenty for any screen. As with every size here, keep the original backed up. The 200 KB copy is a sharing copy, never the archive."
    ]
  }
];

const FAQS = [
  {
    "q": "Is 200KB enough for a good photo?",
    "a": "Yes. At 200 KB a photo 1600 pixels wide at 85–90% JPG quality looks essentially the same as the original on any screen. It is a good balance of size and quality for sharing, email and uploads."
  },
  {
    "q": "Why not just send the original 4MB photo?",
    "a": "You can, but it is slow. On mobile data a 4 MB photo takes many seconds to upload and open, and several of them can push an email past its attachment limit. A 200 KB version opens instantly and looks the same on a phone or laptop."
  },
  {
    "q": "Is my photo uploaded to a server?",
    "a": "No. Everything is processed in your browser on your device. The photo does not leave it, is not stored, and is not seen by anyone else."
  },
  {
    "q": "What if my photo is already under 200KB?",
    "a": "Then nothing needs to change. The tool keeps the highest quality and the output is a resized copy, or you can send the original as it is, since no compression is needed."
  },
  {
    "q": "JPG or WebP for email attachments?",
    "a": "JPG. Every email app and phone opens it without thinking. WebP is slightly smaller, but a few older apps still treat it as an unknown file, and an attachment nobody can open is worse than a slightly larger one."
  },
  {
    "q": "How many 200KB photos can I attach to one email?",
    "a": "Plenty. Twenty photos at 200 KB each add up to about 4 MB, well inside Gmail and Outlook attachment limits. The same twenty at 4 MB each would be 80 MB and would never send. Compressing first is what makes a whole album emailable."
  }
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(landingJsonLd({ slug: SLUG, name: NAME, description: DESCRIPTION, hub: "Image", category: "MultimediaApplication", features: [
  "Compress JPG, PNG and WebP to a 200KB target",
  "Quality picked automatically to fit under 200KB",
  "Resize by width and height",
  "Runs in your browser, nothing uploaded"
], faqs: FAQS, dateModified: "2027-01-02", steps: SECTIONS[0].steps })) }} />
      <LandingShell slug={SLUG}
        category="Image"
        title={NAME}
        lead="Shrink a large photo or scan to under 200KB for email and sharing, with the detail still intact."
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
