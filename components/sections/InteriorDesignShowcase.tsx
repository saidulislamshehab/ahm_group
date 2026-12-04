"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import "./interior-shanta.css";

export interface InteriorSlide {
  id: string;
  title: string;
  perspective: string;
  src: string;
  alt: string;
}

const INTERIOR_SLIDES: InteriorSlide[] = [
  {
    id: "interior-01",
    title: "The Atrium Lounge",
    perspective: "Honed Marble & Living Wall",
    src: "/assets/interior-design/interior-01.webp",
    alt: "Open living area with sculptural sofa, warm wood slats, marble flooring, and vertical garden",
  },
  {
    id: "interior-02",
    title: "Daylight Pavilion",
    perspective: "Open-Plan Kitchen & Dining",
    src: "/assets/interior-design/interior-02.webp",
    alt: "Integrated kitchen, dining table, and living lounge filled with natural daylight",
  },
  {
    id: "interior-03",
    title: "Fluted Timber Suite",
    perspective: "Bespoke Oak & Bar Alcove",
    src: "/assets/interior-design/interior-03.webp",
    alt: "Living lounge with fluted timber paneling and bespoke bar alcove",
  },
  {
    id: "interior-04",
    title: "Travertine Salon",
    perspective: "Sculpted Stone & Soft Linen",
    src: "/assets/interior-design/interior-04.webp",
    alt: "Dark stone dining table overlooking an integrated open-plan living room",
  },
  {
    id: "interior-05",
    title: "Obsidian Gallery",
    perspective: "Veined Nero Marquina Stone",
    src: "/assets/interior-design/interior-05.webp",
    alt: "Warm upholstered seating paired with dramatic veined stone kitchen surfaces",
  },
  {
    id: "interior-06",
    title: "Terrace Threshold",
    perspective: "Indoor-Outdoor Timber Deck",
    src: "/assets/interior-design/interior-06.webp",
    alt: "Timber and stone kitchen opening directly onto a sunlit landscaped terrace",
  },
  {
    id: "interior-07",
    title: "Garden Kitchen",
    perspective: "Charcoal Millwork & Greenery",
    src: "/assets/interior-design/interior-07.webp",
    alt: "Charcoal-toned architectural kitchen and dining island framing outdoor greenery",
  },
  {
    id: "interior-08",
    title: "Golden Courtyard",
    perspective: "Glass-Walled Afternoon Suite",
    src: "/assets/interior-design/interior-08.webp",
    alt: "Glass courtyard gallery between suite and kitchen bathed in golden afternoon light",
  },
];

