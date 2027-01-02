import LandingShell from "../../../components/LandingShell";
import { landingJsonLd } from "../../../lib/landing";
import LoanCalculatorTool from "../../../components/tools/LoanCalculator";

const SLUG = "emi-calculator";
const NAME = "EMI Calculator";
const DESCRIPTION =
  "Use this emi calculator to work out your monthly instalment, total interest and total repayment on a home, car or personal loan. Free, no sign-up.";

export const metadata = {
  title: { absolute: "EMI Calculator — Monthly Loan Payment, Free Online" },
  description: DESCRIPTION,
  alternates: { canonical: `/tools/${SLUG}`, languages: { en: `https://www.ranafreetools.online/tools/${SLUG}` } },
  openGraph: { title: "EMI Calculator — Monthly Loan Payment, Free Online", description: DESCRIPTION, type: "website", images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "RanaFreeTools — Best Free Online Tools for Everyday Tasks" }], url: `/tools/${SLUG}` },
  twitter: { card: "summary_large_image", images: ["/og-image.jpg"], title: "EMI Calculator — Monthly Loan Payment, Free Online", description: DESCRIPTION },
};

const SECTIONS = [
  {
    "h2": "How to calculate your EMI",
    "steps": [
      "Type in how much you want to borrow. That might be 500,000 for a personal loan or 5,000,000 for a house.",
      "Add the annual interest rate the bank quoted, such as 12%.",
      "Add the term in years, for example 5.",
      "The EMI, meaning equated monthly instalment, shows up straight away with the total interest and total repayment.",
      "Try a different term, rate or amount and the monthly loan payment updates as you type."
    ]
  },
  {
    "h2": "How EMI works, and the formula behind it",
    "paragraphs": [
      "Three numbers decide whether a loan suits you: the payment each month, how much of it is interest, and the full cost by the end. With a fixed rate the payment stays level, but what it is made of changes. At the start most of it is interest because you still owe nearly everything. Near the end most of it repays the loan itself. That is why paying extra early saves more than paying extra late.",
      "The formula is monthly payment = P × r × (1+r)^n ÷ ((1+r)^n − 1). P is the amount borrowed, r is the monthly rate (annual rate divided by 12), and n is the number of monthly payments. Say you borrow 1,000,000 at 14% a year for 10 years. That is 120 payments at a monthly rate of about 1.17%, and the EMI comes to about 15,527. Over the full term you repay roughly 1,863,197, so interest takes about 863,197 of it. The monthly figure looks manageable. The total tells the real story, and a longer term is not a cheaper loan just because each month feels lighter."
    ]
  },
  {
    "h2": "Common uses: home, car and personal loans",
    "paragraphs": [
      "House loans are the usual reason people open an emi calculator. Before signing up for 15 or 20 years of payments, you can see what one percentage point on the rate does over the whole term. Cars and personal loans use the same maths over fewer years. A car loan over 3 years and the same loan over 5 years can sit close together month to month yet end tens of thousands apart in interest.",
      "Comparing two bank quotes is the other good use. On a 5,000,000 home loan over 20 years, 12% against 13% sounds like a small gap, but the difference over the term runs into hundreds of thousands of rupees. For affordability, a rough rule is to keep all your EMIs together under 30–40% of monthly take-home pay. Past that, one bad month can put the whole budget under strain."
    ]
  },
  {
    "h2": "EMI vs flat-rate interest: the trap to watch",
    "paragraphs": [
      "Some car and personal loans in Pakistan are not charged this way at all. They use flat-rate interest, where the rate is applied to the full amount you borrowed for the whole term, even though your balance drops every month. Take 1,000,000 at 14% flat for 10 years. Interest is 14% × 10 × 1,000,000, which is 1,400,000. The same loan on a reducing balance, the way this calculator works, costs about 863,197 in interest.",
      "So two loans can quote the same 14% and still cost very different amounts. Always ask the lender one direct question: is this rate flat or reducing-balance? Most bank home and personal loans in Pakistan use reducing balance, but get the method confirmed in writing. It matters more than a small difference in the rate."
    ]
  },
  {
    "h2": "How extra payments cut your loan short",
    "paragraphs": [
      "Because early instalments carry so much interest, extra money paid early does outsized work. It cuts the balance, and every later month then charges interest on a smaller amount. Use the earlier example again: 1,000,000 at 14% over 10 years, EMI about 15,527, total interest about 863,197.",
      "Add 1,000 a month and pay 16,527 instead. The loan ends in 106 months, which is 8 years 10 months, and interest falls to about 743,914. You save roughly 119,283. Add 2,000 a month and it ends in 95 months (7 years 11 months), with interest near 655,474, a saving of about 207,723. One extra EMI a year, thirteen payments instead of twelve, finishes it in 104 months (8 years 8 months) and saves around 132,081.",
      "The same pattern holds for a small loan or a large one. Extra money goes to principal, the balance falls faster, and interest shrinks from then on. A payment in year one is worth much more than the same payment in the last year. Before you start, ask about prepayment fees, and ask for extra payments to shorten the tenure rather than lower the EMI. Shortening the tenure saves more."
    ]
  },
  {
    "h2": "Tips before you sign",
    "paragraphs": [
      "A shorter term usually costs less overall, even with a higher monthly payment. Borrow 500,000 at 12% and five years costs about 167,000 in interest. Stretch it to ten years and interest is about 361,000, more than double for the same money. If the higher EMI fits your income, the shorter term is normally the better buy. Then check the charges that sit outside the EMI: processing fees, insurance and prepayment charges. A low rate with heavy fees can cost more than a slightly higher rate with none.",
      "Treat these figures as estimates for planning, not as a loan offer. Your actual EMI depends on the bank's final rate, the exact tenure and your credit profile. Before signing, get the final EMI, total repayment and every extra charge from the lender in writing."
    ]
  }
];

