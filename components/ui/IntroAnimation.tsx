"use client";

import { useEffect, useLayoutEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const INTRO_STORAGE_KEY = "ahm_intro_seen";
const INTRO_COMPLETE_EVENT = "ahm:intro-complete";
const HERO_PRELOAD_ASSETS = [
  "/assets/images/back.jpg",
  "/assets/images/house.png",
  "/assets/images/cloud.png",
  "/assets/images/smoke.png",
];
const BRAND_LETTERS = ["A", ".", "H", ".", "M", "."];

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

export function IntroAnimation() {
  const [phase, setPhase] = useState<"playing" | "exiting" | "done">("playing");

  useIsomorphicLayoutEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let alreadySeen = false;
    try {
      alreadySeen = window.sessionStorage.getItem(INTRO_STORAGE_KEY) === "1";
    } catch {
      alreadySeen = false;
    }

    if (prefersReducedMotion || alreadySeen) {
      document.documentElement.dataset.ahmIntro = "done";
      setPhase("done");
      window.dispatchEvent(new CustomEvent(INTRO_COMPLETE_EVENT));
      return;
    }

    document.documentElement.dataset.ahmIntro = "playing";

    // Preload essential Hero assets while the intro plays.
    HERO_PRELOAD_ASSETS.forEach((src) => {
      const img = new window.Image();
      img.decoding = "async";
      img.src = src;
    });

    // Lock background scroll while intro plays (compatible with Lenis).
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";

    const preventScroll = (e: Event) => {
      e.preventDefault();
    };
    window.addEventListener("wheel", preventScroll, { passive: false });
    window.addEventListener("touchmove", preventScroll, { passive: false });

    // Start upward curtain lift at 1.85s and trigger Hero animation seamlessly underneath.
    const exitTimer = window.setTimeout(() => {
      setPhase("exiting");
      document.documentElement.dataset.ahmIntro = "done";
      window.dispatchEvent(new CustomEvent(INTRO_COMPLETE_EVENT));
    }, 1850);

    // Complete curtain lift at 2.70s (< 3s total), unlock scroll, and unmount overlay.
    const doneTimer = window.setTimeout(() => {
      try {
        window.sessionStorage.setItem(INTRO_STORAGE_KEY, "1");
      } catch {
        // Ignore storage errors in restricted browsing modes.
      }
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
      window.removeEventListener("wheel", preventScroll);
      window.removeEventListener("touchmove", preventScroll);
      setPhase("done");
    }, 2700);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
      window.removeEventListener("wheel", preventScroll);
      window.removeEventListener("touchmove", preventScroll);
    };
  }, []);

  if (phase === "done") {
    return null;
  }

  return (
    <AnimatePresence>
      <motion.div
        key="ahm-intro-curtain"
        role="presentation"
        aria-hidden="true"
        initial={{ y: "0%" }}
        animate={{ y: phase === "exiting" ? "-100%" : "0%" }}
        transition={{
          duration: 0.85,
          ease: [0.77, 0, 0.175, 1],
        }}
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 9999,
          width: "100vw",
          height: "100dvh",
          backgroundColor: "#151717",
          color: "#ffffff",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
          userSelect: "none",
          willChange: "transform",
          padding: "0 24px",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: "18px",
          }}
        >
          <motion.div
            initial={{ letterSpacing: "0.22em", opacity: 0.5 }}
            animate={{ letterSpacing: "-0.04em", opacity: 1 }}
            transition={{
              duration: 1.35,
              ease: [0.16, 1, 0.3, 1],
            }}
            style={{
              display: "flex",
              alignItems: "baseline",
              justifyContent: "center",
              fontFamily: 'var(--font-wordmark), "Arial Black", var(--font-primary), sans-serif',
              fontWeight: 900,
              fontSize: "clamp(52px, 11vw, 136px)",
              lineHeight: 0.95,
              textTransform: "uppercase",
              color: "#ffffff",
            }}
          >
            {BRAND_LETTERS.map((char, index) => (
              <span
                key={`${char}-${index}`}
                style={{
                  display: "inline-block",
                  overflow: "hidden",
                  padding: "0.06em 0",
                }}
              >
                <motion.span
                  initial={{ y: "115%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  transition={{
                    duration: 0.72,
                    delay: 0.08 + index * 0.085,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  style={{
                    display: "inline-block",
                    willChange: "transform, opacity",
                  }}
                >
                  {char}
                </motion.span>
              </span>
            ))}
          </motion.div>

          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{
              duration: 0.9,
              delay: 0.35,
              ease: [0.16, 1, 0.3, 1],
            }}
            style={{
              width: "clamp(120px, 22vw, 260px)",
              height: "1px",
              backgroundColor: "rgba(255, 255, 255, 0.28)",
              transformOrigin: "center center",
            }}
          />
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
