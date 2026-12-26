import LandingShell from "../../../components/LandingShell";
import { landingJsonLd } from "../../../lib/landing";
import NegativeMarksTool from "../../../components/tools/NegativeMarks";

const SLUG = "ecat-negative-marking-calculator";
const NAME = "ECAT Negative Marking Calculator";
const DESCRIPTION =
  "ECAT score calculator — find your UET ECAT score out of 400: +4 marks per correct answer, 0 for wrong or blank. No negative marking in the current ECAT pattern.";

export const metadata = {
  title: { absolute: "ECAT Negative Marking Calculator — UET Score out of 400" },
  description: DESCRIPTION,
  alternates: { canonical: `/tools/${SLUG}`, languages: { en: `https://www.ranafreetools.online/tools/${SLUG}` } },
  openGraph: { title: "ECAT Negative Marking Calculator — UET Score out of 400", description: DESCRIPTION, type: "website", images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "RanaFreeTools — Best Free Online Tools for Everyday Tasks" }], url: `/tools/${SLUG}` },
  twitter: { card: "summary_large_image", images: ["/og-image.jpg"], title: "ECAT Negative Marking Calculator — UET Score out of 400", description: DESCRIPTION },
};

const SECTIONS = [
  {
    h2: "How to calculate your ECAT score",
    steps: [
      "The calculator opens pre-set for the current ECAT pattern: 100 questions, 4 marks per correct answer, negative marking set to “None (0)”.",
      "Enter how many questions you answered correctly.",
      "Enter how many you answered wrongly. Wrong and blank answers both score zero.",
      "Your ECAT score out of 400 and your percentage appear instantly, with your accuracy and the unattempted count.",
      "Scoring an older test or a different exam that does deduct marks? Set the “Negative marking” dropdown to 1 (or 1/4) and the calculator adapts to that scheme.",
    ],
  },
  {
    h2: "How ECAT scoring works now: +4 per correct, no negative marking",
    paragraphs: [
      "ECAT is the entry test UET Lahore runs for admission to engineering programmes in Punjab. The paper holds 100 multiple-choice questions at 4 marks each, 400 marks in total, in 100 minutes. Under the current UET rules there is no negative marking: a correct answer earns 4 marks, and a wrong or blank answer earns 0. Your score is therefore simply correct × 4. Rules verified against UET's published ECAT information on 24 December 2026 — always confirm the current session's notice at ecat.uet.edu.pk, because UET sets the rules each year and older ECAT notices did deduct 1 mark per wrong answer.",
      "Worked example: 70 correct, 20 wrong, 10 left blank. The score is 70 × 4 = 280 out of 400, which is 70%. The 20 wrong answers cost nothing beyond the marks they failed to earn — which is exactly why you should attempt every question: a guess can only add marks, never take them away.",
      "For the final merit, your ECAT score is combined with your academic marks. In the Fall 2026 UET prospectus the aggregate was 33% ECAT, 50% FSc Part-I and 17% Matric — confirm the current year's exact formula from UET's official admission notice, because it is set year by year. Among candidates with similar academic marks, ECAT is often what separates them.",
    ],
  },
  {
    h2: "Common uses",
    paragraphs: [
      "The main use is scoring practice tests and past papers honestly. Solve a full 100-question paper inside the real 100-minute limit, enter your correct and wrong counts here, and you get your score out of 400 exactly as UET would compute it. Tracking that score across several papers shows whether preparation is genuinely improving, and which subjects keep costing you marks.",
      "The second use comes right after the real test, once the answer key circulates: estimate your score before the official result, work out your aggregate, and compare it with last year's closing merit for your target discipline — Electrical, Mechanical, Civil, Computer Science or whichever you are aiming at.",
    ],
  },
  {
    h2: "Tips: attempt everything, watch accuracy",
    paragraphs: [
      "With no negative marking, the ECAT rule is simple: answer every question. A blank answer and a wrong answer score the same zero, while even a blind guess has a chance of earning 4 marks. Preparing for medical admissions instead? Switch to the dedicated [MDCAT negative marking calculator](/tools/mdcat-negative-marking-calculator).",
      "Watch accuracy, not just the total; the calculator shows both. Below 70% accuracy, guessing is carrying too much of your score, and the cure is not more practice papers — it is returning to the textbook for the topics where you guess most. Speed matters as well: 100 questions in 100 minutes allows one minute each, so practise against a timer and learn to move on from a question that is consuming your time, marking your best guess before you go.",
    ],
  },
  {
    h2: "ECAT vs MDCAT marking: do not confuse them",
    paragraphs: [
      "Students preparing for both engineering and medical admissions often carry one test's numbers into the other, and it distorts every practice score. ECAT: 100 questions, 4 marks per correct answer, no negative marking under current UET rules, 400 marks, 100 minutes. MDCAT: 180 questions, 1 mark per correct answer, no negative marking, 180 marks, 3 hours. Older guides describe different rules for both tests — a 200-question MDCAT and an ECAT with −1 per wrong answer — so check the year of any source you read.",
      "The calculator on this page is pre-set for ECAT, and its sibling page is pre-set for MDCAT, precisely so you never score a practice paper with the wrong scheme. Check which test you are scoring before you trust the number — a score computed with the wrong marking scheme can mislead your whole preparation plan.",
    ],
  },
];

