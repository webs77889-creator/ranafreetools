import Link from "next/link";

export const metadata = { title: { absolute: "Page Not Found | RanaFreeTools" }, description: "This page does not exist on RanaFreeTools. Browse the free online tools instead.", alternates: { canonical: "/tools", languages: { en: "https://www.ranafreetools.online/tools" } }, robots: { index: false, follow: true } };

export default function NotFound() {
  return (
    <>
      <p className="eyebrow">RanaFreeTools · 404</p>
      <h1>Page not found</h1>
      <p className="lead">This page does not exist, or it may have moved. Try one of the free tools below instead.</p>
      <p>
        <Link href="/" className="btn">Go to Homepage</Link>{" "}
        <Link href="/tools" className="btn outline">Browse All Free Tools</Link>
      </p>
      <h2>Popular free tools</h2>
      <ul>
        <li><Link href="/tools/word-counter">Word Counter</Link> — count words, characters and reading time</li>
        <li><Link href="/tools/bmi-calculator">BMI Calculator</Link> — check your BMI and healthy weight range</li>
        <li><Link href="/tools/loan-calculator">Loan Calculator</Link> — EMI, total interest and repayment</li>
        <li><Link href="/tools/image-resizer">Image Resizer &amp; Compressor</Link> — resize, compress and make passport photos</li>
        <li><Link href="/tools/youtube-thumbnail-downloader">YouTube Thumbnail Downloader</Link> — download thumbnails in HD</li>
        <li><Link href="/tools/mathkit">MathKit</Link> — scientific calculator, GCD, LCM and more</li>
      </ul>
    </>
  );
}
