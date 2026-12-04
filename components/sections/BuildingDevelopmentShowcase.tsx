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
    id: "winter-berry",
    headline: "Experience Royal Grandeur",
    name: "A.H.M. Winter Berry",
    category: "Residential",
    series: "Sapphire Series",
    location: "Dhanmondi",
    src: "/assets/building-development/portrait-01.jpg",
    alt: "A.H.M. Winter Berry residential architectural facade",
  },
  {
    id: "prottasha",
    headline: "Woven in Light & Living Green",
    name: "A.H.M. Prottasha",
    category: "Residential",
    series: "Signature Series",
    location: "Dhanmondi",
    src: "/assets/building-development/portrait-02.jpg",
    alt: "A.H.M. Prottasha vertical architectural tower",
  },
  {
    id: "legacy-plaza",
    headline: "The Next Big Commercial Landmark",
    name: "A.H.M. Legacy Plaza",
    category: "Commercial",
    series: "Landmark Series",
    location: "Banasree",
    src: "/assets/building-development/portrait-03.jpg",
    alt: "A.H.M. Legacy Plaza commercial architectural exterior",
  },
  {
    id: "cityscape-heights",
    headline: "Crafted Above the Skyline",
    name: "A.H.M. Cityscape Heights",
    category: "Commercial",
    series: "Skyline Series",
    location: "Kakrail",
    src: "/assets/building-development/portrait-04.jpg",
    alt: "A.H.M. Cityscape Heights modern glass tower",
  },
  {
    id: "mh-heights",
    headline: "Elevated Urban Presence",
    name: "A.H.M. MH Heights",
    category: "Commercial",
    series: "Sapphire Series",
    location: "Mohammadpur",
    src: "/assets/building-development/portrait-05.jpg",
    alt: "A.H.M. MH Heights contemporary commercial architecture",
  },
  {
    id: "meridian-tower",
    headline: "Precision in Every Elevation",
    name: "A.H.M. Meridian Tower",
    category: "Commercial",
    series: "Signature Series",
    location: "Tejgaon",
    src: "/assets/building-development/portrait-06.jpg",
    alt: "A.H.M. Meridian Tower architectural render",
  },
];

const TRACK_TRANSITION = "transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)";

