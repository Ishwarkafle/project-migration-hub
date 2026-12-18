import { Link } from "@tanstack/react-router";
import { useRef } from "react";
import { customerReviews, reviewSummary } from "@/lib/customer-reviews";

function StarRating({ rating }: { rating: number }) {
  return (
    <span className="review-card__stars" role="img" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, index) => (
        <span key={index} className={index < rating ? "is-filled" : ""} aria-hidden="true">★</span>
      ))}
    </span>
  );
}

export function ReviewsSection() {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollReviews = (direction: "previous" | "next") => {
    const track = trackRef.current;
    if (!track) return;
    const distance = track.clientWidth * 0.86;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollBy({
      left: direction === "next" ? distance : -distance,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  };

  return (
    <section className="reviews-section on-dark" id="reviews" aria-labelledby="reviews-title">
      <div className="container reviews-section__heading">
        <div>
          <p className="eyebrow">CUSTOMER REVIEWS · TORONTO &amp; THE GTA</p>
          <h2 className="display" id="reviews-title">Real cars.<br /><span>Real experiences.</span></h2>
        </div>
        <div className="reviews-summary" aria-label={`${reviewSummary.average} out of 5 from ${reviewSummary.count} customer reviews`}>
          <p className="reviews-summary__score">{reviewSummary.average}<span>/ 5</span></p>
          <p className="reviews-summary__label">Average rating<br />from {reviewSummary.count} customer reviews</p>
        </div>
      </div>

      <div className="container reviews-section__toolbar">
        <p>From driveway clean-outs to accident-damaged vehicles, local drivers share how it went.</p>
        <div className="reviews-section__controls" aria-label="Review carousel controls">
          <button type="button" onClick={() => scrollReviews("previous")} aria-label="Previous reviews">
            <span className="icon icon--left" aria-hidden="true"></span>
          </button>
          <button type="button" onClick={() => scrollReviews("next")} aria-label="Next reviews">
            <span className="icon icon--right" aria-hidden="true"></span>
          </button>
        </div>
      </div>

      <div className="container reviews-section__viewport">
        <div className="reviews-track" ref={trackRef} tabIndex={0} role="region" aria-label="Customer reviews. Scroll horizontally for more.">
          {customerReviews.map((review, index) => (
            <article className="review-card" key={review.name}>
              <div className="review-card__top">
                <StarRating rating={review.rating} />
                <span className="review-card__number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              </div>
              <blockquote>
                <p>“{review.quote}”</p>
              </blockquote>
              <footer className="review-card__footer">
                <span className="review-card__avatar" aria-hidden="true">
                  {review.name.split(" ").map((part) => part.charAt(0)).join("")}
                </span>
                <div>
                  <cite>{review.name}</cite>
                  <p>{review.location}</p>
                  <span className="review-card__service">{review.service}</span>
                </div>
              </footer>
            </article>
          ))}
        </div>
      </div>

      <div className="container reviews-section__footer">
        <p><span aria-hidden="true">↔</span> Swipe, scroll or use the arrows to read all {reviewSummary.count} reviews.</p>
        <Link to="/quote" className="btn btn--accent">Get an offer for your car <span className="icon icon--ne" aria-hidden="true"></span></Link>
      </div>
    </section>
  );
}
