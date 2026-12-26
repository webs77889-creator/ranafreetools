import LandingShell from "../../../components/LandingShell";
import { landingJsonLd } from "../../../lib/landing";
import LoanCalculatorTool from "../../../components/tools/LoanCalculator";

const SLUG = "emi-calculator";
const NAME = "EMI Calculator";
const DESCRIPTION =
  "EMI calculator — find your equated monthly instalment, total interest and total repayment for home, car or personal loans. Free, instant, no sign-up.";

export const metadata = {
  title: { absolute: "EMI Calculator — Monthly Loan Payment, Free Online" },
  description: DESCRIPTION,
  alternates: { canonical: `/tools/${SLUG}`, languages: { en: `https://www.ranafreetools.online/tools/${SLUG}` } },
  openGraph: { title: "EMI Calculator — Monthly Loan Payment, Free Online", description: DESCRIPTION, type: "website", images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "RanaFreeTools — Best Free Online Tools for Everyday Tasks" }], url: `/tools/${SLUG}` },
  twitter: { card: "summary_large_image", images: ["/og-image.jpg"], title: "EMI Calculator — Monthly Loan Payment, Free Online", description: DESCRIPTION },
};

const SECTIONS = [
  {
    h2: "How to calculate your EMI",
    steps: [
      "Enter the loan amount — 500,000 for a personal loan, say, or 5,000,000 for a home loan.",
      "Enter the annual interest rate the bank quoted you, for example 12%.",
      "Enter the term in years, for example 5.",
      "Your EMI (equated monthly instalment) appears instantly, together with the total interest and the total repayment.",
      "Change any number — a shorter term, a lower rate, a smaller loan — and watch the monthly loan payment update in real time.",
    ],
  },
  {
    h2: "How EMI works, and the formula behind it",
    paragraphs: [
      "Every loan raises three questions: what leaves your account each month, how much of that is interest, and what the borrowing costs altogether. On a fixed-rate loan the monthly payment never changes, but its ingredients do. Early instalments are mostly interest, because the balance you owe is still large; later ones are mostly principal, as that balance shrinks. The bank collects its profit first — which is precisely why extra payments early in the term save so much.",
      "The formula is: monthly payment = P × r × (1+r)^n ÷ ((1+r)^n − 1), where P is the loan amount, r is the monthly interest rate (the annual rate divided by 12), and n is the number of monthly payments. Worked example: borrow 1,000,000 at 14% per year for 10 years. The monthly rate is about 1.17% and there are 120 payments, giving an EMI of about 15,527 a month. Across those 120 months you hand back roughly 1,863,197 in total, so the interest alone comes to about 863,197 — nearly as much as the amount borrowed. That is the lesson the numbers teach: the term matters as much as the rate, and a smaller monthly payment is not a cheaper loan.",
    ],
  },
  {
    h2: "Common uses: home, car and personal loans",
    paragraphs: [
      "Home loans are the biggest use. Before committing to 15 or 20 years of payments, an EMI calculator shows exactly what each month will cost — and how much extra a single percentage point on the rate adds across the whole term. Car loans and personal loans follow the same maths on a shorter scale: a 3-year car loan and a 5-year car loan can differ by tens of thousands in total interest even when their monthly payments look close.",
      "It is also the honest way to compare bank offers. Two quotes of 12% and 13% sound almost identical, yet on a 5,000,000 home loan over 20 years the gap runs to hundreds of thousands of rupees. And it answers the affordability question directly: as a rule of thumb, keep your combined EMIs under 30–40% of your monthly income, so one bad month does not break the budget.",
    ],
  },
  {
    h2: "EMI vs flat-rate interest: the trap to watch",
    paragraphs: [
      "Not every loan charges interest the EMI way. Some car and personal loans in Pakistan use flat-rate interest, where the bank applies the quoted rate to the full original amount for the entire term — even though you are paying the balance down every month. On a 1,000,000 loan at 14% flat for 10 years, the interest is 14% × 10 × 1,000,000 = 1,400,000. Compare that with the roughly 863,197 of total interest on the same loan charged the EMI, or reducing-balance, way.",
      "Two loans quoting the identical rate can therefore cost wildly different amounts. Before comparing offers, always ask whether the rate is flat or reducing-balance. This calculator uses the reducing-balance EMI formula, which is how most bank home and personal loans in Pakistan are charged — but confirm the method with your lender in writing, because the method matters more than the rate.",
    ],
  },
  {
    h2: "How extra payments cut your loan short",
    paragraphs: [
      "Early instalments being mostly interest has a flip side: extra money paid early saves a disproportionate amount, because every extra rupee in year one removes years of interest that would have been charged on it. Return to the example above — 1,000,000 at 14% over 10 years, EMI about 15,527, total interest about 863,197.",
      "Add just 1,000 a month, paying 16,527 instead of 15,527, and the loan clears in 106 months (8 years 10 months) instead of 120; total interest falls to about 743,914, a saving of roughly 119,283. Add 2,000 a month and it clears in 95 months (7 years 11 months), with interest near 655,474 — about 207,723 saved. Even one extra EMI each year, thirteen payments instead of twelve, finishes the loan in 104 months (8 years 8 months) and saves around 132,081.",
      "The pattern holds at any loan size: extra money goes straight to principal, the balance falls faster, and every later month charges less interest. The earlier you start, the larger the saving — an extra payment in the first year is worth far more than the same payment in the last. Before paying extra, ask whether your bank charges a prepayment fee, and whether extra payments shorten the tenure or merely lower the EMI; shortening the tenure saves more.",
    ],
  },
  {
    h2: "Tips before you sign",
    paragraphs: [
      "A shorter term is almost always cheaper overall, even though the monthly payment is higher. On a 500,000 loan at 12%, five years costs about 167,000 in interest while ten years costs about 361,000 — more than double for the same borrowing. If the higher EMI fits your income, take the shorter term. Then read the fine print: processing fees, insurance and prepayment charges sit outside the EMI, and a bank quoting a low rate with heavy fees can end up dearer than one with a slightly higher rate and no fees.",
      "Treat the figures here as estimates, not a loan offer. Your real EMI depends on the bank's final rate, the exact tenure and your credit profile. Before signing anything, get the final EMI, the total repayment and every extra charge confirmed by the lender in writing.",
    ],
  },
];

