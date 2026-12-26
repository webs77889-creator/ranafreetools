import LandingShell from "../../../components/LandingShell";
import { landingJsonLd } from "../../../lib/landing";
import NegativeMarksTool from "../../../components/tools/NegativeMarks";

const SLUG = "mdcat-negative-marking-calculator";
const NAME = "MDCAT Negative Marking Calculator";
const DESCRIPTION =
  "MDCAT score calculator — check your score and percentage out of 180. MDCAT has no negative marking: each correct answer earns 1 mark, wrong answers score 0.";

export const metadata = {
  title: { absolute: "MDCAT Negative Marking Calculator — Score out of 180" },
  description: DESCRIPTION,
  alternates: { canonical: `/tools/${SLUG}`, languages: { en: `https://www.ranafreetools.online/tools/${SLUG}` } },
  openGraph: { title: "MDCAT Negative Marking Calculator — Score out of 180", description: DESCRIPTION, type: "website", images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "RanaFreeTools — Best Free Online Tools for Everyday Tasks" }], url: `/tools/${SLUG}` },
  twitter: { card: "summary_large_image", images: ["/og-image.jpg"], title: "MDCAT Negative Marking Calculator — Score out of 180", description: DESCRIPTION },
};

const SECTIONS = [
  {
    h2: "How to calculate your MDCAT score",
    steps: [
      "The calculator opens pre-set for the current MDCAT pattern: 180 questions, 1 mark per correct answer, negative marking set to “None (0)”.",
      "Enter how many questions you answered correctly.",
      "Enter how many you answered wrongly. Wrong answers cost nothing — they simply score zero.",
      "Your MDCAT score out of 180 and your percentage appear instantly, along with your accuracy and how many questions you left unattempted.",
      "Scoring a practice test that does deduct marks? Change the “Negative marking” dropdown to 1/4, or whatever value that test uses.",
    ],
  },
  {
    h2: "How MDCAT scoring works now: 180 marks, no negative marking",
    paragraphs: [
      "The single most important fact about MDCAT scoring is the one many preparation books still get wrong: there is no negative marking in MDCAT. A correct answer earns 1 mark; a wrong answer earns 0; an unattempted question earns 0. Nothing is deducted anywhere in the paper. Rules verified against the PM&DC MDCAT curriculum on 24 December 2026 — always confirm the current year's notice at pmdc.pk before your test.",
      "The current paper is 180 multiple-choice questions worth 180 marks in total, answered in 3 hours. Worked example: you answer 150 correctly, 20 wrongly, and leave 10 blank. Your score is 150 out of 180 — 83.33%. Under the old system, which deducted 1/4 mark per wrong answer on a 200-question paper, that same performance would have scored less. That system no longer applies, so subtract nothing. Any book, academy or website still telling you to deduct marks for wrong MDCAT answers, or still describing a 200-mark, 3.5-hour paper, is working from outdated rules.",
      "Your MDCAT score then feeds into the final merit aggregate alongside your academic marks. The standard weighting is 50% MDCAT, 40% FSc (pre-medical) and 10% Matric, which means a strong MDCAT can lift a weaker FSc, while a weak MDCAT is hard to rescue with FSc alone. Confirm the current year's exact aggregate formula from PM&DC and your admitting university, since the weighting is set year by year.",
    ],
  },
  {
    h2: "MDCAT paper structure: 180 questions by subject",
    paragraphs: [
      "Those 180 questions are split across five subjects: Biology 81, Chemistry 45, Physics 36, English 9 and Logical Reasoning 9. Biology alone is 45% of the paper, so it decides more of your score than any other subject — yet Chemistry and Physics together make 81 questions, as much as Biology on its own. A student strong in only one subject cannot reach the top of the merit list on that subject alone.",
      "Worked aggregate example: suppose you score 160 out of 180 in MDCAT, 950 out of 1100 in FSc and 900 out of 1100 in Matric. With the standard 50% MDCAT + 40% FSc + 10% Matric weighting, your aggregate is (160 ÷ 180 × 50) + (950 ÷ 1100 × 40) + (900 ÷ 1100 × 10) = 44.44 + 34.55 + 8.18 = 87.17%. Because MDCAT carries half the aggregate, ten extra MDCAT marks are worth about 2.78 aggregate points, while ten extra FSc marks add only about 0.36 — so an hour of study usually earns more aggregate in MDCAT preparation than in FSc revision. Verify the current year's formula with PM&DC before relying on it.",
    ],
  },
  {
    h2: "Common uses",
    paragraphs: [
      "The obvious use is the evening after the test: count your correct answers against the answer key, enter the numbers here, and know your score days before the official result. The quieter, more valuable use is practice. Solve a full 180-question past paper under timed conditions, score it here, and track the result week by week — that trend line tells you whether preparation is actually working.",
      "It also serves merit planning. Once you know your MDCAT score, combine it with your FSc and Matric marks into an aggregate and set it against last year's closing merit for the colleges you want. That comparison tells you honestly whether you are in range, or how many more marks the next attempt needs to find.",
    ],
  },
  {
    h2: "Tips: attempt everything, watch accuracy",
    paragraphs: [
      "With no negative marking, leaving a question blank in MDCAT is pure waste: a guess costs nothing, and a correct guess earns a full mark. Even a random pick on a question you know nothing about can only help you. That reverses the old advice completely — but always check the current year's official notice, because marking rules can change between sessions.",
      "In practice tests, score yourself the MDCAT way, with no deduction, but also record your accuracy: the share of attempted questions you got right. A student who attempts 170 and gets 150 right (88% accuracy) stands on firmer ground than one who attempts all 180 for the same 150 (83% accuracy) — the second is guessing more, and that score is less reliable. Accuracy, not just the total, shows you what to revise next.",
    ],
  },
];

