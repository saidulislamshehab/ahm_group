"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export interface BuildingProject {
  id: string;
  headline: string;
  name: string;
  category: string;
  series: string;
  location: string;
  src: string;
  alt: string;
}

const BUILDING_PROJECTS: BuildingProject[] = [
  {
    id: "prottasha",
    headline: "Woven in Light & Living Green",
    name: "A.H.M. Prottasha",
    category: "Residential",
    series: "Signature Series",
    location: "Dhanmondi",
    src: "/assets/building-development/building-01.jpg",
    alt: "A.H.M. Prottasha double-height architectural facade wrapped in greenery",
  },
  {
    id: "aurelia",
    headline: "Living in Quiet Architectural Rhythm",
    name: "A.H.M. Aurelia",
    category: "Residential",
    series: "Sapphire Series",
    location: "Gulshan",
    src: "/assets/building-development/building-02.jpg",
    alt: "A.H.M. Aurelia modern residential building bathed in warm evening light",
  },
  {
    id: "meridian",
    headline: "A Breath Beyond the City Bustle",
    name: "A.H.M. Meridian Heights",
    category: "Commercial",
    series: "Skyline Series",
    location: "Banani",
    src: "/assets/building-development/building-03.jpg",
    alt: "A.H.M. Meridian Heights elevated architectural terrace and skyline view",
  },
  {
    id: "crestwood",
    headline: "Elegance Flows Effortlessly",
    name: "A.H.M. Crestwood",
    category: "Residential",
    series: "Condominium",
    location: "Baridhara",
    src: "/assets/building-development/building-04.jpg",
    alt: "A.H.M. Crestwood contemporary glass and stone courtyard residence",
  },
  {
    id: "sanctuary",
    headline: "Experience Royal Grandeur",
    name: "A.H.M. Legacy Plaza",
    category: "Commercial",
    series: "Landmark Series",
    location: "Motijheel",
    src: "/assets/building-development/building-05.jpg",
    alt: "A.H.M. Legacy Plaza modern architectural development",
  },
];

const SLIDE_TRANSITION = "transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)";

export function BuildingDevelopmentShowcase() {
  const total = BUILDING_PROJECTS.length;
  const extendedSlides = [
    BUILDING_PROJECTS[total - 1],
    ...BUILDING_PROJECTS,
    BUILDING_PROJECTS[0],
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
  const activeProject = BUILDING_PROJECTS[activeIndex];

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
      id="building-development-section"
      className="showcase-section"
      aria-labelledby="building-showcase-heading"
    >
      <div className="container">
        <div className="showcase-chapter-bar">
          <span>02 / BUILDING DEVELOPMENT</span>
          <span>SIGNATURE ARCHITECTURE &middot; A.H.M. GROUP</span>
        </div>

        <div key={activeProject.id} className="building-header-grid">
          <h2 id="building-showcase-heading" className="building-headline">
            {activeProject.headline}
          </h2>
          <div className="building-meta-block">
            <h3 className="building-project-name">{activeProject.name}</h3>
            <p className="building-project-details">
              {activeProject.category} &bull; {activeProject.series} &bull; {activeProject.location}
            </p>
          </div>
        </div>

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
            aria-label="Building development projects"
          >
            <div
              className="panoramic-track"
              onTransitionEnd={handleTransitionEnd}
              style={{
                transform: `translate3d(calc(${-trackIndex * 100}% + ${dragOffset}px), 0, 0)`,
                transition: withTransition ? SLIDE_TRANSITION : "none",
              }}
            >
              {extendedSlides.map((project, idx) => (
                <div
                  key={`${project.id}-${idx}`}
                  className={`panoramic-slide${idx === trackIndex ? " is-current" : ""}`}
                >
                  <img
                    src={project.src}
                    alt={project.alt}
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
              aria-label={`View full image of ${activeProject.name}`}
            >
              <span>Full Image</span>
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" aria-hidden="true">
                <path stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" d="M7 17 17 7M9 7h8v8" />
              </svg>
            </button>
          </div>

          <div className="showcase-footer-bar">
            <div className="showcase-caption-col">
              <div className="showcase-meta-row">
                <span className="showcase-counter" data-building-counter>
                  {formatNum(activeIndex)} / {String(total).padStart(2, "0")}
                </span>
                <span>{activeProject.name} &mdash; {activeProject.location}</span>
              </div>
              <div className="showcase-progress-tracks" role="group" aria-label="Select building project">
                {BUILDING_PROJECTS.map((project, idx) => (
                  <button
                    key={project.id}
                    type="button"
                    className={`showcase-progress-btn${idx === activeIndex ? " is-active" : idx < activeIndex ? " is-past" : ""}`}
                    aria-label={`Show ${project.name}`}
                    aria-pressed={idx === activeIndex}
                    onClick={() => handleJump(idx)}
                  />
                ))}
              </div>
              <p className="showcase-hint">DRAG OR USE ARROWS TO EXPLORE DEVELOPMENTS</p>
            </div>

            <div className="showcase-arrow-group">
              <button
                type="button"
                className="showcase-square-btn"
                onClick={handlePrev}
                aria-label="Previous building project"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <path stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" d="M19 12H5m0 0 6 6m-6-6 6-6" />
                </svg>
              </button>
              <button
                type="button"
                className="showcase-square-btn"
                onClick={handleNext}
                aria-label="Next building project"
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
          aria-label={activeProject.name}
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setLightboxOpen(false);
              lastFullViewBtnRef.current?.focus({ preventScroll: true });
            }
          }}
        >
          <div className="showcase-lightbox-header">
            <h3 className="showcase-lightbox-title">{activeProject.name}</h3>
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
              <img src={activeProject.src} alt={activeProject.alt} />
            </div>
          </div>

          <div className="showcase-lightbox-footer">
            <span>
              {activeProject.category} &bull; {activeProject.series} &bull; {activeProject.location}
            </span>
            <div className="showcase-lightbox-nav">
              <button type="button" onClick={handlePrev} aria-label="Previous project">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <path stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" d="M19 12H5m0 0 6 6m-6-6 6-6" />
                </svg>
              </button>
              <button type="button" onClick={handleNext} aria-label="Next project">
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
