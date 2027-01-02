import { notFound } from "next/navigation";
import { TOOLS, getTool } from "../../../lib/tools";
import { getReviewJsonLd } from "../../../lib/reviews";
import { SITE_URL } from "../../../site.config";
import ToolShell from "../../../components/ToolShell";
import YTTool from "../../../components/tools/YouTubeThumbnail";
import ImageResizerTool from "../../../components/tools/ImageResizer";
import JsonTool from "../../../components/tools/JsonFormatter";
import AreaTool from "../../../components/tools/AreaCalculator";
import PercentageTool from "../../../components/tools/PercentageCalculator";
import CompoundTool from "../../../components/tools/CompoundInterest";
import LoanTool from "../../../components/tools/LoanCalculator";
import BmiTool from "../../../components/tools/BmiCalculator";
import CalorieTool from "../../../components/tools/CalorieCalculator";
import DiscountTool from "../../../components/tools/DiscountCalculator";
import WordTool from "../../../components/tools/WordCounter";
import LoremTool from "../../../components/tools/LoremIpsum";
import MathKitTool from "../../../components/tools/MathKit";
import NegativeTool from "../../../components/tools/NegativeMarks";
import RepeaterTool from "../../../components/tools/TextRepeater";
import TimeTableTool from "../../../components/tools/TimeTableMaker";
import AgeTool from "../../../components/tools/AgeCalculator";
import QrTool from "../../../components/tools/QrCodeGenerator";
import ImageToPdfTool from "../../../components/tools/ImageToPdf";
import NewYearPlannerTool from "../../../components/tools/NewYearPlanner";
import ScientificCalculatorTool from "../../../components/tools/ScientificCalculator";
import QuadraticSolverTool from "../../../components/tools/QuadraticSolver";
import BaseConverterTool from "../../../components/tools/BaseConverter";
import LcmGcfTool from "../../../components/tools/LcmGcf";
import UnitConverterTool from "../../../components/tools/UnitConverter";

const MAP = {
  "youtube-thumbnail-downloader": YTTool,
  "image-resizer": ImageResizerTool,
  "json-formatter": JsonTool,
  "area-calculator": AreaTool,
  "percentage-calculator": PercentageTool,
  "compound-interest-calculator": CompoundTool,
  "loan-calculator": LoanTool,
  "bmi-calculator": BmiTool,
  "calorie-calculator": CalorieTool,
  "discount-calculator": DiscountTool,
  "word-counter": WordTool,
  "lorem-ipsum-generator": LoremTool,
  "mathkit": MathKitTool,
  "negative-marks-calculator": NegativeTool,
  "text-repeater": RepeaterTool,
  "time-table-maker": TimeTableTool,
  "age-calculator": AgeTool,
  "qr-code-generator": QrTool,
  "image-to-pdf-converter": ImageToPdfTool,
  "new-year-planner": NewYearPlannerTool,
  "scientific-calculator": ScientificCalculatorTool,
  "quadratic-solver": QuadraticSolverTool,
  "base-converter": BaseConverterTool,
  "lcm-gcf-calculator": LcmGcfTool,
  "unit-converter": UnitConverterTool,
};

export function generateStaticParams() {
  return TOOLS.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }) {
  const tool = getTool(params.slug);
  if (!tool) return { title: "Tool not found" };
  const title = tool.seoTitle || tool.name;
  return {
    title: { absolute: title },
    description: tool.description,
    alternates: { canonical: `/tools/${tool.slug}`, languages: { en: `${SITE_URL}/tools/${tool.slug}` } },
    openGraph: { title, description: tool.description, type: "website", url: `/tools/${tool.slug}`, images: [{ url: tool.image || "/og-image.jpg", alt: `${tool.name} — free online tool at RanaFreeTools` }] },
    twitter: { card: "summary_large_image", title, description: tool.description, images: [tool.image || "/og-image.jpg"] },
  };
}

// schema.org applicationCategory must be one of its fixed values —
// the lib/tools.js category names ("YouTube", "Text", "Math"...) are not.
const SCHEMA_CATEGORY = {
  YouTube: "MultimediaApplication",
  Image: "MultimediaApplication",
  Developer: "DeveloperApplication",
  Math: "UtilitiesApplication",
  Finance: "FinanceApplication",
  Health: "HealthApplication",
  Text: "UtilitiesApplication",
  Education: "EducationalApplication",
};