const FAQS = [
  { q: "Is there negative marking in MDCAT?", a: "No. Under the current PM&DC pattern there is no negative marking in MDCAT: a wrong answer scores 0 and nothing is deducted. If a book, academy or website still claims MDCAT deducts 1/4 mark per wrong answer, it is outdated. Rules verified 24 December 2026; confirm the current year's notice at pmdc.pk." },
  { q: "How many marks is the MDCAT paper?", a: "180 marks: 180 multiple-choice questions at 1 mark each, with no negative marking, in a 3-hour paper. Your score is simply the number of questions you answered correctly." },
  { q: "What is a good MDCAT score?", a: "It depends on the year's merit, but as a guide, 160+ out of 180 is competitive for public-sector medical colleges in Punjab. The number that truly matters is last year's closing merit at your target colleges — check that." },
  { q: "How is the final merit aggregate calculated?", a: "The standard weighting is 50% MDCAT, 40% FSc (pre-medical) and 10% Matric: aggregate = (MDCAT ÷ 180 × 50) + (FSc ÷ 1100 × 40) + (Matric ÷ 1100 × 10). Confirm the current year's exact formula from PM&DC and your admitting university before relying on it." },
  { q: "Can I use this calculator for practice tests?", a: "Yes. Set the total questions to your test's count, enter your correct and wrong answers, and leave negative marking on “None (0)” for MDCAT-style papers. If your practice test does deduct marks, change the dropdown to match its rule." },
  { q: "Should I guess answers in MDCAT?", a: "Yes — attempt every question. With no negative marking, a wrong guess scores 0, exactly the same as leaving the question blank, while a correct guess earns a full mark. Even a random choice among the options can only help your score." },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(landingJsonLd({ slug: SLUG, name: NAME, description: DESCRIPTION, hub: "Education", category: "EducationalApplication", features: ["MDCAT scoring: 180 questions, 1 mark each, no negative marking", "Score, percentage and accuracy", "Unattempted questions score zero", "For MDCAT practice tests and past papers"], faqs: FAQS, dateModified: "2026-12-24", steps: SECTIONS[0].steps })) }} />
      <LandingShell slug={SLUG}
        category="Education"
        title={NAME}
        lead="Check your MDCAT score the correct way — 180 questions, no negative marking. Enter your correct answers and see your score out of 180."
        mainTool={{ slug: "negative-marks-calculator", name: "Negative Marks Calculator" }}
        sections={SECTIONS}
        faqs={FAQS}
        related={["negative-marks-calculator", "mathkit", "percentage-calculator"]}
        relatedPages={[
          { slug: "ecat-negative-marking-calculator", name: "ECAT Negative Marking Calculator" },
        ]}
      >
        <NegativeMarksTool defaultTotal={180} defaultCorrect={150} defaultWrong={20} defaultNeg="0" defaultMarks={1} />
      </LandingShell>
    </>
  );
}
