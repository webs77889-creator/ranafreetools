import LandingShell from "../../../components/LandingShell";
import { landingJsonLd } from "../../../lib/landing";
import ImageResizerTool from "../../../components/tools/ImageResizer";

const SLUG = "compress-image-to-20kb";
const NAME = "Compress Image to 20KB";
const DESCRIPTION =
  "Compress image to 20kb online free for strict government and university form uploads. Shrink JPG, PNG or WebP under 20KB in your browser, no sign-up.";

export const metadata = {
  title: { absolute: "Compress Image to 20KB Online Free — JPG, PNG & WebP" },
  description: DESCRIPTION,
  alternates: { canonical: `/tools/${SLUG}`, languages: { en: `https://www.ranafreetools.online/tools/${SLUG}` } },
  openGraph: { title: "Compress Image to 20KB Online Free — JPG, PNG & WebP", description: DESCRIPTION, type: "website", images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "RanaFreeTools — Best Free Online Tools for Everyday Tasks" }], url: `/tools/${SLUG}` },
  twitter: { card: "summary_large_image", images: ["/og-image.jpg"], title: "Compress Image to 20KB Online Free — JPG, PNG & WebP", description: DESCRIPTION },
};

const SECTIONS = [
  {
    "h2": "How to compress an image to 20KB",
    "steps": [
      "Pick the photo or signature the form is asking for. JPG, PNG and WebP all work as the starting file.",
      "There is nothing to configure. This page already targets 20 KB, the strict cap many official forms use.",
      "Save the result as JPG. A photo saved as PNG cannot get this small, because PNG keeps every pixel exactly.",
      "Press “Compress to 20 KB”. The tool reduces the dimensions first, then tries quality levels from high to low and keeps the best-looking one that fits.",
      "Read the size printed under the preview. If it says 20 KB or less, download it and attach it to the form."
    ]
  },
  {
    "h2": "Why 20KB needs resizing first, not just lower quality",
    "paragraphs": [
      "Think about what you are asking the file to do. A phone photo is usually 3000 to 4000 pixels wide and 2 to 4 MB in size. Under 20 KB means keeping less than 1% of that. Dropping quality alone will not get you there in any usable shape: at full dimensions the quality would fall below 10% and the face would smear into blocks. Bring the width down to about 800 pixels first and most of the weight goes before quality is even touched. After that, JPG quality around 60–70% is normally enough, and the picture still looks clean at the small size a form shows.",
      "Put numbers on it. A 2.4 MB photo at 4032 × 3024 pixels, resized to 800 × 600 and saved at 65% quality, lands near 18 KB. That is inside the limit and sharp enough at thumbnail size. You do not have to find that setting by trial and error. The tool renders the image at qualities from 92% down to 8% and keeps the highest one still under 20 KB. More examples are in our guide: [How to Compress an Image to 20KB](/blog/how-to-compress-an-image-to-20kb)."
    ]
  },
  {
    "h2": "Where a 20KB limit actually shows up",
    "paragraphs": [
      "This is the strictest cap you are likely to meet, and it comes from official portals. Several government and university sites in Pakistan will not accept a photo over 20 KB, and some scholarship and job forms copy the same rule. The usual story is a rejection message at upload time, with the limit buried in small print. If that limit reads 20 KB, this page was made for that exact message.",
      "The other place a 20 KB file earns its keep is anywhere the picture is only ever seen small. A WhatsApp display picture, a forum avatar, a student portal profile photo. All are shown a few hundred pixels wide, so the small version looks the same on screen as the 2 MB original. It also sends fast on a weak mobile signal, where a full-size photo can stall."
    ]
  },
  {
    "h2": "What a 20KB photo can and cannot do",
    "paragraphs": [
      "At about 800 pixels wide and 60–70% quality, faces stay recognisable, plain backgrounds stay clean and edges stay tidy. That covers what a form thumbnail or avatar needs. The person checking your application sees a clear small photo, and small is all the form ever shows them.",
      "Fine detail is what runs out first. Twenty faces in a group photo, a busy bazaar scene, a scanned page of small print: all of these go soft, because detail is exactly what compression throws away. If the picture will be printed, zoomed into or shown bigger than a thumbnail, use 100 KB or 200 KB instead. Treat 20 KB as a size for forms and avatars, not for keepsakes."
    ]
  },
  {
    "h2": "20KB signatures and small form photos",
    "paragraphs": [
      "A signature is the easiest image to fit under this cap. It is a few dark pen strokes on white paper, so the small budget is spent on a handful of lines rather than a whole scene. Signatures compress far better than photographs. That is why forms ask for the signature at a tiny size next to an equally small passport photo. Both are displayed small, so small files look no different. Usually they are uploaded as two separate files, each with its own limit, so read the form's requirement first. The limit comes from the form, not from this tool.",
      "Sign on plain white paper, photograph it straight-on, and crop tightly so blank paper does not eat the budget. That crop alone can be the difference between 35 KB and 18 KB. The matching photo works the same way: head and shoulders, cropped to about 800 pixels wide, fits under 20 KB at 60–70% quality with the face still clear at form size."
    ]
  },
  {
    "h2": "Tips for staying under the limit",
    "paragraphs": [
      "Start from JPG if you can. A PNG photograph starts out enormous, and converting it is usually the biggest single saving. Busy photos cost more data than plain ones. Crowds, trees and patterned clothing all need more room than a plain portrait, so if the result looks soft, crop tighter and let the 20 KB describe the face instead of the background.",
      "Check the output size before you submit. The tool prints it under the preview. If you land at 21 or 22 KB, reduce the width a little, 700 pixels instead of 800, and compress again. A small resize usually pulls it under the line with no visible change. Keep the original photo somewhere separate, too. Compression throws detail away for good, and there is no undo."
    ]
  }
];