// Real features per tool (NOT keywords) — image-resizer list has no suit/outfit.
const FEATURES = {
  "youtube-thumbnail-downloader": ["Download thumbnails in 1280x720, 480x360, 320x180 and 120x90", "Works with watch, youtu.be, Shorts and embed links", "No sign-up, no upload, no watermark"],
  "image-resizer": ["Resize by width, height or percentage", "Compress JPG, PNG and WebP", "Keep aspect ratio", "Passport Photo Maker: 35x45mm, 2x2 inch and 30x40mm sizes", "Change photo background colour", "Processing happens in your browser — images are never uploaded"],
  "json-formatter": ["Beautify JSON with indentation", "Validate JSON and show the error position", "Minify JSON to one line", "Copy or download the result as a .json file"],
  "area-calculator": ["Area of rectangle, square, circle and triangle", "Square feet, square yards, acres, kanal, marla, killa and hectares", "Both marla standards: 225 sq ft and 272.25 sq ft"],
  "percentage-calculator": ["Percentage of a number", "What percentage is X of Y", "Percentage increase and decrease", "Instant results, no sign-up"],
  "compound-interest-calculator": ["Future value with annual compounding", "Monthly contributions", "Total contributions vs total interest breakdown", "Compound interest formula shown"],
  "loan-calculator": ["Monthly payment (EMI)", "Total interest and total repayment", "Works for home, car and personal loans", "Estimate only — not a bank offer"],
  "bmi-calculator": ["Metric (kg/cm) and US (lb/ft/in) units", "BMI category: underweight, healthy, overweight, obese", "Healthy weight range for your height", "Formula and limitations explained"],
  "calorie-calculator": ["BMR by the Mifflin-St Jeor equation", "TDEE (daily calories) by activity level", "Sedentary to very active factors", "Estimate only — not medical advice"],
  "discount-calculator": ["Discount amount", "Final sale price", "Total savings", "Decimal prices and percentages supported"],
  "word-counter": ["Words, characters (with and without spaces), sentences, paragraphs", "Reading time estimate", "Keyword density and most-used words", "Word goal tracker and platform character limits", "Text is processed in your browser — nothing is uploaded"],
  "lorem-ipsum-generator": ["Paragraphs, sentences or words", "Copy the generated text instantly", "Free to use in any design or prototype"],
  mathkit: ["Scientific calculator (sin, cos, tan, log, ln, powers, roots)", "GCD and LCM, prime check and factorisation, factorial", "Quadratic equation solver with discriminant and vertex", "Statistics: mean, median, mode, range, variance, standard deviation"],
  "negative-marks-calculator": ["1/4, 1/3, 1/2 or custom negative marking", "Score, percentage and accuracy", "For NUST NET, JEE, NEET, CSS, NTS and other MCQ exams with negative marking", "Unattempted questions score zero"],
  "text-repeater": ["Repeat up to 10,000 times", "New line, space, comma or custom separator", "Numbering, prefix and suffix", "Copy or download as a .txt file"],
  "time-table-maker": ["Monday to Saturday, up to 8 periods per day", "Saved in your browser (local storage)", "Print-friendly layout", "Works for study, school or work shifts"],
  "age-calculator": ["Exact age in years, months and days from a date of birth", "Age difference between two dates", "Date duration — days between two dates", "Days until a date, and add or subtract days", "Next birthday countdown"],
  "qr-code-generator": ["URL, text, WiFi, vCard, email, SMS and phone codes", "Custom colours, dot styles and centre logo", "PNG and SVG downloads", "Static codes — never expire, no sign-up"],
  "scientific-calculator": ["Sin, cos, tan and inverse trig, degrees/radians", "Log, ln, square root, powers, factorial, π and e", "Memory keys MC/MR/M+/M−, Ans and calculation history", "PEMDAS order of operations, type or tap expressions"],
  "quadratic-solver": ["Roots of ax² + bx + c = 0, real or complex", "Discriminant and nature of roots", "Vertex and axis of symmetry", "Sum and product of roots, steps shown"],
  "base-converter": ["Binary, octal, decimal and hexadecimal conversion", "Every base from 2 to 36 with full table", "Input validation for each base"],
  "lcm-gcf-calculator": ["LCM and GCF/HCF of two or more numbers", "Prime factorization of each number", "Fraction simplifier to lowest terms"],
  "unit-converter": ["Length, weight, temperature, area, volume, speed, time and data", "Kanal, marla, acre and maund included", "Formula shown plus value in all units table", "One-tap swap"],
};

function toolJsonLd(tool) {
  const url = `${SITE_URL}/tools/${tool.slug}`;
  const hubSlug = tool.category.toLowerCase();
  // dateModified: all tool pages changed in the 13 Nov 2026 file-26 fixes;
  // tools added later carry their own launch date.
  const dateModified = "2027-01-02";
  // aggregateRating/review appear ONLY when the page has real approved
  // reviews (lib/reviews.js) — with none, the fields are absent.
  const reviewData = getReviewJsonLd(tool.slug) || {};
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        "@id": `${url}#app`,
        name: tool.name,
        url,
        description: tool.description,
        applicationCategory: SCHEMA_CATEGORY[tool.category] || "UtilitiesApplication",
        operatingSystem: "Any",
        browserRequirements: "Requires JavaScript",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        isAccessibleForFree: true,
        image: tool.image ? `${SITE_URL}${tool.image}` : undefined,
        author: { "@id": `${SITE_URL}/#organization` },
        publisher: { "@id": `${SITE_URL}/#organization` },
        inLanguage: "en",
        featureList: FEATURES[tool.slug] || [],
        dateModified,
        ...reviewData,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "All Tools", item: `${SITE_URL}/tools` },
          { "@type": "ListItem", position: 3, name: tool.category, item: `${SITE_URL}/tools/${hubSlug}` },
          { "@type": "ListItem", position: 4, name: tool.name, item: url },
        ],
      },
      {
        "@type": "HowTo",
        name: `How to use the ${tool.name}`,
        step: (tool.howTo || []).map((s, i) => ({ "@type": "HowToStep", position: i + 1, text: s })),
      },
      {
        "@type": "FAQPage",
        mainEntity: (tool.faqs || []).map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
      {
        "@type": "WebPage",
        "@id": url,
        url,
        name: tool.seoTitle || tool.name,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${url}#app` },
        speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", ".lead"] },
      },
    ],
  };
}

export default function ToolPage({ params }) {
  const tool = getTool(params.slug);
  if (!tool) notFound();
  const Tool = MAP[tool.slug];
  if (!Tool) notFound();
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(toolJsonLd(tool)) }} />
      <ToolShell tool={tool}><Tool /></ToolShell>
    </>
  );
}
