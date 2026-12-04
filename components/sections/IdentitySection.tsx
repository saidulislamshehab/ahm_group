"use client";

import { useEffect, useRef } from "react";
import "./identity.css";

const CHEVRONS = [
  {
    src: "/assets/building-development/building-03.jpg",
    alt: "Modern architectural facade in twilight",
    parallaxY: -24,
    parallaxX: -10,
  },
  {
    src: "/assets/interior-design/interior-05.webp",
    alt: "Moody contemporary architectural living space",
    parallaxY: 18,
    parallaxX: -3,
  },
  {
    src: "/assets/interior-design/interior-07.webp",
    alt: "Refined dark-toned residential interior",
    parallaxY: -18,
    parallaxX: 3,
  },
  {
    src: "/assets/building-development/building-05.jpg",
    alt: "Contemporary residential tower architecture",
    parallaxY: 24,
    parallaxX: 10,
  },
] as const;

export function IdentitySection() {
  const rootRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const imgRefs = useRef<(HTMLImageElement | null)[]>([]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cards = cardRefs.current.filter((c): c is HTMLDivElement => c !== null);
    const revealEls = Array.from(root.querySelectorAll<HTMLElement>(".identity-reveal"));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            revealEls.forEach((el) => el.classList.add("is-visible"));
            cards.forEach((card, idx) => {
              card.style.transitionDelay = `${idx * 180}ms`;
              card.classList.add("is-visible");
            });
            observer.disconnect();
          }
        });
      },
      { threshold: 0.22 }
    );
    if (!prefersReducedMotion && "IntersectionObserver" in window) {
      observer.observe(root);
    } else {
      cards.forEach((c) => c.classList.add("is-visible"));
      revealEls.forEach((el) => el.classList.add("is-visible"));
    }

    let rafId = 0;
    if (!prefersReducedMotion) {
      let smoothCentered = 0;
      let smoothProgress = 0;
      let hasInit = false;

      const animate = () => {
        const rect = root.getBoundingClientRect();
        const vh = window.innerHeight || 900;
        const inView = rect.bottom > -120 && rect.top < vh + 120;

        if (inView) {
          const targetProgress = Math.max(0, Math.min(1, (vh - rect.top) / (vh + rect.height)));
          const targetCentered = (targetProgress - 0.5) * 2;

          if (!hasInit) {
            smoothProgress = targetProgress;
            smoothCentered = targetCentered;
            hasInit = true;
          } else {
            smoothProgress += (targetProgress - smoothProgress) * 0.08;
            smoothCentered += (targetCentered - smoothCentered) * 0.08;
          }

          const zoomCurve = Math.sin(smoothProgress * Math.PI);

          CHEVRONS.forEach((_item, idx) => {
            const img = imgRefs.current[idx];
            if (img) {
              const scale = 1.04 + zoomCurve * 0.07;
              const shiftX = smoothCentered * (idx % 2 === 0 ? -12 : 12);
              img.style.transform = `translate3d(${shiftX.toFixed(2)}px, 0, 0) scale(${scale.toFixed(4)})`;
            }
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

  return (
    <section id="identity-section" ref={rootRef} className="identity-section" aria-labelledby="identity-heading">
      <div className="container">
        <div className="identity-inner">
          <h2 id="identity-heading" className="identity-heading identity-reveal">
            Beyond square footage. <span className="identity-heading-muted">Built for enduring life.</span>
          </h2>

          <div className="identity-chevrons">
            {CHEVRONS.map((item, idx) => (
              <div
                key={item.src}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                className="identity-chevron-card"
              >
                <img
                  ref={(el) => {
                    imgRefs.current[idx] = el;
                  }}
                  src={item.src}
                  alt={item.alt}
                  width={420}
                  height={574}
                  loading="lazy"
                  decoding="async"
                />
              </div>
            ))}
          </div>

          <p className="identity-copy identity-reveal">
            Crafted in light, proportion, and permanence.
            <br />
            You&rsquo;re not just choosing a place.{" "}
            <span className="identity-copy-muted">
              You&rsquo;re choosing
              <br />
              how you live. That&rsquo;s what we build.
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