export function BuildingDevelopmentShowcase() {
  const total = BUILDING_PROJECTS.length;
  // Prepend 1 clone for backward loop and append 4 clones so upcoming previews stay filled
  const extendedSlides = [
    BUILDING_PROJECTS[total - 1],
    ...BUILDING_PROJECTS,
    BUILDING_PROJECTS[0],
    BUILDING_PROJECTS[1],
    BUILDING_PROJECTS[2],
    BUILDING_PROJECTS[3],
  ];

  const [trackIndex, setTrackIndex] = useState(1);
  const [withTransition, setWithTransition] = useState(true);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isTabHidden, setIsTabHidden] = useState(false);
  const [autoplayResetKey, setAutoplayResetKey] = useState(0);

  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const snapTimerRef = useRef<number | null>(null);
  const dragStateRef = useRef<{
    active: boolean;
    lockedAxis: "x" | "y" | null;
    startX: number;
    startY: number;
    dx: number;
  }>({ active: false, lockedAxis: null, startX: 0, startY: 0, dx: 0 });
  const lastFullViewBtnRef = useRef<HTMLButtonElement>(null);
  const lightboxCloseRef = useRef<HTMLButtonElement>(null);

  const activeIndex = ((trackIndex - 1) % total + total) % total;
  const activeProject = BUILDING_PROJECTS[activeIndex];

  const clearSnapTimer = useCallback(() => {
    if (snapTimerRef.current !== null) {
      window.clearTimeout(snapTimerRef.current);
      snapTimerRef.current = null;
    }
  }, []);

  const snapIfClone = useCallback(
    (idx: number) => {
      clearSnapTimer();
      if (idx <= 0) {
        setWithTransition(false);
        setTrackIndex(idx + total);
      } else if (idx >= total + 1) {
        setWithTransition(false);
        setTrackIndex(idx - total);
      }
    },
    [clearSnapTimer, total]
  );

  const goToTrackIndex = useCallback(
    (nextTrackIdx: number) => {
      clearSnapTimer();
      const delta = nextTrackIdx - trackIndex;

      if (trackIndex <= 0 || trackIndex >= total + 1) {
        const normalized = trackIndex <= 0 ? trackIndex + total : trackIndex - total;
        const target = Math.max(0, Math.min(total + 4, normalized + delta));
        setWithTransition(false);
        setTrackIndex(normalized);
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            setWithTransition(true);
            setTrackIndex(target);
            if (target <= 0 || target >= total + 1) {
              snapTimerRef.current = window.setTimeout(() => {
                snapIfClone(target);
              }, 840);
            }
          });
        });
        return;
      }

      const target = Math.max(0, Math.min(total + 4, trackIndex + delta));
      setWithTransition(true);
      setTrackIndex(target);

      if (target <= 0 || target >= total + 1) {
        snapTimerRef.current = window.setTimeout(() => {
          snapIfClone(target);
        }, 840);
      }
    },
    [clearSnapTimer, snapIfClone, total, trackIndex]
  );

  const handleNext = useCallback(() => {
    goToTrackIndex(trackIndex + 1);
  }, [goToTrackIndex, trackIndex]);

  const handlePrev = useCallback(() => {
    goToTrackIndex(trackIndex - 1);
  }, [goToTrackIndex, trackIndex]);

  const handleManualNext = useCallback(() => {
    setAutoplayResetKey((k) => k + 1);
    handleNext();
  }, [handleNext]);

  const handleManualPrev = useCallback(() => {
    setAutoplayResetKey((k) => k + 1);
    handlePrev();
  }, [handlePrev]);

  const handleTrackTransitionEnd = (e: React.TransitionEvent<HTMLDivElement>) => {
    if (e.target !== e.currentTarget || e.propertyName !== "transform") return;
    snapIfClone(trackIndex);
  };

  useEffect(() => {
    return () => clearSnapTimer();
  }, [clearSnapTimer]);

  // Pause autoplay when section is outside viewport or tab is hidden
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setIsInView(entry.isIntersecting);
        });
      },
      { threshold: 0.2 }
    );
    observer.observe(section);

    const onVisibilityChange = () => {
      setIsTabHidden(document.hidden);
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  // Automatic 5-second carousel progression (pauses on hover, drag, lightbox, offscreen, reduced motion)
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion || !isInView || isHovered || isDragging || lightboxOpen || isTabHidden) {
      return;
    }

    const timer = window.setInterval(() => {
      handleNext();
    }, 5000);

    return () => window.clearInterval(timer);
  }, [isInView, isHovered, isDragging, lightboxOpen, isTabHidden, autoplayResetKey, handleNext]);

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

    const dx = st.dx;
    st.active = false;
    st.lockedAxis = null;
    st.dx = 0;
    setIsDragging(false);
    setDragOffset(0);

    if (dx < -45) {
      setAutoplayResetKey((k) => k + 1);
      goToTrackIndex(trackIndex + 1);
    } else if (dx > 45) {
      setAutoplayResetKey((k) => k + 1);
      goToTrackIndex(trackIndex - 1);
    } else {
      setWithTransition(true);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="building-development-section"
      className="showcase-section building-showcase"
      aria-labelledby="building-showcase-heading"
    >
      <div className="container">
        <div className="showcase-chapter-bar">
          <span>02 / BUILDING DEVELOPMENT</span>
          <span>SIGNATURE ARCHITECTURE &middot; A.H.M. GROUP</span>
        </div>

        <div
          className="building-layout"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div className="building-info-col" style={{ position: "relative", zIndex: 5 }}>
            <div key={activeProject.id} className="building-text-group" style={{ minHeight: "26.5rem" }}>
              <h2 id="building-showcase-heading" className="building-headline">
                {activeProject.headline}
              </h2>
              <h3 className="building-project-name">{activeProject.name}</h3>
              <p className="building-project-details">
                {activeProject.category} &bull; {activeProject.series} &bull; {activeProject.location}
              </p>
            </div>

            <div className="building-controls" style={{ position: "relative", zIndex: 6 }}>
              <button
                type="button"
                className="building-circle-btn"
                onClick={handleManualPrev}
                aria-label="Previous building project"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <path stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" d="M19 12H5m0 0 6 6m-6-6 6-6" />
                </svg>
              </button>
              <button
                type="button"
                className="building-circle-btn"
                onClick={handleManualNext}
                aria-label="Next building project"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <path stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m0 0-6 6m6-6-6-6" />
                </svg>
              </button>
              <span className="building-counter" data-building-counter>
                {String(activeIndex + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
              </span>
            </div>
          </div>

          <div className="expanding-carousel-col">
            <div
              ref={viewportRef}
              className={`expanding-viewport${isDragging ? " is-dragging" : ""}`}
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={endDrag}
              onPointerCancel={endDrag}
              role="region"
              aria-roledescription="carousel"
              aria-label="Building development projects"
            >
              <div
                className="expanding-track"
                onTransitionEnd={handleTrackTransitionEnd}
                style={{
                  transform: `translate3d(calc(${-trackIndex} * var(--expanding-step) + ${dragOffset}px), 0, 0)`,
                  transition: withTransition ? TRACK_TRANSITION : "none",
                }}
              >
                {extendedSlides.map((project, idx) => {
                  const isActive = idx === trackIndex;
                  const isPast = idx < trackIndex;
                  return (
                    <div
                      key={`${project.id}-${idx}`}
                      className={`expanding-card${isActive ? " is-active" : ""}${isPast ? " is-past" : ""}${!withTransition ? " is-instant" : ""}`}
                      onClick={() => {
                        if (idx > trackIndex) {
                          setAutoplayResetKey((k) => k + 1);
                          goToTrackIndex(idx);
                        }
                      }}
                    >
                      <img
                        src={project.src}
                        alt={project.alt}
                        draggable={false}
                        loading="lazy"
                        decoding="async"
                      />
                      {isActive && (
                        <button
                          ref={lastFullViewBtnRef}
                          type="button"
                          className="expanding-card-fullbtn"
                          onClick={(e) => {
                            e.stopPropagation();
                            setLightboxOpen(true);
                          }}
                          aria-label={`View full image of ${project.name}`}
                        >
                          <span>Full Image</span>
                          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" aria-hidden="true">
                            <path stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" d="M7 17 17 7M9 7h8v8" />
                          </svg>
                        </button>
                      )}
                    </div>
                  );
                })}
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