const FAQS = [
  { q: "What is EMI?", a: "EMI is the Equated Monthly Instalment — the fixed amount you pay the bank every month until the loan is fully repaid. Each payment covers the month's interest plus a slice of the loan amount, so the balance shrinks a little with every instalment." },
  { q: "How is EMI calculated?", a: "With the formula EMI = P × r × (1+r)^n ÷ ((1+r)^n − 1), where P is the loan amount, r is the monthly interest rate (annual rate ÷ 12), and n is the number of monthly payments. This calculator does the maths instantly — enter the amount, rate and years." },
  { q: "Does my EMI change during the loan?", a: "On a fixed-rate loan, no: the EMI stays the same for the whole term. On a floating-rate loan the bank can move the rate, and your EMI or your tenure moves with it. Ask which type you are being offered before you sign." },
  { q: "What happens if I pay extra (prepayment)?", a: "Extra payments reduce the principal, so interest on every future month falls. Even one extra payment a year can cut months off a home loan and save a large amount of interest. Check first whether your bank charges a prepayment fee — many do not, but some do." },
  { q: "How much EMI can I afford?", a: "As a rule of thumb, keep all your EMIs combined under 30–40% of your monthly take-home income. Beyond that, one emergency — a medical bill, a gap between jobs — can make the payments unmanageable. Test the EMI against your income here before you borrow." },
  { q: "Can I use this EMI calculator for a car loan?", a: "Yes. A car loan EMI works exactly like any other loan EMI: enter the loan amount, the annual interest rate and the tenure in years, and you get the monthly EMI, total interest and total repayment. The same calculation covers a vehicle loan, a home loan or a personal loan." },
  { q: "What is the difference between EMI and total repayment?", a: "The EMI is the single fixed payment you make each month; the total repayment is every EMI added together across the whole term — the loan amount plus all the interest. On the 1,000,000 example at 14% over 10 years, the EMI is about 15,527 while the total repayment is about 1,863,197. Banks advertise the EMI because it looks small; the total repayment is the number that tells you what the loan really costs." },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(landingJsonLd({ slug: SLUG, name: NAME, description: DESCRIPTION, hub: "Finance", category: "FinanceApplication", features: ["Monthly payment (EMI)", "Total interest and total repayment", "Works for home, car and personal loans", "Estimate only — not a bank offer"], faqs: FAQS, dateModified: "2026-12-20", steps: SECTIONS[0].steps })) }} />
      <LandingShell slug={SLUG}
        category="Finance"
        title={NAME}
        lead="Find your monthly loan payment in seconds — EMI, total interest and total repayment for home, car or personal loans. Free."
        mainTool={{ slug: "loan-calculator", name: "Loan Calculator" }}
        sections={SECTIONS}
        faqs={FAQS}
        related={["loan-calculator", "compound-interest-calculator", "percentage-calculator"]}
        relatedPages={[]}
        author
      >
        <LoanCalculatorTool defaultAmount={500000} defaultRate={12} defaultYears={5} />
      </LandingShell>
    </>
  );
}
