"use client";
import { useState, useEffect } from "react";
import { CONTACT_EMAIL, SITE_URL } from "../site.config";

// "Rate this tool" — real user ratings. The form posts to the same FormSubmit
// endpoint as the contact page; the rating arrives by email and is published
// on the page (and in the schema) only after Rana approves it. Nothing here
// is stored automatically and no rating is invented.
export default function RateTool({ slug, toolName }) {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [name, setName] = useState("");
  const [review, setReview] = useState("");
  const [error, setError] = useState("");
  const [thanks, setThanks] = useState(false);
  const [saved, setSaved] = useState(0);

  useEffect(() => {
    try {
      const prev = Number(localStorage.getItem(`rft-rated-${slug}`) || 0);
      if (prev >= 1 && prev <= 5) {
        setSaved(prev);
        setRating(prev);
      }
      if (window.location.search.includes("rated=1")) setThanks(true);
    } catch (e) {
      /* storage unavailable — the form still works */
    }
  }, [slug]);

  function onSubmit(e) {
    if (rating === 0) {
      e.preventDefault();
      setError("Please pick a star rating first.");
      return;
    }
    try {
      localStorage.setItem(`rft-rated-${slug}`, String(rating));
    } catch (err) {
      /* ignore */
    }
  }

  const shown = hover || rating;

  return (
    <section>
      <h2>Rate this tool</h2>
      {thanks ? (
        <p className="form-success">Thank you — your rating was sent. Reviews appear on this page after approval.</p>
      ) : (
        <form className="contact-form" method="POST" action={`https://formsubmit.co/${CONTACT_EMAIL}`} onSubmit={onSubmit}>
          <input type="hidden" name="_subject" value={`New tool rating: ${toolName}`} />
          <input type="hidden" name="_template" value="table" />
          <input type="hidden" name="_captcha" value="false" />
          <input type="hidden" name="_next" value={`${SITE_URL}/tools/${slug}?rated=1`} />
          <input type="text" name="_honey" style={{ display: "none" }} tabIndex="-1" autoComplete="off" />
          <input type="hidden" name="tool" value={slug} />
          <input type="hidden" name="tool_name" value={toolName} />
          <input type="hidden" name="rating" value={rating} />
          <p>How do you rate the {toolName}?</p>
          <p role="radiogroup" aria-label="Star rating">
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                key={n}
                type="button"
                aria-label={`Rate ${n} star${n > 1 ? "s" : ""}`}
                onClick={() => {
                  setRating(n);
                  setError("");
                }}
                onMouseEnter={() => setHover(n)}
                onMouseLeave={() => setHover(0)}
                style={{ fontSize: 30, lineHeight: 1, padding: "2px 4px", background: "none", border: "none", cursor: "pointer", color: n <= shown ? "#f59e0b" : "#cbd5e1" }}
              >
                {n <= shown ? "★" : "☆"}
              </button>
            ))}
          </p>
          {saved > 0 && <p className="muted">You rated this tool {saved} star{saved > 1 ? "s" : ""} before — you can change it and send again.</p>}
          {error && <p style={{ color: "#dc2626", fontWeight: 600 }}>{error}</p>}
          <label htmlFor={`rt-name-${slug}`}>Your name (optional)</label>
          <input id={`rt-name-${slug}`} type="text" name="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" />
          <label htmlFor={`rt-review-${slug}`}>Your review (optional)</label>
          <textarea id={`rt-review-${slug}`} name="review" value={review} onChange={(e) => setReview(e.target.value)} placeholder="What did you use it for? Was it helpful?" />
          <button type="submit" className="btn">Send rating</button>
          <p className="form-note">Your rating is sent to us for review. Only approved, real reviews appear on this page.</p>
        </form>
      )}
    </section>
  );
}
