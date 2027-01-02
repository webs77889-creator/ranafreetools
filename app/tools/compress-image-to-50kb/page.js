import LandingShell from "../../../components/LandingShell";
import { landingJsonLd } from "../../../lib/landing";
import ImageResizerTool from "../../../components/tools/ImageResizer";

const SLUG = "compress-image-to-50kb";
const NAME = "Compress Image to 50KB";
const DESCRIPTION =
  "Compress image to 50kb online free for job portals, testing services and admission forms. Shrink JPG, PNG or WebP under 50KB, files stay on your device.";

export const metadata = {
  title: { absolute: "Compress Image to 50KB Online Free — JPG, PNG & WebP" },
  description: DESCRIPTION,
  alternates: { canonical: `/tools/${SLUG}`, languages: { en: `https://www.ranafreetools.online/tools/${SLUG}` } },
  openGraph: { title: "Compress Image to 50KB Online Free — JPG, PNG & WebP", description: DESCRIPTION, type: "website", images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "RanaFreeTools — Best Free Online Tools for Everyday Tasks" }], url: `/tools/${SLUG}` },
  twitter: { card: "summary_large_image", images: ["/og-image.jpg"], title: "Compress Image to 50KB Online Free — JPG, PNG & WebP", description: DESCRIPTION },
};

const SECTIONS = [
  {
    "h2": "How to compress an image to 50KB",
    "steps": [
      "Upload the photo or scan the application needs, in JPG, PNG or WebP.",
      "The target is already 50 KB, the cap job portals and online forms use most often.",
      "Choose JPG or WebP for the output. PNG is lossless, so it cannot be squeezed to a target size.",
      "Press “Compress to 50 KB”. The image is resized to about 1000 pixels wide, then quality levels are tested from high to low and the best one under 50 KB is kept.",
      "Check the size under the preview is below 50 KB, download, and upload it to the portal."
    ]
  },
  {
    "h2": "How the 50KB target is reached",
    "paragraphs": [
      "Fifty kilobytes is the limit Pakistani online applications reach for most, so this page is tuned around a job application rather than a tiny form thumbnail. Two passes do the work. First the image comes down to a sensible width, around 1000 pixels, which is plenty for an application photo. Then JPG or WebP quality steps down, 92%, 85%, 75% and so on, stopping at the first level that fits under 50 KB. Stopping at the first fit means you get the best-looking version the limit allows.",
      "A typical case: a 1.8 MB scanned photo at 2000 × 1500 pixels, resized to 1000 × 750 and saved at 75% quality, comes out near 47 KB. Inside the limit, and still sharp on screen. One shortcut matters if you start with PNG. Converting to JPG does most of the work before compression even begins. The same picture can be 3–4 MB as PNG and a few hundred KB as JPG."
    ]
  },
  {
    "h2": "Built for job portals and application forms",
    "paragraphs": [
      "Picture the usual deadline scene. A government job portal or testing-service registration wants a passport-size photo, often a scanned CNIC too, each under 50 KB. Your phone photo is thirty times that. The form refuses the upload, usually an hour before applications close. That rejection is what this page is for.",
      "University admissions, scholarship forms, school and college registration and NADRA-related submissions lean on the same limit, so one page tuned to 50 KB covers a lot of errands. Away from forms it still helps: a 50 KB photo uploads quickly on a weak signal, and several attach to one email without hitting size limits. Step up to 100 KB or 200 KB only when the photo will be shown large, such as a public profile page."
    ]
  },
  {
    "h2": "Why 50KB became the standard form size",
    "paragraphs": [
      "Portals settled here because it balances everything. A clear photo about 1000 pixels wide at roughly 75% quality fits. A scanned CNIC or passport photo at 150 dpi fits. Text on a scanned document stays readable. At the same time the file is cheap for the portal to store and quick for an applicant on a slow connection to send.",
      "That balance is why the same limit turns up on admissions, job portals and scholarship forms across Pakistan. One size serves both a photograph and a scan. If your form asks for less, the 20 KB page is the stricter option. If it allows more and people will actually look at the photo, 100 KB looks noticeably better."
    ]
  },
  {
    "h2": "50KB ID photos and signatures for online applications",
    "paragraphs": [
      "Most applications want two images, an ID photo and a signature, and 50 KB handles both without strain. The ID photo at about 1000 pixels wide and 75% quality lands under the cap and looks sharp. A signature, just pen strokes on white paper, fits with room to spare. One target for both uploads is a big reason portals standardised on this size.",
      "Prepare each image before you compress. Crop the ID photo to head and shoulders so the face fills most of the frame. For the signature, sign on plain white paper, crop tightly around the strokes and save as JPG. If the signature still goes over, reduce its width a little instead of crushing quality. Upload the two files separately and check each size under the preview first. Even 1 KB over the cap gets rejected, so that printed number is the one that counts."
    ]
  },
  {
    "h2": "Tips before you submit",
    "paragraphs": [
      "Scanning a document? Use 150 dpi rather than 300. The scan starts at half the size and stays readable on screen. For photos, crop away empty background first. Sky and blank wall spend your 50 KB and add nothing. Then open the downloaded file once before submitting. An ordinary photo looks fine at this size, but a group shot or a page of small text can go soft, and a slightly smaller width usually fixes it.",
      "Keep the original safe. Compression discards detail permanently, and if the portal later asks for a larger version you will want the untouched file. Save the compressed copy under its own name, something like photo-50kb.jpg, so the two do not get mixed up in your downloads."
    ]
  }
];