export function InteriorDesignShowcase() {
  const total = INTERIOR_SLIDES.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState<number | null>(null);
  const [direction, setDirection] = useState<"next" | "prev">("next");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const activeIndexRef = useRef(0);
  const lastFullViewBtnRef = useRef<HTMLButtonElement>(null);
  const lightboxCloseRef = useRef<HTMLButtonElement>(null);

  const goToSlide = useCallback(
    (nextIdx: number, dir?: "next" | "prev") => {
      const normalized = ((nextIdx % total) + total) % total;
      const current = activeIndexRef.current;
      if (current === normalized) return;
      activeIndexRef.current = normalized;
      setPrevIndex(current);
      setDirection(dir ?? (normalized > current ? "next" : "prev"));
      setActiveIndex(normalized);
    },
    [total]
  );

  // Auto-advance one by one every 3 seconds
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion || isHovered || lightboxOpen) return;

    const timer = window.setInterval(() => {
      goToSlide(activeIndex + 1, "next");
    }, 4000);

    return () => window.clearInterval(timer);
  }, [isHovered, lightboxOpen, activeIndex, goToSlide]);

  useEffect(() => {
    if (!lightboxOpen) return;
    lightboxCloseRef.current?.focus({ preventScroll: true });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxOpen(false);
        lastFullViewBtnRef.current?.focus({ preventScroll: true });
      } else if (e.key === "ArrowRight") {
        goToSlide(activeIndex + 1);
      } else if (e.key === "ArrowLeft") {
        goToSlide(activeIndex - 1);
      }
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, goToSlide, lightboxOpen]);

  const activeSlide = INTERIOR_SLIDES[activeIndex];
  const nextIndex = (activeIndex + 1) % total;

  return (
    <section
      id="interior-design-section"
      className="interior-shanta-section"
      aria-labelledby="interior-showcase-heading"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="interior-shanta-bg" aria-hidden="true">
        {INTERIOR_SLIDES.map((slide, idx) => {
          const isActive = idx === activeIndex;
          const isUnder = idx === prevIndex && prevIndex !== activeIndex;
          const enterClass =
            isActive && prevIndex !== null
              ? direction === "next"
                ? " is-entering-next"
                : " is-entering-prev"
              : "";
          return (
            <div
              key={slide.id}
              className={`interior-shanta-slide${isActive ? " is-active" : ""}${isUnder ? " is-under" : ""}${enterClass}`}
            >
              <img
                src={slide.src}
                alt={slide.alt}
                loading="eager"
                decoding="async"
              />
            </div>
          );
        })}
      </div>
      <div className="interior-shanta-scrim" aria-hidden="true" />

      <div className="container" style={{ display: "flex", width: "100%" }}>
        <div className="interior-shanta-inner">
          <div className="interior-shanta-left">
            <span className="interior-shanta-eyebrow">
              {String(activeIndex + 1).padStart(2, "0")} / {String(total).padStart(2, "0")} &middot; INTERIORS
            </span>
            <div className="interior-shanta-text-slot">
              <div key={activeSlide.id} className="interior-shanta-text-anim">
                <span className="interior-shanta-subcat">{activeSlide.perspective}</span>
                <h2 id="interior-showcase-heading" className="interior-shanta-title">
                  {activeSlide.title}
                </h2>
              </div>
            </div>

            <button
              ref={lastFullViewBtnRef}
              type="button"
              className="interior-shanta-view-btn"
              onClick={() => setLightboxOpen(true)}
            >
              <span className="interior-shanta-dot" aria-hidden="true" />
              <span>View Project</span>
            </button>

            <div className="interior-shanta-arrows">
              <button
                type="button"
                className="interior-shanta-arrow-btn"
                onClick={() => goToSlide(activeIndex - 1, "prev")}
                aria-label="Previous interior image"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <path stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" d="M19 12H5m0 0 6 6m-6-6 6-6" />
                </svg>
              </button>
              <button
                type="button"
                className="interior-shanta-arrow-btn"
                onClick={() => goToSlide(activeIndex + 1, "next")}
                aria-label="Next interior image"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <path stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m0 0-6 6m6-6-6-6" />
                </svg>
              </button>
            </div>

            <div className="interior-shanta-dashes" role="group" aria-label="Select interior image">
              {INTERIOR_SLIDES.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  className={`interior-shanta-dash${idx === activeIndex ? " is-active" : ""}`}
                  aria-label={`Show ${slide.title}`}
                  aria-pressed={idx === activeIndex}
                  onClick={() => goToSlide(idx)}
                />
              ))}
            </div>
          </div>

          <button
            type="button"
            className="interior-shanta-preview"
            onClick={() => goToSlide(nextIndex, "next")}
            aria-label={`Next: ${INTERIOR_SLIDES[nextIndex].title}`}
          >
            {INTERIOR_SLIDES.map((slide, idx) => {
              const prevNextIdx = prevIndex !== null ? (prevIndex + 1) % total : null;
              const isActive = idx === nextIndex;
              const isUnder = idx === prevNextIdx && prevNextIdx !== nextIndex;
              const enterClass =
                isActive && prevIndex !== null
                  ? direction === "next"
                    ? " is-entering-next"
                    : " is-entering-prev"
                  : "";
              return (
                <img
                  key={slide.id}
                  src={slide.src}
                  alt={slide.alt}
                  loading="eager"
                  decoding="async"
                  className={`${isActive ? "is-active" : ""}${isUnder ? " is-under" : ""}${enterClass}`.trim() || undefined}
                />
              );
            })}
          </button>
        </div>
      </div>

      {lightboxOpen && (
        <div
          className="showcase-lightbox-overlay"
          role="dialog"
          aria-modal="true"
          aria-label={activeSlide.title}
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setLightboxOpen(false);
              lastFullViewBtnRef.current?.focus({ preventScroll: true });
            }
          }}
        >
          <div className="showcase-lightbox-header">
            <h3 className="showcase-lightbox-title">{activeSlide.title}</h3>
            <button
              ref={lightboxCloseRef}
              type="button"
              className="showcase-lightbox-close"
              onClick={() => {
                setLightboxOpen(false);
                lastFullViewBtnRef.current?.focus({ preventScroll: true });
              }}
            >
              <span>Close</span>
              <span>&times;</span>
            </button>
          </div>

          <div className="showcase-lightbox-body">
            <div className="showcase-lightbox-frame">
              <img src={activeSlide.src} alt={activeSlide.alt} />
            </div>
          </div>

          <div className="showcase-lightbox-footer">
            <span>{activeSlide.perspective}. Illustrative architectural rendering.</span>
            <div className="showcase-lightbox-nav">
              <button
                type="button"
                onClick={() => goToSlide(activeIndex - 1)}
                aria-label="Previous interior image"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <path stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" d="M19 12H5m0 0 6 6m-6-6 6-6" />
                </svg>
              </button>
              <button
                type="button"
                onClick={() => goToSlide(activeIndex + 1)}
                aria-label="Next interior image"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <path stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m0 0-6 6m6-6-6-6" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
