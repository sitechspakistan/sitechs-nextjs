"use client";

import useRevealOnScroll from "../../hooks/useRevealOnScroll";
import { upworkProfile, upworkReviews } from "../../../data/home";
import Arrow from "../Arrow";

function Stars() {
  return (
    <span className="tm-stars" role="img" aria-label="Rated 5.0 out of 5">
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} aria-hidden="true" viewBox="0 0 20 20" style={{ "--star": i }}>
          <path d="M10 1.6l2.5 5.3 5.7.7-4.2 4 1.1 5.7-5.1-2.8-5.1 2.8L6 11.6l-4.2-4 5.7-.7z" />
        </svg>
      ))}
    </span>
  );
}

// Feeds the cursor position to the card's CSS spotlight.
const onSpotlight = (e) => {
  const box = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--spot-x", `${e.clientX - box.left}px`);
  e.currentTarget.style.setProperty("--spot-y", `${e.clientY - box.top}px`);
};

export default function Testimonials() {
  const [headRef, headRevealed] = useRevealOnScroll();
  const [gridRef, gridRevealed] = useRevealOnScroll();

  return (
    <section className="testimonials-section theme-light">
      <div className="testimonials-section__inner">
        <div ref={headRef} className={`testimonials-header reveal${headRevealed ? " is-visible" : ""}`}>
          <div>
            <div className="eyebrow">Client voices</div>
            <h2 className="testimonials-title">
              Don&rsquo;t take <span className="accent-italic">our&nbsp;word</span> for it.
            </h2>
          </div>
          <a className="testimonials-link" href={upworkProfile.href} target="_blank" rel="noopener noreferrer">
            Read the reviews on Upwork <Arrow />
          </a>
        </div>

        <div ref={gridRef} className={`tm-grid${gridRevealed ? " is-visible" : ""}`}>
          <div className="tm-card tm-score" onPointerMove={onSpotlight}>
            <div className="tm-score__value">{upworkProfile.rating}</div>
            <Stars />
            <p className="tm-score__caption">Average across {upworkProfile.ratings} client ratings on Upwork</p>
            <dl className="tm-facts">
              {upworkProfile.facts.map((fact) => (
                <div key={fact.label}>
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>
            <p className="tm-score__source">{upworkProfile.owner}</p>
          </div>

          {upworkReviews.map((review) => (
            <figure className="tm-card tm-review" key={review.project} onPointerMove={onSpotlight}>
              <div className="tm-review__top">
                <Stars />
                <span className="tm-review__badge">via Upwork</span>
              </div>
              <blockquote>&ldquo;{review.text}&rdquo;</blockquote>
              <figcaption>
                <span className="tm-review__project">{review.project}</span>
                <span className="tm-review__date">{review.date}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