const FAQS = [
  {
    "q": "Why is 50KB the most common limit?",
    "a": "Many Pakistani job, university and government portals cap photo uploads at 50 KB. It is small enough to store cheaply and upload on a slow connection, and large enough for a clear small photo or a readable scan. If your form says 20 KB or 100 KB, use the matching page."
  },
  {
    "q": "Will a 50KB photo look good?",
    "a": "Yes, at the size it will be shown. A 50 KB JPG about 1000 pixels wide looks sharp on screen and in a printed application photo. It only goes soft if you zoom right in or print it large, and application photos are not used that way."
  },
  {
    "q": "Is my photo uploaded anywhere?",
    "a": "No. The work happens on your device. The photo is not sent anywhere, not stored, and nobody else can see it."
  },
  {
    "q": "My image is a PNG and stays over 50KB. Why?",
    "a": "PNG is lossless, so the quality setting has no effect on it. Change the format to JPG or WebP before compressing. A photograph as JPG is typically five to ten times smaller than the same photograph as PNG."
  },
  {
    "q": "What if the result is 51 or 52 KB?",
    "a": "Lower the width a little, from 1000 pixels to 900 for example, and compress again. A small resize usually brings the file under the limit with no visible change."
  },
  {
    "q": "Can I compress a scanned CNIC or document to 50KB?",
    "a": "Yes, and 50 KB is usually enough for a scan to stay readable. Scan at 150 dpi, crop the empty margins, save as JPG and compress here. If small text still looks soft, your form may allow a larger file. The 100 KB or 200 KB page keeps document text crisper."
  }
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(landingJsonLd({ slug: SLUG, name: NAME, description: DESCRIPTION, hub: "Image", category: "MultimediaApplication", features: [
  "Compress JPG, PNG and WebP to a 50KB target",
  "Quality picked automatically to fit under 50KB",
  "Resize by width and height",
  "Runs in your browser, nothing uploaded"
], faqs: FAQS, dateModified: "2027-01-02", steps: SECTIONS[0].steps })) }} />
      <LandingShell slug={SLUG}
        category="Image"
        title={NAME}
        lead="Job portal asking for a photo under 50KB? Shrink your photo or scan here, free, without uploading it anywhere."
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
