"use client";

import { useEffect, useRef, useState } from "react";

const SLIDES = [
  {
    eyebrow: "01 / INTERIORS",
    title: "Spaces that flow with light and proportion",
    src: "/assets/images/about/interior-living.webp",
    alt: "Integrated modern living and kitchen interior with warm wood paneling",
  },
  {
    eyebrow: "02 / RESIDENCES",
    title: "Crafted for a life, extraordinary",
    src: "/assets/images/about/interior-dining.webp",
    alt: "Contemporary dining and living room with bespoke architectural lighting",
  },
  {
    eyebrow: "03 / SANCTUARY",
    title: "Where city energy meets serene outdoor living",
    src: "/assets/images/about/terrace-garden.webp",
    alt: "Landscaped architectural terrace garden",
  },
] as const;

export function AboutSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const rootRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const line1Ref = useRef<HTMLSpanElement>(null);
  const line2Ref = useRef<HTMLSpanElement>(null);
  const floatingCardRef = useRef<HTMLDivElement>(null);
  const showcaseRef = useRef<HTMLDivElement>(null);
  const showcaseSlidesRef = useRef<HTMLDivElement>(null);
  const marqueeTrackBackRef = useRef<HTMLDivElement>(null);
  const marqueeTrackFrontRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SLIDES.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [activeIndex]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const revealEls = Array.from(root.querySelectorAll<HTMLElement>(".about-reveal"));

    let observer: IntersectionObserver | undefined;
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      revealEls.forEach((el) => el.classList.add("is-visible"));
    } else {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer?.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.16, rootMargin: "0px 0px -6% 0px" }
      );
      revealEls.forEach((el) => observer?.observe(el));
    }

    let rafId = 0;
    if (!prefersReducedMotion) {
      let marqueeOffset = 0;
      let lastScrollY = window.scrollY;
      let smoothScrollDelta = 0;
      let smoothProgress = 0;
      let smoothHeadingCentered = 0;
      let hasInitProgress = false;
      let lastTime = performance.now();

      const animate = (now: number) => {
        const dt = Math.min(0.05, (now - lastTime) / 1000);
        lastTime = now;

        const rect = root.getBoundingClientRect();
        const vh = window.innerHeight || 900;
        const inView = rect.bottom > -150 && rect.top < vh + 150;

        if (inView) {
          const targetProgress = Math.max(0, Math.min(1, (vh - rect.top) / (vh + rect.height)));
          if (!hasInitProgress) {
            smoothProgress = targetProgress;
          } else {
            smoothProgress += (targetProgress - smoothProgress) * 0.08;
          }

          const centered = (smoothProgress - 0.5) * 2;
          const zoomCurve = Math.sin(smoothProgress * Math.PI);

          if (headingRef.current) {
            const hRect = headingRef.current.getBoundingClientRect();
            const hProgress = Math.max(0, Math.min(1, (vh - hRect.top) / (vh + hRect.height)));
            const targetHCentered = (hProgress - 0.5) * 2;
            if (!hasInitProgress) {
              smoothHeadingCentered = targetHCentered;
            } else {
              smoothHeadingCentered += (targetHCentered - smoothHeadingCentered) * 0.08;
            }

            if (line1Ref.current) {
              line1Ref.current.style.opacity = "1";
              line1Ref.current.style.transform = `translate3d(${(-smoothHeadingCentered * 42).toFixed(2)}px, 0, 0)`;
            }
            if (line2Ref.current) {
              line2Ref.current.style.opacity = "1";
              line2Ref.current.style.transform = `translate3d(${(smoothHeadingCentered * 42).toFixed(2)}px, 0, 0)`;
            }
          }

          hasInitProgress = true;

          if (floatingCardRef.current) {
            const cardY = window.innerWidth >= 768 ? -centered * 80 : -centered * 32;
            const cardImg = floatingCardRef.current.querySelector("img");
            floatingCardRef.current.style.transform = `translate3d(0, ${cardY.toFixed(2)}px, 0)`;
            if (cardImg) {
              const cardImgY = centered * 22;
              const cardImgScale = 1.08 + zoomCurve * 0.06;
              cardImg.style.transform = `translate3d(0, ${cardImgY.toFixed(2)}px, 0) scale(${cardImgScale.toFixed(4)})`;
            }
          }

          if (showcaseRef.current) {
            const expand = Math.max(0, Math.min(1, (smoothProgress - 0.08) / 0.36));
            const insetX = (1 - expand) * 14;
            const insetY = (1 - expand) * 6;
            showcaseRef.current.style.clipPath = `inset(${insetY.toFixed(2)}% ${insetX.toFixed(2)}% ${insetY.toFixed(2)}% ${insetX.toFixed(2)}%)`;
          }

          if (showcaseSlidesRef.current) {
            const imgShift = (centered * 48).toFixed(2);
            const imgScale = (1.1 + zoomCurve * 0.08).toFixed(4);
            showcaseSlidesRef.current.style.transform = `translate3d(0, ${imgShift}px, 0) scale(${imgScale})`;
          }
        }

        const currentScrollY = window.scrollY;
        const delta = currentScrollY - lastScrollY;
        lastScrollY = currentScrollY;
        smoothScrollDelta += (delta - smoothScrollDelta) * 0.12;

        marqueeOffset -= dt * 42 + smoothScrollDelta * 0.35;
        const tracks = [marqueeTrackBackRef.current, marqueeTrackFrontRef.current].filter(
          (t): t is HTMLDivElement => t !== null
        );
        const firstTrack = tracks[0];
        if (firstTrack) {
          const halfWidth = firstTrack.scrollWidth / 2 || 1200;
          if (marqueeOffset <= -halfWidth) marqueeOffset += halfWidth;
          if (marqueeOffset > 0) marqueeOffset -= halfWidth;
          tracks.forEach((track) => {
            track.style.transform = `translate3d(${marqueeOffset.toFixed(2)}px, 0, 0)`;
          });
        }

        rafId = requestAnimationFrame(animate);
      };

      rafId = requestAnimationFrame(animate);
    }

    return () => {
      observer?.disconnect();
      cancelAnimationFrame(rafId);
    };
  }, []);

  const currentSlide = SLIDES[activeIndex];
  const goToSlide = (nextIdx: number) => {
    setActiveIndex((nextIdx + SLIDES.length) % SLIDES.length);
  };

  return (
    <section id="about-section" ref={rootRef} className="about-section" aria-labelledby="about-heading">
      <div className="container">
        <div className="about-chapter-bar about-reveal">
          <span>01 / ABOUT A.H.M. GROUP</span>
          <span>ARCHITECTURE &middot; ADVISORY &middot; LIVING</span>
        </div>

        <div className="about-intro-grid">
          <h2 id="about-heading" ref={headingRef} className="about-heading">
            <span className="about-heading-line">
              <span ref={line1Ref} className="about-heading-upright">
                Spaces Built
              </span>
            </span>
            <span className="about-heading-line">
              <span ref={line2Ref} className="about-heading-italic">
                with quiet conviction.
              </span>
            </span>
          </h2>

          <div className="about-copy-col about-reveal about-reveal--delay-1">
            <p className="about-lead">A.H.M. Group &mdash; Shaping landmarks of enduring value.</p>
            <p className="about-body">
              A.H.M. Group is a premier real estate advisory and development firm curating signature residential and
              commercial properties. Built on architectural integrity, prime locations, and uncompromising
              craftsmanship, we connect discerning buyers and investors with spaces designed to last.
            </p>
            <div className="about-signature">A.H.M. GROUP &middot; REAL ESTATE ADVISORY &amp; DEVELOPMENT</div>
          </div>
        </div>

        <div className="about-stage-wrap about-reveal about-reveal--delay-2">
          <div ref={floatingCardRef} className="about-floating-card">
            <img
              src="/assets/images/about/landmark-exterior.jpg"
              alt="Modern luxury residential building exterior at warm golden hour dusk"
              width={395}
              height={263}
              loading="lazy"
              decoding="async"
            />
          </div>

          <div className="about-marquee-band">
            <div className="about-marquee about-marquee--back" aria-hidden="true">
              <div ref={marqueeTrackBackRef} className="about-marquee-track">
                <span>
                  PRIME LOCATIONS . CONSULTANTS . TOP QUALITY MATERIALS . UNCOMPROMISING .
                </span>
                <span>
                  PRIME LOCATIONS . CONSULTANTS . TOP QUALITY MATERIALS . UNCOMPROMISING .
                </span>
              </div>
            </div>

            <div className="about-marquee about-marquee--front" aria-hidden="true">
              <div ref={marqueeTrackFrontRef} className="about-marquee-track">
                <span>
                  PRIME LOCATIONS . CONSULTANTS . TOP QUALITY MATERIALS . UNCOMPROMISING .
                </span>
                <span>
                  PRIME LOCATIONS . CONSULTANTS . TOP QUALITY MATERIALS . UNCOMPROMISING .
                </span>
              </div>
            </div>

            <div ref={showcaseRef} className="about-showcase">
              <div ref={showcaseSlidesRef} className="about-showcase-slides">
                {SLIDES.map((slide, idx) => (
                  <div
                    key={slide.eyebrow}
                    className={`about-slide${idx === activeIndex ? " is-active" : ""}`}
                    data-eyebrow={slide.eyebrow}
                    data-title={slide.title}
                  >
                    <img
                      src={slide.src}
                      alt={slide.alt}
                      width={1280}
                      height={720}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                ))}
              </div>
              <div className="about-showcase-scrim"></div>
              <div className="about-showcase-overlay">
                <div>
                  <div className="about-showcase-eyebrow">{currentSlide.eyebrow}</div>
                  <h3 className="about-showcase-title">{currentSlide.title}</h3>
                </div>
              </div>
            </div>
          </div>

          <div className="about-controls-bar">
            <div className="about-progress-group">
              <span className="about-counter">
                0{activeIndex + 1} / 0{SLIDES.length}
              </span>
              <div className="about-progress-tracks" role="group" aria-label="Select architectural highlight">
                {SLIDES.map((slide, idx) => (
                  <button
                    key={slide.eyebrow}
                    type="button"
                    className={`about-progress-btn${idx === activeIndex ? " is-active" : ""}`}
                    aria-label={`Slide ${idx + 1}`}
                    aria-pressed={idx === activeIndex}
                    onClick={() => goToSlide(idx)}
                  />
                ))}
              </div>
            </div>

            <div className="about-nav-actions">
              <div className="about-arrow-group">
                <button
                  type="button"
                  className="about-square-btn"
                  aria-label="Previous highlight"
                  onClick={() => goToSlide(activeIndex - 1)}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <path
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19 12H5m0 0 6 6m-6-6 6-6"
                    />
                  </svg>
                </button>
                <button
                  type="button"
                  className="about-square-btn"
                  aria-label="Next highlight"
                  onClick={() => goToSlide(activeIndex + 1)}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <path
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 12h14m0 0-6 6m6-6-6-6"
                    />
                  </svg>
                </button>
              </div>

              <a
                className="button-round color-primary"
                aria-disabled="true"
                onClick={(e) => e.preventDefault()}
              >
                <div className="button-content">
                  <div className="button-round-text">
                    <span data-text="Our Story">Our Story</span>
                  </div>
                  <span className="button-icon-after">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <path
                        fill="currentColor"
                        d="m20.78 12.531-6.75 6.75a.75.75 0 1 1-1.06-1.061l5.47-5.47H3.75a.75.75 0 1 1 0-1.5h14.69l-5.47-5.469a.75.75 0 1 1 1.06-1.061l6.75 6.75a.75.75 0 0 1 0 1.061"
                      />
                    </svg>
                  </span>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
