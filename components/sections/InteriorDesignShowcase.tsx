"use client";

import { useCallback, useEffect, useRef, useState } from "react";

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
    title: "Spaces that connect",
    perspective: "Architectural Perspective",
    src: "/assets/interior-design/interior-01.webp",
    alt: "Open living area with sculptural sofa, warm wood slats, marble flooring, and vertical garden",
  },
  {
    id: "interior-02",
    title: "Room to gather",
    perspective: "Architectural Perspective",
    src: "/assets/interior-design/interior-02.webp",
    alt: "Integrated kitchen, dining table, and living lounge filled with natural daylight",
  },
  {
    id: "interior-03",
    title: "Time to linger",
    perspective: "Architectural Perspective",
    src: "/assets/interior-design/interior-03.webp",
    alt: "Living lounge with fluted timber paneling and bespoke bar alcove",
  },
  {
    id: "interior-04",
    title: "Details that bring closer",
    perspective: "Architectural Perspective",
    src: "/assets/interior-design/interior-04.webp",
    alt: "Dark stone dining table overlooking an integrated open-plan living room",
  },
  {
    id: "interior-05",
    title: "Textures for everyday living",
    perspective: "Architectural Perspective",
    src: "/assets/interior-design/interior-05.webp",
    alt: "Warm upholstered seating paired with dramatic veined stone kitchen surfaces",
  },
  {
    id: "interior-06",
    title: "Light as part of the plan",
    perspective: "Architectural Perspective",
    src: "/assets/interior-design/interior-06.webp",
    alt: "Timber and stone kitchen opening directly onto a sunlit landscaped terrace",
  },
  {
    id: "interior-07",
    title: "From kitchen to open sky",
    perspective: "Architectural Perspective",
    src: "/assets/interior-design/interior-07.webp",
    alt: "Charcoal-toned architectural kitchen and dining island framing outdoor greenery",
  },
  {
    id: "interior-08",
    title: "Golden light between rooms",
    perspective: "Architectural Perspective",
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

  const sectionRef = useRef<HTMLElement>(null);
  const activeIndexRef = useRef(0);
  const manualLockUntilRef = useRef(0);
  const dragRef = useRef<{ active: boolean; lockedAxis: "x" | "y" | null; startX: number; startY: number; dx: number }>({
    active: false,
    lockedAxis: null,
    startX: 0,
    startY: 0,
    dx: 0,
  });
  const lastFullViewBtnRef = useRef<HTMLButtonElement>(null);
  const lightboxCloseRef = useRef<HTMLButtonElement>(null);

  const commitSlide = useCallback((nextIdx: number) => {
    const clamped = Math.max(0, Math.min(total - 1, nextIdx));
    if (clamped === activeIndexRef.current) return;
    setDirection(clamped > activeIndexRef.current ? "next" : "prev");
    setPrevIndex(activeIndexRef.current);
    activeIndexRef.current = clamped;
    setActiveIndex(clamped);
  }, [total]);

  const scrollToSlide = useCallback(
    (targetIdx: number) => {
      const clamped = Math.max(0, Math.min(total - 1, targetIdx));
      commitSlide(clamped);

      const section = sectionRef.current;
      if (!section) return;

      const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReducedMotion) return;

      const maxScroll = section.offsetHeight - window.innerHeight;
      if (maxScroll <= 0) return;

      const sectionTop = section.getBoundingClientRect().top + window.scrollY;
      const targetScroll = sectionTop + ((clamped + 0.45) / total) * maxScroll;

      manualLockUntilRef.current = performance.now() + 750;
      window.scrollTo({ top: targetScroll, behavior: "smooth" });
    },
    [commitSlide, total]
  );

  // Scroll-driven progression synchronized with sticky section
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    let rafId = 0;

    const updateFromScroll = () => {
      rafId = 0;
      if (performance.now() < manualLockUntilRef.current) return;

      const maxScroll = section.offsetHeight - window.innerHeight;
      if (maxScroll <= 0) return;

      const rect = section.getBoundingClientRect();
      const scrolled = Math.max(0, Math.min(maxScroll, -rect.top));
      const progress = scrolled / maxScroll;
      const targetIdx = Math.min(total - 1, Math.floor(progress * total));

      if (targetIdx !== activeIndexRef.current) {
        commitSlide(targetIdx);
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(updateFromScroll);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [commitSlide, total]);

  // Lightbox keyboard & scroll lock
  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxOpen(false);
        lastFullViewBtnRef.current?.focus({ preventScroll: true });
      } else if (e.key === "ArrowRight" && activeIndexRef.current < total - 1) {
        scrollToSlide(activeIndexRef.current + 1);
      } else if (e.key === "ArrowLeft" && activeIndexRef.current > 0) {
        scrollToSlide(activeIndexRef.current - 1);
      }
    };
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);
    lightboxCloseRef.current?.focus({ preventScroll: true });

    return () => {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxOpen, scrollToSlide, total]);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("button")) return;
    if (e.pointerType === "mouse" && e.button !== 0) return;
    dragRef.current = {
      active: true,
      lockedAxis: null,
      startX: e.clientX,
      startY: e.clientY,
      dx: 0,
    };
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const st = dragRef.current;
    if (!st.active) return;
    const dx = e.clientX - st.startX;
    const dy = e.clientY - st.startY;
    if (!st.lockedAxis) {
      if (Math.abs(dx) > 6 && Math.abs(dx) > Math.abs(dy)) {
        st.lockedAxis = "x";
        e.currentTarget.setPointerCapture(e.pointerId);
      } else if (Math.abs(dy) > 6) {
        st.active = false;
        st.lockedAxis = "y";
        return;
      }
    }
    if (st.lockedAxis === "x") st.dx = dx;
  };

  const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    const st = dragRef.current;
    if (!st.active) return;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    const dx = st.dx;
    st.active = false;
    st.lockedAxis = null;
    st.dx = 0;

    if (dx < -45 && activeIndex < total - 1) {
      scrollToSlide(activeIndex + 1);
    } else if (dx > 45 && activeIndex > 0) {
      scrollToSlide(activeIndex - 1);
    }
  };

  const activeSlide = INTERIOR_SLIDES[activeIndex];
  const formatNum = (n: number) => String(n + 1).padStart(2, "0");

  return (
    <section
      ref={sectionRef}
      id="interior-design-section"
      className="showcase-section interior-scroll-section"
      aria-labelledby="interior-showcase-heading"
    >
      <div className="interior-sticky-stage">
        <div className="container">
          <div className="interior-heading-bar">
            <span>03 / INTERIORS</span>
            <span>CRAFTED LIVING &middot; CURATED SPACES</span>
          </div>

          <div
            className="interior-stage-viewport"
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
            role="region"
            aria-roledescription="carousel"
            aria-label="Interior design showcase"
          >
            {INTERIOR_SLIDES.map((slide, idx) => {
              const isActive = idx === activeIndex;
              const isUnder = idx === prevIndex && prevIndex !== activeIndex;
              const animClass = isActive && prevIndex !== null
                ? direction === "next"
                  ? " is-entering-next"
                  : " is-entering-prev"
                : "";

              return (
                <div
                  key={slide.id}
                  className={`interior-layer${isActive ? " is-active" : ""}${isUnder ? " is-under" : ""}${animClass}`}
                >
                  <img
                    src={slide.src}
                    alt={slide.alt}
                    draggable={false}
                    loading={idx === 0 ? "eager" : "lazy"}
                    decoding="async"
                  />
                </div>
              );
            })}

            <button
              ref={lastFullViewBtnRef}
              type="button"
              className="panoramic-fullview-btn"
              onClick={() => setLightboxOpen(true)}
              aria-label={`View full image: ${activeSlide.title}`}
            >
              <span>Full Image</span>
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" aria-hidden="true">
                <path stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" d="M7 17 17 7M9 7h8v8" />
              </svg>
            </button>
          </div>

          <div className="showcase-footer-bar">
            <div className="showcase-caption-col">
              <h2 key={activeSlide.id} id="interior-showcase-heading" className="interior-slide-title">
                {activeSlide.title}
              </h2>
              <div className="showcase-meta-row">
                <span className="showcase-counter" data-interior-counter>
                  {formatNum(activeIndex)} / {String(total).padStart(2, "0")}
                </span>
                <span>{activeSlide.perspective}</span>
              </div>
              <div className="showcase-progress-tracks" role="group" aria-label="Select interior image">
                {INTERIOR_SLIDES.map((slide, idx) => (
                  <button
                    key={slide.id}
                    type="button"
                    className={`showcase-progress-btn${idx === activeIndex ? " is-active" : idx < activeIndex ? " is-past" : ""}`}
                    aria-label={`Show ${slide.title}`}
                    aria-pressed={idx === activeIndex}
                    onClick={() => scrollToSlide(idx)}
                  />
                ))}
              </div>
              <p className="showcase-hint">SCROLL OR USE ARROWS TO DISCOVER THE NEXT SPACE</p>
            </div>

            <div className="showcase-arrow-group">
              <button
                type="button"
                className="showcase-square-btn"
                onClick={() => scrollToSlide(activeIndex - 1)}
                disabled={activeIndex === 0}
                aria-label="Previous interior image"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <path stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" d="M19 12H5m0 0 6 6m-6-6 6-6" />
                </svg>
              </button>
              <button
                type="button"
                className="showcase-square-btn"
                onClick={() => scrollToSlide(activeIndex + 1)}
                disabled={activeIndex === total - 1}
                aria-label="Next interior image"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <path stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m0 0-6 6m6-6-6-6" />
                </svg>
              </button>
            </div>
          </div>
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
                onClick={() => scrollToSlide(activeIndex - 1)}
                disabled={activeIndex === 0}
                aria-label="Previous interior image"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <path stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" d="M19 12H5m0 0 6 6m-6-6 6-6" />
                </svg>
              </button>
              <button
                type="button"
                onClick={() => scrollToSlide(activeIndex + 1)}
                disabled={activeIndex === total - 1}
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
