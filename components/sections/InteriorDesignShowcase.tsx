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

const SLIDE_TRANSITION = "transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)";

export function InteriorDesignShowcase() {
  const total = INTERIOR_SLIDES.length;
  const extendedSlides = [
    INTERIOR_SLIDES[total - 1],
    ...INTERIOR_SLIDES,
    INTERIOR_SLIDES[0],
  ];

  const [trackIndex, setTrackIndex] = useState(1);
  const [withTransition, setWithTransition] = useState(true);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const viewportRef = useRef<HTMLDivElement>(null);
  const dragStateRef = useRef<{
    active: boolean;
    lockedAxis: "x" | "y" | null;
    startX: number;
    startY: number;
    dx: number;
  }>({ active: false, lockedAxis: null, startX: 0, startY: 0, dx: 0 });
  const isAnimatingRef = useRef(false);
  const lastFullViewBtnRef = useRef<HTMLButtonElement>(null);
  const lightboxCloseRef = useRef<HTMLButtonElement>(null);

  const activeIndex = ((trackIndex - 1) % total + total) % total;
  const activeSlide = INTERIOR_SLIDES[activeIndex];

  const goToTrackIndex = useCallback((nextTrackIdx: number) => {
    setWithTransition(true);
    setTrackIndex(nextTrackIdx);
    isAnimatingRef.current = true;
  }, []);

  const handleNext = useCallback(() => {
    if (isAnimatingRef.current) return;
    goToTrackIndex(trackIndex + 1);
  }, [goToTrackIndex, trackIndex]);

  const handlePrev = useCallback(() => {
    if (isAnimatingRef.current) return;
    goToTrackIndex(trackIndex - 1);
  }, [goToTrackIndex, trackIndex]);

  const handleJump = useCallback(
    (targetIdx: number) => {
      if (isAnimatingRef.current) return;
      goToTrackIndex(targetIdx + 1);
    },
    [goToTrackIndex]
  );

  const handleTransitionEnd = () => {
    isAnimatingRef.current = false;
    if (trackIndex === 0) {
      setWithTransition(false);
      setTrackIndex(total);
    } else if (trackIndex === total + 1) {
      setWithTransition(false);
      setTrackIndex(1);
    }
  };

  useEffect(() => {
    if (!withTransition) {
      const id = requestAnimationFrame(() => {
        isAnimatingRef.current = false;
      });
      return () => cancelAnimationFrame(id);
    }
  }, [withTransition]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxOpen(false);
        lastFullViewBtnRef.current?.focus({ preventScroll: true });
      } else if (e.key === "ArrowRight") {
        handleNext();
      } else if (e.key === "ArrowLeft") {
        handlePrev();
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
  }, [lightboxOpen, handleNext, handlePrev]);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("button")) return;
    if (e.pointerType === "mouse" && e.button !== 0) return;
    dragStateRef.current = {
      active: true,
      lockedAxis: null,
      startX: e.clientX,
      startY: e.clientY,
      dx: 0,
    };
    setWithTransition(false);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const st = dragStateRef.current;
    if (!st.active) return;

    const dx = e.clientX - st.startX;
    const dy = e.clientY - st.startY;

    if (!st.lockedAxis) {
      if (Math.abs(dx) > 6 && Math.abs(dx) > Math.abs(dy)) {
        st.lockedAxis = "x";
        setIsDragging(true);
        e.currentTarget.setPointerCapture(e.pointerId);
      } else if (Math.abs(dy) > 6) {
        st.active = false;
        st.lockedAxis = "y";
        return;
      } else {
        return;
      }
    }

    if (st.lockedAxis === "x") {
      st.dx = dx;
      setDragOffset(dx);
    }
  };

  const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    const st = dragStateRef.current;
    if (!st.active) return;

    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    const width = viewportRef.current?.offsetWidth || 1000;
    const threshold = Math.min(80, width * 0.14);
    const dx = st.dx;

    st.active = false;
    st.lockedAxis = null;
    st.dx = 0;
    setIsDragging(false);
    setDragOffset(0);

    if (dx < -threshold) {
      goToTrackIndex(trackIndex + 1);
    } else if (dx > threshold) {
      goToTrackIndex(trackIndex - 1);
    } else {
      setWithTransition(true);
    }
  };

  const formatNum = (n: number) => String(n + 1).padStart(2, "0");

  return (
    <section
      id="interior-design-section"
      className="showcase-section showcase-section--interior"
      aria-labelledby="interior-showcase-heading"
    >
      <div className="container">
        <div className="showcase-chapter-bar">
          <span>03 / INTERIORS</span>
          <span>CRAFTED LIVING &middot; CURATED SPACES</span>
        </div>

        <div className="interior-stage-wrap">
          <div className="panoramic-carousel">
            <div
              ref={viewportRef}
              className={`panoramic-viewport${isDragging ? " is-dragging" : ""}`}
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={endDrag}
              onPointerCancel={endDrag}
              role="region"
              aria-roledescription="carousel"
              aria-label="Interior design showcase"
            >
              <div
                className="panoramic-track"
                onTransitionEnd={handleTransitionEnd}
                style={{
                  transform: `translate3d(calc(${-trackIndex * 100}% + ${dragOffset}px), 0, 0)`,
                  transition: withTransition ? SLIDE_TRANSITION : "none",
                }}
              >
                {extendedSlides.map((slide, idx) => (
                  <div
                    key={`${slide.id}-${idx}`}
                    className={`panoramic-slide${idx === trackIndex ? " is-current" : ""}`}
                  >
                    <img
                      src={slide.src}
                      alt={slide.alt}
                      draggable={false}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                ))}
              </div>

              <div className="panoramic-scrim" />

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
                      onClick={() => handleJump(idx)}
                    />
                  ))}
                </div>
                <p className="showcase-hint">DRAG OR USE ARROWS TO DISCOVER THE NEXT SPACE</p>
              </div>

              <div className="showcase-arrow-group">
                <button
                  type="button"
                  className="showcase-square-btn"
                  onClick={handlePrev}
                  aria-label="Previous interior image"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <path stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" d="M19 12H5m0 0 6 6m-6-6 6-6" />
                  </svg>
                </button>
                <button
                  type="button"
                  className="showcase-square-btn"
                  onClick={handleNext}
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
              <button type="button" onClick={handlePrev} aria-label="Previous interior image">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <path stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" d="M19 12H5m0 0 6 6m-6-6 6-6" />
                </svg>
              </button>
              <button type="button" onClick={handleNext} aria-label="Next interior image">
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
