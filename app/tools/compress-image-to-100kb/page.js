import LandingShell from "../../../components/LandingShell";
import { landingJsonLd } from "../../../lib/landing";
import ImageResizerTool from "../../../components/tools/ImageResizer";

const SLUG = "compress-image-to-100kb";
const NAME = "Compress Image to 100KB";
const DESCRIPTION =
  "Compress image to 100kb online free for admission forms, CVs and profile photos. Reduce JPG, PNG or WebP under 100KB, no sign-up, nothing uploaded.";

export const metadata = {
  title: { absolute: "Compress Image to 100KB Online Free — JPG, PNG & WebP" },
  description: DESCRIPTION,
  alternates: { canonical: `/tools/${SLUG}`, languages: { en: `https://www.ranafreetools.online/tools/${SLUG}` } },
  openGraph: { title: "Compress Image to 100KB Online Free — JPG, PNG & WebP", description: DESCRIPTION, type: "website", images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "RanaFreeTools — Best Free Online Tools for Everyday Tasks" }], url: `/tools/${SLUG}` },
  twitter: { card: "summary_large_image", images: ["/og-image.jpg"], title: "Compress Image to 100KB Online Free — JPG, PNG & WebP", description: DESCRIPTION },
};

const SECTIONS = [
  {
    "h2": "How to compress an image to 100KB",
    "steps": [
      "Upload the photo your admission form or profile needs, in JPG, PNG or WebP.",
      "The target is already 100 KB, the allowance most admission portals and profile uploads give.",
      "Pick JPG for the output. Every portal accepts it, and PNG is lossless so it cannot be squeezed to a target.",
      "Press “Compress to 100 KB”. The photo stays near 1200 pixels wide while quality levels are tested from high to low, keeping the best one under 100 KB.",
      "Check the size under the preview, download, and upload it to the portal."
    ]
  },
  {
    "h2": "How it works: room for real quality",
    "paragraphs": [
      "At this size you are no longer fighting the file. A photo 1200 pixels wide at 80% JPG quality usually lands between 80 and 100 KB and looks nearly the same as the original on screen. The tool tests qualities from 92% downward and stops at the first one under 100 KB, so the download is the best-looking version the limit allows.",
      "Example: a 3.1 MB phone photo at 4032 × 3024 pixels, resized to 1200 × 900 and compressed at 80% quality, comes out around 96 KB. Push that same photo to 20 KB and quality would sink near 40%, with visible marks around edges and faces. At 100 KB the squeeze is gentle enough that a side-by-side comparison struggles to show a difference."
    ]
  },
  {
    "h2": "Admissions, registrations and profile photos",
    "paragraphs": [
      "Admission season is when this page gets used most. University and college portals, scholarship applications and online exam registrations commonly accept a photo or scanned document up to 100 KB. That is generous next to the 20 KB and 50 KB caps, but still far below the 3 MB a phone produces. A photo at this size also prints cleanly on an admit card or enrolment form instead of looking washed out.",
      "The same size suits anywhere your photo speaks for you: a Rozee or LinkedIn profile picture, a freelance platform profile, a photo on a CV or portfolio page. Bloggers use 100 KB as a rule of thumb for article images, light enough to load on mobile data and detailed enough to look good. Attached to an email, it keeps the message lean without making the reader squint."
    ]
  },
  {
    "h2": "100KB: where a profile photo starts to look professional",
    "paragraphs": [
      "A profile photo gets judged before a single word is read, and 100 KB is where it starts to look the part. Around 1200 pixels wide at roughly 80% quality, eyes stay sharp and skin tones stay smooth, and the file still uploads in a second. On Rozee or LinkedIn, where a recruiter sees the photo before the CV, that quality is worth having.",
      "It works just as well as a CV photo, a portfolio image or a blog illustration: big enough for a laptop screen, small enough for a fast page load. If the picture will only ever be a tiny avatar, 50 KB is plenty. If it will be printed at any real size, skip compression and use the original."
    ]
  },
  {
    "h2": "100KB for passport and visa photo uploads",
    "paragraphs": [
      "Passport and visa photos get compared with the person standing at the counter, so face, eyes and edges must stay crisp. That makes 100 KB a sensible size for them. At about 1200 pixels wide and 80% quality, a head-and-shoulders photo keeps its detail and the file stays small enough for any upload form. The usual requirement is a recent, front-facing photo on a plain light background with the face clearly visible, but each authority sets its own rules for size, background and dimensions. Read your form's instructions first. This page only shrinks the file; the photograph itself still has to satisfy the form.",
      "Shoot against a plain white or light wall in even light, with no shadow across the face. Crop to head and shoulders, centre the face, then compress under 100 KB. Eyes stay sharp and skin tones stay smooth at this size, which is what these photos are judged on. If the form also names exact pixel dimensions, set those first with the [Passport Photo Maker](/tools/passport-size-photo-maker), then bring the result here for the file-size limit."
    ]
  },
  {
    "h2": "Tips for the sharpest 100KB",
    "paragraphs": [
      "Width matters more than quality here. A photo 1200 pixels wide at 80% quality looks better than the same photo kept at 3000 pixels and crushed to 40%, even though both files weigh about the same. Resize first and let the tool choose quality. For a profile picture, crop square or head-and-shoulders before compressing. A tight crop keeps the face large, and large is what reads as sharp.",
      "Text changes the sums. A scanned certificate or screenshot saved as JPG at 85–90% keeps its lettering readable within 100 KB. Keep PNG for cases where text must stay perfectly crisp, and accept the larger file. Open the download once before submitting. If the face or text looks soft, reduce the width slightly and try again rather than pushing quality lower."
    ]
  }
];