const FAQS = [
  {
    "q": "What is EMI?",
    "a": "EMI is short for Equated Monthly Instalment. It is the fixed amount you pay each month until the loan is cleared. Part of it covers that month's interest and part repays the amount borrowed, so what you owe drops a little every month."
  },
  {
    "q": "How is EMI calculated?",
    "a": "With EMI = P × r × (1+r)^n ÷ ((1+r)^n − 1). P is the loan amount, r is the monthly interest rate (annual rate ÷ 12), and n is the number of monthly payments. Enter amount, rate and years here and the calculator does that sum for you."
  },
  {
    "q": "Does my EMI change during the loan?",
    "a": "Not on a fixed-rate loan. The EMI stays the same from the first month to the last. On a floating-rate loan the bank can move the rate, and then either your EMI or your tenure changes with it. Ask which type you are being offered."
  },
  {
    "q": "What happens if I pay extra (prepayment)?",
    "a": "Extra money reduces the principal, so interest in every following month is lower. Even one extra payment a year can take months off a home loan. Check for a prepayment fee first. Many banks charge none, but some do."
  },
  {
    "q": "How much EMI can I afford?",
    "a": "Keep all your EMIs together under about 30–40% of your monthly take-home income. Above that, an emergency such as a medical bill or a gap between jobs can make payments hard to meet. Test the figure against your income here before you borrow."
  },
  {
    "q": "Can I use this EMI calculator for a car loan?",
    "a": "Yes. A car loan EMI is worked out the same way as any other. Enter the amount, annual interest rate and tenure in years, and you get the monthly EMI, total interest and total repayment. Home and personal loans work the same way."
  },
  {
    "q": "What is the difference between EMI and total repayment?",
    "a": "The EMI is one month's payment. Total repayment is every EMI added together, so the loan amount plus all the interest. On 1,000,000 at 14% over 10 years the EMI is about 15,527 and total repayment is about 1,863,197. Banks quote the EMI because it looks small. Total repayment shows what the loan really costs."
  }
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(landingJsonLd({ slug: SLUG, name: NAME, description: DESCRIPTION, hub: "Finance", category: "FinanceApplication", features: [
  "Monthly instalment (EMI)",
  "Total interest and total repayment",
  "For home, car and personal loans",
  "An estimate, not a bank offer"
], faqs: FAQS, dateModified: "2027-01-02", steps: SECTIONS[0].steps })) }} />
      <LandingShell slug={SLUG}
        category="Finance"
        title={NAME}
        lead="Enter the loan amount, rate and years to see your monthly payment, total interest and total repayment for a home, car or personal loan."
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
