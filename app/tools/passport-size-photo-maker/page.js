import LandingShell from "../../../components/LandingShell";
import { landingJsonLd } from "../../../lib/landing";
import ImageResizerTool from "../../../components/tools/ImageResizer";

const SLUG = "passport-size-photo-maker";
const NAME = "Passport Size Photo Maker";
const DESCRIPTION =
  "Passport size photo maker — make a 35x45mm passport photo online with 30+ country sizes and background colours. Free, no sign-up, print-ready download.";

export const metadata = {
  title: { absolute: "Passport Size Photo Maker Online Free — 35×45mm & More" },
  description: DESCRIPTION,
  alternates: { canonical: `/tools/${SLUG}`, languages: { en: `https://www.ranafreetools.online/tools/${SLUG}` } },
  openGraph: { title: "Passport Size Photo Maker Online Free — 35×45mm & More", description: DESCRIPTION, type: "website", images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "RanaFreeTools — Best Free Online Tools for Everyday Tasks" }], url: `/tools/${SLUG}` },
  twitter: { card: "summary_large_image", images: ["/og-image.jpg"], title: "Passport Size Photo Maker Online Free — 35×45mm & More", description: DESCRIPTION },
};

const SECTIONS = [
  {
    h2: "How to make a passport size photo",
    steps: [
      "Upload a front-facing photo of yourself: good light, a plain background, eyes looking straight at the camera.",
      "The Passport Photo Maker opens by default on this page. Pakistan Passport (35 × 45 mm) is pre-selected, or search the list for your country — US Visa 2 × 2 inch, UK, India, Canada and 30+ more sizes are included.",
      "Drag the photo until your face sits centred in the frame, then use the zoom slider so your head fills it the way a passport photo should.",
      "Choose a background colour — white, red, blue or any custom colour. Picking one removes your old background automatically.",
      "Press “Download Passport Photo” and save the exact-size PNG or JPG.",
    ],
  },
  {
    h2: "How it works: exact pixels, clean background",
    paragraphs: [
      "Passport photos are specified as exact pixel sizes at 300 dpi. A Pakistan passport photo measures 35 × 45 mm, which works out to 413 × 531 pixels. This tool draws your photo onto a canvas of precisely those dimensions, so the file you download is the right size to the pixel — no guessing, and no second round of cropping in another app. The background comes off by flood fill from the edges: only background connected to the border is removed, which means the new colour never spills onto your face or clothes.",
      "Worked example: take a phone selfie at 3000 × 4000 pixels, set the size to Pakistan Passport 35 × 45 mm, zoom to 1.4× so the face fills the frame, choose a white background, and the download is a 413 × 531 pixel JPG — ready to attach to the passport form or hand to a photo studio for printing. Need a US visa photo instead? The same selfie at 2 × 2 inch (600 × 600 pixels) on white is the standard size for that application.",
    ],
  },
  {
    h2: "Common uses",
    paragraphs: [
      "Passports and visas are the main job, and every country asks for something slightly different: Pakistan passport 35 × 45 mm, US visa 2 × 2 inch, UK passport 35 × 45 mm, Indian passport 2 × 2 inch, Schengen visas their own size again. This tool lists them all, so you pick the country rather than memorising dimensions. ID cards, driving licences, university admission forms, job applications and exam registrations such as MDCAT, ECAT and CSS usually want a 35 × 45 mm or 2 × 2 inch photo as well.",
      "Background colour is the other recurring demand. Many Pakistani government forms insist on a white or blue background, and embassies are particular about white. Rather than a trip to a studio — and a second trip when the size turns out wrong — you can produce the photo at home and upload it within minutes.",
    ],
  },
  {
    h2: "Tips for a photo that gets accepted",
    paragraphs: [
      "Start with the photograph itself, because that is what passport offices examine first: stand against a plain wall in daylight, face the camera squarely, keep a neutral expression and both eyes open. Watch for shadows on the wall behind you, and remove sunglasses and hats; most rules also bar tinted glasses. If the background removal looks ragged around your hair, the backdrop was probably too busy — retake the shot against a plain, light wall and it will come out clean.",
      "Before downloading, double-check the exact size your form names. A US visa photo (600 × 600 pixels) and a Pakistan passport photo (413 × 531 pixels) are different shapes, and submitting the wrong one is the most common reason a photo is rejected. When in doubt, download the size the form specifies, not the size you assume it wants.",
    ],
  },
];

