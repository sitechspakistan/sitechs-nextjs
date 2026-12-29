import { rating, reviewsFor } from "../../../data/reviews";
import "../../../styles/reviews.css";

function Stars() {
  return (
    <span className="reviews__stars" aria-hidden="true">
      {[1, 2, 3, 4, 5].map((n) => (
        <svg key={n} viewBox="0 0 20 20">
          <path d="M10 1.6l2.5 5.3 5.7.7-4.2 4 1.1 5.7-5.1-2.8-5.1 2.8L6 11.6l-4.2-4 5.7-.7z" />
        </svg>
      ))}
    </span>
  );
}

// Client reviews, used on every main page. `lead` names the project whose
// review is shown large (see data/reviews.js).
export default function Reviews({ lead }) {
  return (
    <section className="reviews theme-light">
      <div className="reviews__inner">
        <header className="reviews__header">
          <h2>What clients say about working with us</h2>
          <p className="reviews__rating">
            <strong>{rating.score}</strong>
            <span>
              <Stars />
              Average from {rating.count} client ratings
            </span>
          </p>
        </header>
        <div className="reviews__grid">
          {reviewsFor(lead).map((review) => (
            <figure key={review.project}>
              <blockquote>
                <span>{review.text}</span>
              </blockquote>
              <figcaption>
                <strong>{review.project}</strong>
                <span>Client, {review.year}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