const FAQS = [
  {
    "q": "Will my photo lose quality at 20KB?",
    "a": "Some, yes. 20 KB is very small and detail is what gets discarded. At avatar or form-thumbnail size the difference is hard to spot, because the screen only shows a few hundred pixels. For printing or full-screen viewing, use the 100 KB or 200 KB page."
  },
  {
    "q": "Is 20KB enough for official forms?",
    "a": "For the forms that demand it, yes. Several government and university portals in Pakistan cap photo uploads at 20 KB, and this tool is set to fit that limit. Check your form first. If it allows 50 KB or 100 KB, that page will give a sharper result."
  },
  {
    "q": "Do you upload my photo to a server?",
    "a": "No. It all runs on your own device using canvas. The photo is not uploaded, stored or seen by anyone, and once the page has loaded it works offline."
  },
  {
    "q": "Why is my PNG still over 20KB?",
    "a": "PNG is lossless. It keeps every pixel exactly, so a quality setting has nothing to work on. Switch the output to JPG or WebP before compressing. That change of format is the only way down to a target this small."
  },
  {
    "q": "Can I compress to exactly 20KB?",
    "a": "The tool aims for under 20 KB rather than exactly 20.0 KB. It picks the highest quality that fits, so results usually land between 15 and 20 KB. An exact figure is generally not possible because quality moves in steps, and anything under the limit passes the form's check."
  },
  {
    "q": "How do I shrink a photo's file size online?",
    "a": "Upload the photo here, leave the 20 KB target as it is, or open the 50, 100 or 200 KB page if your limit is higher, then download the result. The shrinking happens in your browser and the photo never leaves your device."
  },
  {
    "q": "My form wants 20KB and exact dimensions. What order do I follow?",
    "a": "Dimensions first, then compress. Resize or crop to the pixel size the form names, then bring it here for the 20 KB limit. Compressing first and resizing after can push the file back over the cap or soften it twice. For a passport-style photo, the Passport Size Photo Maker sets the dimensions and this page handles the file size."
  }
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(landingJsonLd({ slug: SLUG, name: NAME, description: DESCRIPTION, hub: "Image", category: "MultimediaApplication", features: [
  "Compress JPG, PNG and WebP to a 20KB target",
  "Quality picked automatically to fit under 20KB",
  "Resize by width and height",
  "Runs in your browser, nothing uploaded"
], faqs: FAQS, dateModified: "2027-01-02", steps: SECTIONS[0].steps })) }} />
      <LandingShell slug={SLUG}
        category="Image"
        title={NAME}
        lead="A form rejected your photo for being over 20KB? Shrink it here, free in your browser, with nothing uploaded."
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
