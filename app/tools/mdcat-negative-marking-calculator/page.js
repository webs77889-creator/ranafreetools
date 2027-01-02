import LandingShell from "../../../components/LandingShell";
import { landingJsonLd } from "../../../lib/landing";
import NegativeMarksTool from "../../../components/tools/NegativeMarks";

const SLUG = "mdcat-negative-marking-calculator";
const NAME = "MDCAT Negative Marking Calculator";
const DESCRIPTION =
  "MDCAT negative marking calculator: check your score and percentage out of 180. One mark per correct answer, wrong answers score 0, nothing deducted.";

export const metadata = {
  title: { absolute: "MDCAT Negative Marking Calculator — Score out of 180" },
  description: DESCRIPTION,
  alternates: { canonical: `/tools/${SLUG}`, languages: { en: `https://www.ranafreetools.online/tools/${SLUG}` } },
  openGraph: { title: "MDCAT Negative Marking Calculator — Score out of 180", description: DESCRIPTION, type: "website", images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "RanaFreeTools — Best Free Online Tools for Everyday Tasks" }], url: `/tools/${SLUG}` },
  twitter: { card: "summary_large_image", images: ["/og-image.jpg"], title: "MDCAT Negative Marking Calculator — Score out of 180", description: DESCRIPTION },
};

const SECTIONS = [
  {
    "h2": "How to calculate your MDCAT score",
    "steps": [
      "The page opens set for the current MDCAT pattern: 180 questions, 1 mark for a correct answer, negative marking on “None (0)”.",
      "Enter how many you answered correctly.",
      "Enter how many you answered wrongly. Wrong answers cost nothing and simply score zero.",
      "Your score out of 180 and your percentage appear straight away, with accuracy and the number left blank.",
      "Marking a practice test that does deduct marks? Set the “Negative marking” dropdown to 1/4, or whatever that test uses."
    ]
  },
  {
    "h2": "How MDCAT scoring works now: 180 marks, no negative marking",
    "paragraphs": [
      "Plenty of preparation books still get this wrong, so it is worth stating plainly: there is no negative marking in MDCAT. A correct answer earns 1 mark. A wrong answer earns 0. A blank earns 0. Nothing is deducted anywhere in the paper. Rules checked against the PM&DC MDCAT curriculum on 24 December 2026. Confirm the notice for your year at pmdc.pk before the test.",
      "The paper is 180 multiple-choice questions for 180 marks, sat in 3 hours. Example: 150 correct, 20 wrong and 10 blank gives 150 out of 180, which is 83.33%. Under the old system, which took off 1/4 mark per wrong answer on a 200-question paper, the same attempt would have scored less. That system is gone, so subtract nothing. Any book, academy or website still telling you to deduct marks, or still describing a 200-mark paper of 3.5 hours, is working from old rules.",
      "Your MDCAT score then goes into the merit aggregate with your academic marks. The standard weighting is 50% MDCAT, 40% FSc (pre-medical) and 10% Matric. A strong MDCAT can lift a weaker FSc. A weak MDCAT is hard to rescue with FSc alone. Confirm the exact formula for your year with PM&DC and your admitting university, because the weighting is set year by year."
    ]
  },
  {
    "h2": "MDCAT paper structure: 180 questions by subject",
    "paragraphs": [
      "The 180 questions split across five subjects: Biology 81, Chemistry 45, Physics 36, English 9 and Logical Reasoning 9. Biology alone is 45% of the paper, so it decides more of your score than any other subject. Chemistry and Physics together also make 81 questions, the same as Biology on its own. Being strong in one subject only will not put you near the top of the merit list.",
      "Aggregate example: 160 out of 180 in MDCAT, 950 out of 1100 in FSc and 900 out of 1100 in Matric. With 50% MDCAT + 40% FSc + 10% Matric, the aggregate is (160 ÷ 180 × 50) + (950 ÷ 1100 × 40) + (900 ÷ 1100 × 10) = 44.44 + 34.55 + 8.18 = 87.17%. Ten extra MDCAT marks add about 2.78 aggregate points. Ten extra FSc marks add about 0.36. That is why an hour of MDCAT preparation usually earns more aggregate than an hour of FSc revision. Check the formula for your year with PM&DC before relying on it."
    ]
  },
  {
    "h2": "Common uses",
    "paragraphs": [
      "The obvious use is the evening after the test. Count your correct answers against the answer key, enter the numbers, and you know your score days before the official result. The quieter use is worth more. Sit a full 180-question past paper against the clock, score it here, and track the result week by week. That trend tells you if preparation is working.",
      "It also helps with merit planning. Put your MDCAT score together with your FSc and Matric marks, then compare the aggregate with last year's closing merit for the colleges you want. You will know honestly if you are in range, or how many more marks the next attempt needs."
    ]
  },
  {
    "h2": "Tips: attempt everything, watch accuracy",
    "paragraphs": [
      "Leaving a question blank wastes a chance. A guess costs nothing, and a correct guess earns a full mark. Even a random pick on a question you know nothing about can only help. That is the opposite of the old advice, so check the official notice for your year in case the rules change between sessions.",
      "In practice tests, mark yourself the MDCAT way with no deduction, but note your accuracy too: the share of attempted questions you got right. Attempting 170 and getting 150 right is 88% accuracy. Attempting all 180 for the same 150 is 83%. The second score rests on more guessing and is less reliable. Accuracy shows you what to revise next."
    ]
  }
];

