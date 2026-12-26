import LandingShell from "../../../components/LandingShell";
import { landingJsonLd } from "../../../lib/landing";
import ImageResizerTool from "../../../components/tools/ImageResizer";

const SLUG = "compress-image-to-20kb";
const NAME = "Compress Image to 20KB";
const DESCRIPTION =
  "Compress image to 20KB online free for strict form uploads — shrink JPG, PNG or WebP under 20KB in your browser. No sign-up, nothing is uploaded.";

export const metadata = {
  title: { absolute: "Compress Image to 20KB Online Free — JPG, PNG & WebP" },
  description: DESCRIPTION,
  alternates: { canonical: `/tools/${SLUG}`, languages: { en: `https://www.ranafreetools.online/tools/${SLUG}` } },
  openGraph: { title: "Compress Image to 20KB Online Free — JPG, PNG & WebP", description: DESCRIPTION, type: "website", images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "RanaFreeTools — Best Free Online Tools for Everyday Tasks" }], url: `/tools/${SLUG}` },
  twitter: { card: "summary_large_image", images: ["/og-image.jpg"], title: "Compress Image to 20KB Online Free — JPG, PNG & WebP", description: DESCRIPTION },
};

const SECTIONS = [
  {
    h2: "How to compress an image to 20KB",
    steps: [
      "Choose the photo or signature image the form is asking for — JPG, PNG and WebP all work as input.",
      "Nothing to set up: this page already targets 20 KB, the strict cap many official forms use.",
      "Save the output as JPG. A photo kept as PNG cannot be squeezed this small, because PNG never throws detail away.",
      "Press “Compress to 20 KB”. The tool first reduces the picture's dimensions, then tries quality levels from high to low and keeps the best-looking one that still fits.",
      "Look at the size printed under the preview. At 20 KB or below, download the file and attach it to your form.",
    ],
  },
  {
    h2: "Why 20KB needs resizing first, not just lower quality",
    paragraphs: [
      "A modern phone photo is typically 3000–4000 pixels wide and weighs 2–4 MB. Getting that under 20 KB means removing more than 99% of the file, and quality alone cannot do it gracefully: keep the full dimensions and the quality would have to fall below 10%, leaving a smeared, blocky mess. Shrink the dimensions first — to roughly 800 pixels wide — and most of the weight disappears before quality even enters the picture. After that, a JPG quality around 60–70% is usually enough to slip under the limit while the image still looks clean at thumbnail size.",
      "Here is the arithmetic on a real example. Take a 2.4 MB phone photo at 4032 × 3024 pixels. Resized to 800 × 600 and saved at 65% quality, it lands near 18 KB — inside the limit, and perfectly sharp at the small size a form displays it. The tool automates the fiddly part: it renders your image at qualities from 92% down to 8% and keeps the highest quality whose file stays under 20 KB, so you never have to guess a slider value. A longer walkthrough with more examples lives in our guide: [How to Compress an Image to 20KB](/blog/how-to-compress-an-image-to-20kb).",
    ],
  },
  {
    h2: "Where a 20KB limit actually shows up",
    paragraphs: [
      "Twenty kilobytes is the strictest cap you will meet, and it belongs to officialdom: several government and university portals in Pakistan refuse any photo upload above 20 KB, and scholarship and job application forms sometimes copy the same rule. If a form rejected your photo for being too large and its limit reads 20 KB, this is the page built for exactly that rejection.",
      "The other natural home for a 20 KB file is anywhere the picture is only ever seen small. A WhatsApp display picture, a forum avatar, a student-portal profile photo — all of these are displayed a few hundred pixels wide, so a 20 KB version looks identical on screen to the 2 MB original. It also travels well: on a weak mobile signal, or attached to an email, a 20 KB photo sends instantly where a full-size one stalls.",
    ],
  },
  {
    h2: "What a 20KB photo can and cannot do",
    paragraphs: [
      "At roughly 800 pixels wide and 60–70% quality, a 20 KB photo keeps faces recognisable, plain backgrounds clean and edges tidy — everything a form thumbnail or avatar needs. The person checking your application sees a clear small photo, which is all the form ever shows them.",
      "Detail is where 20 KB runs out. A group photo with twenty faces, a busy bazaar scene, or a scanned document full of small print all turn soft, because fine detail is exactly what compression discards first. Anything meant to be printed, zoomed into, or shown larger than a thumbnail belongs at 100 KB or 200 KB instead. Treat 20 KB as a form-and-avatar size, not a keepsake size.",
    ],
  },
  {
    h2: "20KB signatures and small form photos",
    paragraphs: [
      "Of all images, a signature suits 20 KB best. It is just a few dark pen strokes on white paper, so the file spends its small budget on a handful of lines instead of an entire scene — signatures compress far better than photographs. That is why application forms so often demand the signature at a tiny size next to an equally small passport photo: both are displayed small on the form, so small files look no different from large ones. Usually the two are uploaded as separate files, each under its own limit, so read the form's requirement before you start — the limit comes from the form, not from this tool.",
      "To get a signature under the cap, sign on plain white paper, photograph it straight-on, and crop tightly so no blank paper eats into the budget. That crop alone is often the difference between 35 KB and 18 KB. The same page handles the matching photo: a head-and-shoulders shot cropped to about 800 pixels wide fits under 20 KB at 60–70% quality, with the face still clear at form size.",
    ],
  },
  {
    h2: "Tips for staying under the limit",
    paragraphs: [
      "Start from JPG whenever you can. A PNG of a photograph begins life enormous, and converting to JPG is usually the single biggest saving available. Busy photos — crowds, trees, patterned clothing — also cost more data than plain portraits, so if your result looks soft, crop tighter and let the 20 KB describe the face rather than the background.",
      "Always read the output size before submitting; the tool prints it under the preview. If you land at 21 or 22 KB, drop the width slightly — 700 pixels instead of 800 — and compress again. A small resize almost always pulls the file under the line with no visible change. And keep your original photo untouched in a separate folder: compression discards detail permanently, and there is no undo.",
    ],
  },
];

