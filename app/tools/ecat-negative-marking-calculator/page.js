import LandingShell from "../../../components/LandingShell";
import { landingJsonLd } from "../../../lib/landing";
import NegativeMarksTool from "../../../components/tools/NegativeMarks";

const SLUG = "ecat-negative-marking-calculator";
const NAME = "ECAT Negative Marking Calculator";
const DESCRIPTION =
  "ECAT negative marking calculator for UET: score out of 400 with +4 for a correct answer and 0 for wrong or blank. No negative marking at present.";

export const metadata = {
  title: { absolute: "ECAT Negative Marking Calculator — UET Score out of 400" },
  description: DESCRIPTION,
  alternates: { canonical: `/tools/${SLUG}`, languages: { en: `https://www.ranafreetools.online/tools/${SLUG}` } },
  openGraph: { title: "ECAT Negative Marking Calculator — UET Score out of 400", description: DESCRIPTION, type: "website", images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "RanaFreeTools — Best Free Online Tools for Everyday Tasks" }], url: `/tools/${SLUG}` },
  twitter: { card: "summary_large_image", images: ["/og-image.jpg"], title: "ECAT Negative Marking Calculator — UET Score out of 400", description: DESCRIPTION },
};

const SECTIONS = [
  {
    "h2": "How to calculate your ECAT score",
    "steps": [
      "The page opens set for the current ECAT pattern: 100 questions, 4 marks for a correct answer, negative marking on “None (0)”.",
      "Enter the number you got right.",
      "Enter the number you got wrong. Wrong and blank answers both score zero.",
      "Your score out of 400 and your percentage appear at once, along with accuracy and how many you left blank.",
      "Marking an older paper, or a test that does deduct marks? Change the “Negative marking” dropdown to 1 or 1/4 and the sums follow that scheme."
    ]
  },
  {
    "h2": "How ECAT scoring works now: +4 per correct, no negative marking",
    "paragraphs": [
      "ECAT is UET Lahore's entry test for engineering programmes in Punjab. There are 100 multiple-choice questions, each worth 4 marks, so 400 marks in total, and you get 100 minutes. Under the current UET rules there is no negative marking. A correct answer earns 4 marks. A wrong or blank answer earns 0. Your score is simply the number correct multiplied by 4. These rules were checked against UET's published ECAT information on 24 December 2026. Still check the notice for your session at ecat.uet.edu.pk, because UET sets the rules each year and older ECAT notices did deduct 1 mark for a wrong answer.",
      "Example: 70 correct, 20 wrong and 10 blank gives 70 × 4 = 280 out of 400, or 70%. Those 20 wrong answers cost you nothing beyond the marks they did not earn. That changes how you should sit the paper. Attempt every question, because a guess can add 4 marks and cannot take any away.",
      "For merit, ECAT is combined with your academic marks. In the Fall 2026 UET prospectus the aggregate was 33% ECAT, 50% FSc Part-I and 17% Matric. Confirm the formula for your year in UET's official admission notice, since it is set year by year. When academic marks are close, ECAT is often what separates two candidates."
    ]
  },
  {
    "h2": "Common uses",
    "paragraphs": [
      "Mostly, students use it to mark practice tests and past papers properly. Sit a full 100-question paper in the real 100 minutes, enter your correct and wrong counts, and you get the score out of 400 the way UET would work it out. Do that across several papers and you can see if preparation is moving, and which subjects keep losing you marks.",
      "The second use is straight after the real test, when the answer key starts circulating. Estimate your score before the official result, work out your aggregate, and set it against last year's closing merit for Electrical, Mechanical, Civil, Computer Science or the discipline you want."
    ]
  },
  {
    "h2": "Tips: attempt everything, watch accuracy",
    "paragraphs": [
      "With no negative marking, the rule is plain: answer every question. Blank and wrong both score zero, and even a blind guess might earn 4 marks. Preparing for medical admissions instead? Use the [MDCAT negative marking calculator](/tools/mdcat-negative-marking-calculator), which is set up for that paper.",
      "Keep an eye on accuracy as well as the total. The calculator shows both. Under 70% accuracy, guessing is carrying too much of your score, and more practice papers alone will not fix that. Go back to the textbook topics where you guess most. Speed counts too. One hundred questions in 100 minutes is a minute each, so practise with a timer and learn to leave a question that is eating your time. Mark your best guess and move on."
    ]
  },
  {
    "h2": "ECAT vs MDCAT marking: do not confuse them",
    "paragraphs": [
      "Students preparing for both engineering and medical admissions often mix the two schemes up, and then every practice score is wrong. ECAT: 100 questions, 4 marks per correct answer, no negative marking under current UET rules, 400 marks, 100 minutes. MDCAT: 180 questions, 1 mark per correct answer, no negative marking, 180 marks, 3 hours. Older guides give different rules for both, including a 200-question MDCAT and an ECAT with −1 per wrong answer, so check the year of anything you read.",
      "This page is pre-set for ECAT and its companion page is pre-set for MDCAT, so you do not mark a paper with the wrong scheme by accident. Check which test you are scoring before you trust the number. A score worked out with the wrong marking scheme can throw your whole preparation plan off."
    ]
  }
];

const FAQS = [
  {
    "q": "What is the ECAT marking scheme?",
    "a": "100 multiple-choice questions, +4 marks for a correct answer and 0 for a wrong or blank one, out of 400 in total. There is no negative marking under the current UET rules, and this calculator is pre-set to that scheme. Rules checked 24 December 2026."
  },
  {
    "q": "How many marks is the ECAT paper?",
    "a": "400 marks, from 100 questions at 4 marks each, in a 100-minute test. There is no separate pass mark for the test itself. Your score goes into the merit aggregate."
  },
  {
    "q": "Is there negative marking in ECAT?",
    "a": "Not under the current UET rules. Correct earns 4 marks, wrong or blank earns 0, so answer everything. Older ECAT notices did deduct 1 mark per wrong answer, which is why many preparation sites still say that. Check the current session's notice at ecat.uet.edu.pk."
  },
  {
    "q": "How is the UET merit aggregate calculated?",
    "a": "In the Fall 2026 UET prospectus it was 33% ECAT, 50% FSc Part-I and 17% Matric. UET sets the exact formula each year, so confirm it in the official admission notice before you rely on it."
  },
  {
    "q": "Can I use this calculator for tests that do deduct marks?",
    "a": "Yes. Change “Total questions”, “Marks per correct answer” and “Negative marking” to suit the test. Set negative marking to 1 for the old ECAT scheme, or 1/4 for a test like NUST NET."
  }
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(landingJsonLd({ slug: SLUG, name: NAME, description: DESCRIPTION, hub: "Education", category: "EducationalApplication", features: [
  "ECAT scheme: 100 questions, +4 correct, 0 wrong, 400 total",
  "Score, percentage and accuracy",
  "No negative marking in the current pattern",
  "Adjustable for tests that deduct marks"
], faqs: FAQS, dateModified: "2027-01-02", steps: SECTIONS[0].steps })) }} />
      <LandingShell slug={SLUG}
        category="Education"
        title={NAME}
        lead="Work out your UET ECAT score out of 400 using the current scheme: +4 for a correct answer, nothing deducted for a wrong one."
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