const FAQS = [
  { q: "What size is a Pakistan passport photo?", a: "35 × 45 mm, which is 413 × 531 pixels at 300 dpi — that size is pre-selected on this page. A US visa photo is 2 × 2 inch (600 × 600 pixels), and an ID card photo is usually 30 × 40 mm (354 × 472 pixels). All three are one click away in the size list." },
  { q: "What are the passport size photo dimensions?", a: "The most common passport size photo dimensions are Pakistan passport 35 × 45 mm (413 × 531 px), US visa 2 × 2 inch (600 × 600 px) and ID card 30 × 40 mm (354 × 472 px), all at 300 dpi. To make your passport photo online here, pick your size, upload a front-facing photo, choose a background colour, and download the exact-size file." },
  { q: "What are the US passport photo requirements?", a: "A US passport photo must be 2 × 2 inch (600 × 600 px), in colour, taken within the last 6 months, against a plain white or off-white background, with a neutral expression, both eyes open, and no glasses or hats. This page produces exactly 2 × 2 inch on a white background — but check the full US State Department rules before submitting, because the photograph itself must meet them too." },
  { q: "What are the passport photo requirements?", a: "A passport photo must be the exact size your form asks for, in colour, taken recently, on a plain white or light background, with your face centred and looking straight at the camera, a neutral expression, both eyes open, and no glasses, hats or shadows. This page makes the photo at the exact size with the background colour your form wants — check your country's full photo rules before submitting, since the photo itself must also comply." },
  { q: "Can I change the background colour?", a: "Yes. Choose white, red, blue, navy or light blue from the Classical set, one of the 18 Stylish colours, or any custom colour you like. Selecting a colour removes your old background automatically, so the new colour fills the whole backdrop." },
  { q: "Is the photo accepted by passport offices?", a: "The file is the exact size and format passport forms ask for, and the tool follows the standard rules: plain background, face centred, no shadows. Acceptance also depends on your photograph — good light, neutral expression, no glasses or hats — so check your country's photo rules before you submit." },
  { q: "Do you upload or store my photo?", a: "No. Your photo stays on your device the whole time — it is never uploaded, never stored, and nobody else can see it." },
  { q: "Can I print the photo after downloading?", a: "Yes. The downloaded file is 300 dpi, which is print quality. Take it to any photo studio and ask for a print at the same size, for example 35 × 45 mm, or print it yourself on photo paper." },
  { q: "Can I resize a photo to passport size?", a: "Yes — that is exactly what this page does. Upload any front-facing photo, pick your size (Pakistan 35 × 45 mm or US visa 2 × 2 inch, for instance), drag and zoom to position your face, choose a background colour, and download the resized photo at the exact size." },
  { q: "Can I crop my photo to passport size?", a: "Yes. After uploading, drag the photo to centre your face and zoom in or out until it fills the frame, then download. The result is cut to the exact passport size you selected, with nothing extra left around the edges." },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(landingJsonLd({ slug: SLUG, name: NAME, description: DESCRIPTION, hub: "Image", category: "MultimediaApplication", features: ["30+ country sizes: Pakistan 35x45mm, US Visa 2x2 inch, ID card and more", "Change background colour: white, red, blue and custom", "Drag to position, zoom to fit", "Exact-size PNG or JPG download", "Runs in your browser — nothing is uploaded"], faqs: FAQS, dateModified: "2026-12-20", steps: SECTIONS[0].steps })) }} />
      <LandingShell slug={SLUG}
        category="Image"
        title={NAME}
        lead="Make a passport-size photo at home — exact sizes for Pakistan, US, UK, India and 30+ countries, with any background colour. Free."
        mainTool={{ slug: "image-resizer", name: "Image Resizer & Compressor" }}
        sections={SECTIONS}
        faqs={FAQS}
        related={["image-resizer", "youtube-thumbnail-downloader", "word-counter"]}
        relatedPages={[
          { slug: "compress-image-to-100kb", name: "Compress Image to 100KB" },
          { slug: "compress-image-to-20kb", name: "Compress Image to 20KB" },
          { slug: "compress-image-to-50kb", name: "Compress Image to 50KB" },
        ]}
      >
        <ImageResizerTool defaultMode="passport" />
      </LandingShell>
    </>
  );
}