const FAQS = [
  {
    "q": "Is there negative marking in MDCAT?",
    "a": "No. Under the current PM&DC pattern a wrong answer scores 0 and nothing is deducted. A book, academy or website still claiming 1/4 mark comes off per wrong answer is out of date. Rules checked 24 December 2026; confirm your year's notice at pmdc.pk."
  },
  {
    "q": "How many marks is the MDCAT paper?",
    "a": "180 marks: 180 multiple-choice questions at 1 mark each, no negative marking, in a 3-hour paper. Your score is simply how many you answered correctly."
  },
  {
    "q": "What is a good MDCAT score?",
    "a": "It depends on that year's merit. As a rough guide, 160 or more out of 180 is competitive for public-sector medical colleges in Punjab. The figure that matters is last year's closing merit at the colleges you are aiming for, so check that."
  },
  {
    "q": "How is the final merit aggregate calculated?",
    "a": "The standard weighting is 50% MDCAT, 40% FSc (pre-medical) and 10% Matric: aggregate = (MDCAT ÷ 180 × 50) + (FSc ÷ 1100 × 40) + (Matric ÷ 1100 × 10). Confirm the exact formula for your year with PM&DC and your admitting university."
  },
  {
    "q": "Can I use this calculator for practice tests?",
    "a": "Yes. Set the total questions to match your test, enter correct and wrong counts, and leave negative marking on “None (0)” for MDCAT-style papers. If the practice test deducts marks, change the dropdown to its rule."
  },
  {
    "q": "Should I guess answers in MDCAT?",
    "a": "Yes, attempt every question. A wrong guess scores 0, the same as a blank, and a correct guess earns a full mark. Even a random choice can only help your score."
  }
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(landingJsonLd({ slug: SLUG, name: NAME, description: DESCRIPTION, hub: "Education", category: "EducationalApplication", features: [
  "MDCAT scheme: 180 questions, 1 mark each, no negative marking",
  "Score, percentage and accuracy",
  "Blank questions score zero",
  "For practice tests and past papers"
], faqs: FAQS, dateModified: "2027-01-02", steps: SECTIONS[0].steps })) }} />
      <LandingShell slug={SLUG}
        category="Education"
        title={NAME}
        lead="Check your MDCAT score out of 180 the right way: 180 questions, 1 mark each, and no marks deducted for wrong answers."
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
