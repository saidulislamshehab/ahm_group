"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUp, Phone } from "lucide-react";
import "./floating-actions.css";

interface LenisInstance {
  scrollTo: (target: number, options?: { duration?: number }) => void;
}

export function FloatingActions() {
  const [scrollDir, setScrollDir] = useState<"up" | "down" | null>(null);
  const [isScrolling, setIsScrolling] = useState(false);
  const stopTimerRef = useRef<number | null>(null);

  useEffect(() => {
    let lastY = window.scrollY;

    const onScroll = () => {
      const y = window.scrollY;
      const diff = y - lastY;

      if (Math.abs(diff) > 2) {
        setScrollDir(diff > 0 ? "down" : "up");
        setIsScrolling(true);

        if (stopTimerRef.current !== null) {
          window.clearTimeout(stopTimerRef.current);
        }
        stopTimerRef.current = window.setTimeout(() => {
          setIsScrolling(false);
        }, 900);
      }

      lastY = y;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (stopTimerRef.current !== null) {
        window.clearTimeout(stopTimerRef.current);
      }
    };
  }, []);

  const handleScrollClick = () => {
    const lenis = (window as unknown as { __lenis?: LenisInstance }).__lenis;
    const target = scrollDir === "up" ? 0 : document.documentElement.scrollHeight - window.innerHeight;

    if (lenis) {
      lenis.scrollTo(target, { duration: 1.4 });
    } else {
      window.scrollTo({ top: target, behavior: "smooth" });
    }
  };

  return (
    <div className="floating-actions" aria-label="Quick contact and scroll controls">
      <button
        type="button"
        className={`floating-action-btn floating-scroll-btn${isScrolling && scrollDir ? " is-visible" : ""}`}
        onClick={handleScrollClick}
        aria-label={scrollDir === "up" ? "Scroll to top" : "Scroll to bottom"}
      >
        {scrollDir === "up" ? <ArrowUp strokeWidth={1.6} /> : <ArrowDown strokeWidth={1.6} />}
      </button>

      <a
        className="floating-action-btn"
        href="https://wa.me/8801700000000"
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none">
          <path
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3.2 20.8 4.6 16a8.8 8.8 0 1 1 3.5 3.4l-4.9 1.4Z"
          />
          <path
            fill="currentColor"
            d="M9.6 8.4c-.2-.4-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.2.3-.9.9-.9 2.2s.9 2.5 1 2.7c.1.2 1.8 2.8 4.4 3.8 2.2.9 2.6.7 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2-.1-.1-.3-.2-.7-.4l-1.6-.8c-.2-.1-.4-.1-.6.1-.2.3-.7.8-.8 1-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.5-.6c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.7-1.6Z"
          />
        </svg>
      </a>

      <a
        className="floating-action-btn"
        href="https://m.me/ahmgroup"
        target="_blank"
        rel="noreferrer"
        aria-label="Message on Messenger"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none">
          <path
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 3C6.8 3 2.6 6.9 2.6 11.7c0 2.7 1.3 5.1 3.4 6.7V21l3.1-1.7c.9.2 1.9.4 2.9.4 5.2 0 9.4-3.9 9.4-8.7S17.2 3 12 3Z"
          />
          <path
            fill="currentColor"
            d="m7.2 14.3 3.4-3.6 2.1 2.2 3.9-2.2-3.4 3.6-2.1-2.2-3.9 2.2Z"
          />
        </svg>
      </a>

      <a
        className="floating-action-btn"
        href="tel:+8801700000000"
        aria-label="Call A.H.M. Group"
      >
        <Phone strokeWidth={1.6} />
      </a>
    </div>
  );
}
