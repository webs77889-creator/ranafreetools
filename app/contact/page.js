import BreadcrumbJsonLd from "../../components/BreadcrumbJsonLd";
import { CONTACT_EMAIL, CONTACT_PHONE, CONTACT_PHONE_TEL, CONTACT_WHATSAPP } from "../../site.config";

export const metadata = { title: { absolute: "Contact RanaFreeTools — Help, Ideas & Bug Reports" }, description: "Contact RanaFreeTools to suggest a tool, report a problem or ask a question. Email digitalmarketingskills46@gmail.com and get a reply within 24–48 hours.", alternates: { canonical: "/contact", languages: { en: "https://www.ranafreetools.online/contact" } }, openGraph: { title: "Contact RanaFreeTools — Help, Ideas & Bug Reports", description: "Contact RanaFreeTools to suggest a tool, report a problem or ask a question. Email digitalmarketingskills46@gmail.com and get a reply within 24–48 hours.", type: "website", url: "/contact", images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "RanaFreeTools — Best Free Online Tools for Everyday Tasks" }] }, twitter: { card: "summary_large_image", title: "Contact RanaFreeTools — Help, Ideas & Bug Reports", description: "Contact RanaFreeTools to suggest a tool, report a problem or ask a question. Email digitalmarketingskills46@gmail.com and get a reply within 24–48 hours.", images: ["/og-image.jpg"] } };

export default function Page({ searchParams }) {
  const sent = searchParams && searchParams.sent === "1";
  return (
    <>
      <BreadcrumbJsonLd crumbs={[{ name: "Home", path: "/" }, { name: "Contact Us", path: "/contact" }]} />
      <h1>Contact RanaFreeTools</h1>
      <p>A tool idea, a result that looks wrong, a question about what a number means, or a business enquiry — this is the page for all of it. Write by email, call, or send a WhatsApp message. Every message is read by a real person, and anything that needs an answer gets one.</p>
      <p><b>Email:</b> <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></p>
      <p><b>Phone / WhatsApp:</b> <a href={`tel:${CONTACT_PHONE_TEL}`}>{CONTACT_PHONE}</a> · <a href={CONTACT_WHATSAPP} target="_blank" rel="noopener">Chat on WhatsApp</a></p>

      <h2>Write to us here</h2>
      {sent && (
        <p className="form-success">Thank you — your message is on its way. We usually reply within 24–48 hours, so keep an eye on your inbox.</p>
      )}
      <form className="contact-form" method="POST" action={`https://formsubmit.co/${CONTACT_EMAIL}`}>
        <input type="hidden" name="_subject" value="New message from RanaFreeTools contact form" />
        <input type="hidden" name="_template" value="table" />
        <input type="hidden" name="_captcha" value="false" />
        <input type="hidden" name="_next" value="https://www.ranafreetools.online/contact?sent=1" />
        <input type="text" name="_honey" style={{ display: "none" }} tabIndex="-1" autoComplete="off" />
        <label htmlFor="cf-name">Your name</label>
        <input id="cf-name" type="text" name="name" required placeholder="e.g. Ahmed Khan" />
        <label htmlFor="cf-email">Your email</label>
        <input id="cf-email" type="email" name="email" required placeholder="you@example.com" />
        <label htmlFor="cf-topic">Topic</label>
        <select id="cf-topic" name="topic">
          <option>Suggest a tool</option>
          <option>Report an issue</option>
          <option>Ask a question</option>
          <option>Business enquiry</option>
          <option>Other</option>
        </select>
        <label htmlFor="cf-message">Your message</label>
        <textarea id="cf-message" name="message" required placeholder="Tell us what you need — the tool name and your values help a lot..." />
        <button className="btn" type="submit">Send message</button>
        <p className="form-note">Your message is emailed straight to us — no account or sign-up needed. Please never send passwords, CNIC numbers or bank details.</p>
      </form>

      <h2>What would you like to talk about?</h2>

      <h3>Suggest a new tool</h3>
      <p>Is there a small job you do again and again that deserves its own free tool? Tell us what it should calculate or convert, and who would use it. The strongest requests describe a real moment: a student working out a fee instalment, a shopkeeper checking profit on a sale, a teacher preparing a marks sheet. New tools are added from reader suggestions, and ideas that solve an everyday problem for many people are built first. Even a rough description helps — you do not need to know any formulas.</p>

      <h3>Report a problem</h3>
      <p>If a result looks wrong or a button does nothing, we want to hear about it. The details that make a fix fast are the tool name, the values you entered, the answer you expected, and the phone or computer and browser you were using. For example: &ldquo;BMI Calculator, height 175 cm, weight 70 kg, the result looked wrong on my Infinix phone in Chrome.&rdquo; That one sentence gives us everything needed to repeat the problem. A screenshot is welcome too, but it is not required.</p>

      <h3>Ask how something works</h3>
      <p>Not sure which option to pick, or what your result actually means? Ask away. Readers often ask about units — marla and kanal in the Area Calculator, for instance — about choosing the right size in the Passport Photo Maker, or about why two calculators give slightly different answers for the same numbers. When a question is likely to help other visitors as well, the answer may be added to that tool&rsquo;s FAQ section so the next person finds it instantly.</p>

      <h3>Business enquiries</h3>
      <p>Thinking about a partnership, advertising on the site, or featuring one of our tools on your website or channel? Send a short note describing what you have in mind, who your audience is, and what you are proposing. Business messages go to the same email address as everything else, and we reply within two working days.</p>

      <h2>When will you hear back?</h2>
      <p>Most replies go out within 24–48 hours. A message sent over the weekend can take a little longer, because RanaFreeTools is run by one person rather than a support team working in shifts. If your matter is genuinely urgent — a tool giving wrong results the night before an exam or an application deadline — say so in the subject line, and it will be looked at first.</p>

      <h2>A quick word on privacy</h2>
      <p>Please do not email passwords, CNIC numbers, bank details or other sensitive personal information, and be suspicious of anyone who asks for them in our name — we never will. To check a tool problem, the values you typed are plenty: a height, a loan amount, a short piece of text. Nothing that identifies you is needed, and your message is used only to answer you.</p>
    </>
  );
}
