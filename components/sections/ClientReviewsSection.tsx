"use client";

import { useEffect, useState } from "react";
import "./reviews.css";

const REVIEWS = [
  {
    id: 1,
    quote:
      "\u201cA.H.M. Group made acquiring our residence effortless. Their advisors listened carefully to what we needed, navigated every negotiation with clarity, and guided us seamlessly from the first private tour to closing.\u201d",
    author: "SARAH M.",
    image: "/assets/building-development/portrait-03.jpg",
    alt: "Client consulting with A.H.M. Group advisor",
  },
  {
    id: 2,
    quote:
      "\u201cRarely do you find a real estate team with this level of architectural taste and market discipline. They introduced us to an off-market residence that matched every detail of how our family lives.\u201d",
    author: "DANIEL K.",
    image: "/assets/building-development/portrait-04.jpg",
    alt: "Modern residential client walkthrough",
  },
  {
    id: 3,
    quote:
      "\u201cFrom commercial portfolio advisory to final handover, A.H.M. Group delivered transparent insights and genuine care. Every milestone felt calm, structured, and completely tailored to our goals.\u201d",
    author: "NADIA R.",
    image: "/assets/building-development/portrait-05.jpg",
    alt: "A.H.M. Group property advisory meeting",
  },
  {
    id: 4,
    quote:
      "\u201cTheir attention to craftsmanship and long-term neighborhood value set them apart immediately. We felt supported at every turn and couldn\u2019t be happier with the home we secured.\u201d",
    author: "TARIQ H.",
    image: "/assets/building-development/portrait-06.jpg",
    alt: "Clients reviewing architectural floor plans",
  },
  {
    id: 5,
    quote:
      "\u201cWorking with A.H.M. Group transformed what is usually a stressful process into an inspiring experience. Patient, responsive, and deeply knowledgeable \u2014 I recommend them without hesitation.\u201d",
    author: "ANDREW L.",
    image: "/assets/images/identity/chevron-1.jpg",
    alt: "Client standing along classic architectural street",
  },
] as const;

export function ClientReviewsSection() {
  const [activeIndex, setActiveIndex] = useState(4);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % REVIEWS.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [activeIndex]);

  const current = REVIEWS[activeIndex];

  return (
    <section id="reviews-section" className="reviews-section" aria-labelledby="reviews-heading">
      <div className="container">
        <div className="reviews-header">
          <span className="reviews-eyebrow">CLIENT STORIES &middot; VERIFIED REVIEWS</span>
          <h2 id="reviews-heading" className="reviews-heading">
            Trusted by <span className="reviews-heading-muted">our clients.</span>
          </h2>
        </div>

        <div className="reviews-grid">
          <div className="reviews-media">
            {REVIEWS.map((review, idx) => (
              <img
                key={review.id}
                src={review.image}
                alt={review.alt}
                width={800}
                height={620}
                loading="lazy"
                decoding="async"
                className={idx === activeIndex ? "is-active" : undefined}
              />
            ))}
          </div>

          <div className="reviews-content">
            <div className="reviews-topbar">
              <div className="reviews-dots" role="tablist" aria-label="Select client review">
                {REVIEWS.map((review, idx) => (
                  <button
                    key={review.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === activeIndex}
                    aria-label={`Review ${review.id} by ${review.author}`}
                    className={`reviews-dot${idx === activeIndex ? " is-active" : ""}`}
                    onClick={() => setActiveIndex(idx)}
                  >
                    {review.id}
                  </button>
                ))}
              </div>
              <span className="reviews-quote-mark" aria-hidden="true">
                &rdquo;
              </span>
            </div>

            <blockquote className="reviews-quote">{current.quote}</blockquote>

            <div className="reviews-meta">
              <span>{current.author}</span>
              <span className="reviews-slash" aria-hidden="true">
                /
              </span>
              <span className="reviews-stars" aria-label="5 out of 5 stars">
                &#9733;&#9733;&#9733;&#9733;&#9733;
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
