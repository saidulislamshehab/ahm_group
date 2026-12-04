"use client";

import { useEffect, useMemo, useRef } from "react";
import "./landmark-statement.css";

interface Segment {
  text: string;
  bold?: boolean;
}

const LINES: Segment[][] = [
  [{ text: "Imagine, As We" }],
  [
    { text: "Craft Your ", bold: true },
    { text: "Space" },
  ],
  [
    { text: "Into a " },
    { text: "Legacy", bold: true },
  ],
];

// Deterministic pseudo-random threshold per character index so letters reveal scattered like Shanta Holdings
function charThreshold(idx: number): number {
  const hash = Math.sin(idx * 12.9898 + 78.233) * 43758.5453;
  const frac = hash - Math.floor(hash);
  return frac * 0.72; // spreads start thresholds across 0.00 -> 0.72 of scroll progress
}

export function LandmarkStatementSection() {
  const rootRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const charRefs = useRef<(HTMLSpanElement | null)[]>([]);

  const thresholds = useMemo(() => {
    let count = 0;
    LINES.forEach((line) => line.forEach((seg) => (count += seg.text.length)));
    return Array.from({ length: count }, (_, i) => charThreshold(i));
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    let rafId = 0;
    let smoothProgress = 0;
    let hasInit = false;

    const animate = () => {
      const rect = root.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const inView = rect.bottom > -100 && rect.top < vh + 100;

      if (inView) {
        // 0 when entering bottom -> 1 when centered/upper viewport
        const raw = (vh * 0.9 - rect.top) / (vh * 0.55);
        const target = Math.max(0, Math.min(1, raw));

        if (!hasInit) {
          smoothProgress = target;
          hasInit = true;
        } else {
          smoothProgress += (target - smoothProgress) * 0.12;
        }

        if (headingRef.current) {
          const letterSpacing = 0.16 * (1 - smoothProgress) - 0.025 * smoothProgress;
          headingRef.current.style.letterSpacing = `${letterSpacing.toFixed(4)}em`;
        }

        charRefs.current.forEach((el, idx) => {
          if (!el) return;
          const start = thresholds[idx] ?? 0;
          const local = Math.max(0, Math.min(1, (smoothProgress - start) / 0.28));
          const opacity = 0.08 + local * 0.92;
          el.style.opacity = opacity.toFixed(3);
        });
      }

      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId);
  }, [thresholds]);

  let globalCharIndex = 0;

  return (
    <section
      id="landmark-statement-section"
      ref={rootRef}
      className="landmark-statement-section"
      aria-label="A.H.M. Group Vision"
    >
      <div className="container">
        <div className="landmark-statement-inner">
          <h2 ref={headingRef} className="landmark-statement-heading">
            {LINES.map((line, lineIdx) => (
              <span key={lineIdx} className="landmark-statement-line">
                {line.map((seg, segIdx) => (
                  <span key={segIdx} className={seg.bold ? "landmark-statement-bold" : undefined}>
                    {seg.text.split("").map((ch) => {
                      const idx = globalCharIndex++;
                      return (
                        <span
                          key={idx}
                          ref={(el) => {
                            charRefs.current[idx] = el;
                          }}
                          className="landmark-char"
                        >
                          {ch}
                        </span>
                      );
                    })}
                  </span>
                ))}
              </span>
            ))}
          </h2>
        </div>
      </div>
    </section>
  );
}