const FAQS = [
  { q: "Will my photo lose quality at 20KB?", a: "Some, yes — 20 KB is very small, and detail is what gets discarded. At the tiny size the photo will actually be shown, an avatar or a form thumbnail, the difference is hard to spot because the screen displays only a few hundred pixels. For printing or full-screen viewing, use the 100 KB or 200 KB page instead." },
  { q: "Is 20KB enough for official forms?", a: "For the forms that demand it, yes. Several government and university portals in Pakistan cap photo uploads at 20 KB, and this tool is tuned to fit exactly that limit. Check your form first, though: if it allows 50 KB or 100 KB, the matching page will give you a sharper result." },
  { q: "Do you upload my photo to a server?", a: "No. Everything runs on your own device using canvas — the photo is never uploaded, stored or seen by anyone. Once the page has loaded, it even works offline." },
  { q: "Why is my PNG still over 20KB?", a: "PNG is lossless: it preserves every pixel exactly, so a quality setting has nothing to act on. Switch the output format to JPG or WebP before compressing — that change of format is the only route down to a target this small." },
  { q: "Can I compress to exactly 20KB?", a: "The tool aims for under 20 KB rather than exactly 20.0 KB. It picks the highest quality that fits, so results usually land between 15 and 20 KB. An exact figure is generally impossible because quality moves in steps — and any file under the limit passes the form's check anyway." },
  { q: "How do I shrink a photo's file size online?", a: "Upload the photo here, leave the 20 KB target as it is (or open the 50, 100 or 200 KB page if your limit is higher), and download the result. The shrinking happens in your browser by lowering quality just enough to fit — your photo never leaves your device." },
  { q: "My form wants 20KB and exact dimensions. What order do I follow?", a: "Set the dimensions first, then compress. Resize or crop the photo to the pixel size the form names, and only then bring it here to meet the 20 KB limit — compressing first and resizing afterwards can push the file back over the cap or soften it twice. If the form asks for a passport-style photo, the Passport Size Photo Maker sets the exact dimensions, and this page then handles the file size." },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(landingJsonLd({ slug: SLUG, name: NAME, description: DESCRIPTION, hub: "Image", category: "MultimediaApplication", features: ["Compress JPG, PNG and WebP to a 20KB target", "Quality auto-tuned to fit under 20KB", "Resize by width and height", "Runs in your browser — nothing is uploaded"], faqs: FAQS, dateModified: "2026-12-20", steps: SECTIONS[0].steps })) }} />
      <LandingShell slug={SLUG}
        category="Image"
        title={NAME}
        lead="Shrink a photo or signature to under 20KB for strict official forms — free, in your browser, no sign-up and no upload."
        mainTool={{ slug: "image-resizer", name: "Image Resizer & Compressor" }}
        sections={SECTIONS}
        faqs={FAQS}
        related={["image-resizer", "youtube-thumbnail-downloader", "word-counter"]}
        relatedPages={[
          { slug: "compress-image-to-50kb", name: "Compress Image to 50KB" },
          { slug: "compress-image-to-100kb", name: "Compress Image to 100KB" },
          { slug: "compress-image-to-200kb", name: "Compress Image to 200KB" },
          { slug: "passport-size-photo-maker", name: "Passport Size Photo Maker" },
        ]}
      >
        <ImageResizerTool defaultTargetKb={20} />
      </LandingShell>
    </>
  );
}