const FAQS = [
  {
    "q": "Is 100KB good quality for a profile photo?",
    "a": "Yes. A 100 KB JPG about 1200 pixels wide looks sharp on LinkedIn, Rozee and admission or job portals, and it matches the allowance most of them give. It is a better balance than 20 KB, which looks visibly softer, and it still uploads instantly."
  },
  {
    "q": "Why does my photo need compressing at all?",
    "a": "Phone cameras save photos at 2–5 MB, while portals cap uploads at 100 KB or less because large files cost storage and load slowly. Compression removes data your screen cannot show at that size, so the photo looks the same while the file becomes 20–30 times smaller."
  },
  {
    "q": "Is my photo uploaded to a server?",
    "a": "No. Compression happens in your browser, on your own device. The photo is not uploaded, not stored and not seen by anyone else."
  },
  {
    "q": "JPG or WebP — which should I choose?",
    "a": "For admission forms and portals, JPG, because every system accepts it. WebP gives a slightly smaller file at the same quality, but a few older portals and apps still refuse it. When in doubt, pick JPG."
  },
  {
    "q": "Can I compress several photos at once?",
    "a": "This tool handles one photo at a time so each gets the best quality for its own content. For a batch, compress them one by one. Each takes a few seconds, and keep the originals in a separate folder."
  },
  {
    "q": "The admission portal rejected my photo. Was it the size?",
    "a": "Often, yes. Portals reject uploads above their cap without always saying why, and a phone photo is many times larger than 100 KB. Compress it here, check the size under the preview is below the limit, and upload again. If it still fails, the portal may want JPG only, or exact pixel dimensions as well as a file-size limit."
  }
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(landingJsonLd({ slug: SLUG, name: NAME, description: DESCRIPTION, hub: "Image", category: "MultimediaApplication", features: [
  "Compress JPG, PNG and WebP to a 100KB target",
  "Quality picked automatically to fit under 100KB",
  "Resize by width and height",
  "Runs in your browser, nothing uploaded"
], faqs: FAQS, dateModified: "2027-01-02", steps: SECTIONS[0].steps })) }} />
      <LandingShell slug={SLUG}
        category="Image"
        title={NAME}
        lead="Shrink a photo to under 100KB for an admission form, CV or profile page, and keep it looking sharp."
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