const FAQS = [
  { q: "What is the ECAT marking scheme?", a: "ECAT has 100 multiple-choice questions: +4 marks for each correct answer and 0 for a wrong or blank answer, out of 400 in total. Under the current UET rules there is no negative marking. This calculator is pre-set to exactly that scheme; rules verified 24 December 2026." },
  { q: "How many marks is the ECAT paper?", a: "400 marks — 100 questions × 4 marks each — in a 100-minute test. There is no minimum passing mark for the test itself; your score feeds into the merit aggregate." },
  { q: "Is there negative marking in ECAT?", a: "Not under the current UET rules: a correct answer earns 4 marks and a wrong or blank answer earns 0, so answer every question. Older ECAT notices did deduct 1 mark per wrong answer, which is why many preparation sites still say so — always confirm the current session's notice at ecat.uet.edu.pk." },
  { q: "How is the UET merit aggregate calculated?", a: "In the Fall 2026 UET prospectus the aggregate was 33% ECAT, 50% FSc Part-I and 17% Matric. UET sets the exact formula each year, so confirm it from the official admission notice before relying on it." },
  { q: "Can I use this calculator for tests that do deduct marks?", a: "Yes. Change “Total questions”, “Marks per correct answer” and “Negative marking” to match the test — set negative marking to 1 for the old ECAT scheme, or 1/4 for tests like NUST NET. The calculator adapts to any MCQ marking scheme." },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(landingJsonLd({ slug: SLUG, name: NAME, description: DESCRIPTION, hub: "Education", category: "EducationalApplication", features: ["ECAT scoring: 100 questions, +4 correct, 0 wrong, 400 total", "Score, percentage and accuracy", "No negative marking in current pattern", "Adapts to tests that deduct marks"], faqs: FAQS, dateModified: "2026-12-24", steps: SECTIONS[0].steps })) }} />
      <LandingShell slug={SLUG}
        category="Education"
        title={NAME}
        lead="Find your UET ECAT score with the current marking scheme — +4 per correct answer, no negative marking, out of 400. Free, instant, no sign-up."
        mainTool={{ slug: "negative-marks-calculator", name: "Negative Marks Calculator" }}
        sections={SECTIONS}
        faqs={FAQS}
        related={["negative-marks-calculator", "mathkit", "percentage-calculator"]}
        relatedPages={[
          { slug: "mdcat-negative-marking-calculator", name: "MDCAT Negative Marking Calculator" },
        ]}
      >
        <NegativeMarksTool defaultTotal={100} defaultCorrect={70} defaultWrong={20} defaultNeg="0" defaultMarks={4} />
      </LandingShell>
    </>
  );
}
