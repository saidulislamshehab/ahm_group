"use client";

import { useEffect, useState } from "react";
import "./floating-actions.css";

// Configure with international digits (e.g. "8801XXXXXXXXX") to enable WhatsApp chat.
const WHATSAPP_NUMBER = "";

export function FloatingActions() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    let rafId = 0;

    const updateVisibility = () => {
      rafId = 0;
      const hero = document.getElementById("hero-root");
      if (hero) {
        const rect = hero.getBoundingClientRect();
        setIsVisible(rect.bottom <= window.innerHeight * 0.5);
      } else {
        setIsVisible(window.scrollY > window.innerHeight * 0.65);
      }
    };

    const onScrollOrResize = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(updateVisibility);
    };

    updateVisibility();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
    };
  }, []);

  const handleBackToTop = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.currentTarget.blur();
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  const hasWhatsApp = WHATSAPP_NUMBER.trim().length > 0;
  const whatsappHref = hasWhatsApp
    ? `https://api.whatsapp.com/send/?phone=${encodeURIComponent(WHATSAPP_NUMBER.trim())}`
    : undefined;

  return (
    <div
      className={`floating-actions${isVisible ? " is-visible" : ""}`}
      aria-hidden={!isVisible}
    >
      <a
        href={whatsappHref}
        target={hasWhatsApp ? "_blank" : undefined}
        rel={hasWhatsApp ? "noopener noreferrer" : undefined}
        className="floating-action-btn floating-action-btn--whatsapp"
        aria-label="Chat on WhatsApp"
        aria-disabled={!hasWhatsApp || undefined}
        tabIndex={isVisible ? 0 : -1}
        onClick={(e) => {
          if (!hasWhatsApp) e.preventDefault();
        }}
      >
        <svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path
            d="M14.0002 25.6667C20.4434 25.6667 25.6668 20.4433 25.6668 14C25.6668 7.55672 20.4434 2.33337 14.0002 2.33337C7.55684 2.33337 2.3335 7.55672 2.3335 14C2.3335 15.6088 2.65908 17.1414 3.24795 18.5357C3.57341 19.3062 3.73613 19.6915 3.75628 19.9827C3.77643 20.2739 3.69073 20.5942 3.51932 21.2348L2.3335 25.6667L6.76539 24.4809C7.40602 24.3095 7.72634 24.2238 8.01752 24.244C8.30871 24.264 8.69399 24.4268 9.46457 24.7523C10.8589 25.3411 12.3914 25.6667 14.0002 25.6667Z"
            stroke="currentColor"
            strokeWidth="1.3125"
            strokeLinejoin="round"
          />
          <path
            d="M10.0193 14.4401L11.0354 13.1782C11.4637 12.6463 11.9931 12.1511 12.0346 11.4429C12.045 11.2641 11.9192 10.461 11.6674 8.8548C11.5685 8.22357 10.9792 8.16663 10.4687 8.16663C9.8035 8.16663 9.4709 8.16663 9.14061 8.31749C8.72317 8.50817 8.29459 9.04432 8.20054 9.49351C8.12613 9.84891 8.18143 10.0938 8.29203 10.5836C8.76177 12.6639 9.86378 14.7184 11.5726 16.4272C13.2814 18.136 15.3359 19.2381 17.4162 19.7078C17.906 19.8184 18.1508 19.8737 18.5063 19.7992C18.9555 19.7052 19.4916 19.2767 19.6823 18.8591C19.8332 18.5288 19.8332 18.1963 19.8332 17.5311C19.8332 17.0206 19.7762 16.4313 19.145 16.3324C17.5388 16.0806 16.7358 15.9548 16.5568 15.9652C15.8487 16.0067 15.3535 16.5361 14.8216 16.9643L13.5597 17.9804"
            stroke="currentColor"
            strokeWidth="1.3125"
          />
        </svg>
      </a>

      <button
        type="button"
        className="floating-action-btn floating-action-btn--top"
        aria-label="Back to top"
        tabIndex={isVisible ? 0 : -1}
        onClick={handleBackToTop}
      >
        <svg viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <circle cx="22" cy="22" r="21.5" stroke="currentColor" strokeWidth="1" />
          <path
            d="M17.3691 20.9632L22.0007 16.2109M22.0007 16.2109L26.6323 20.9632M22.0007 16.2109V28.9478"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
    </div>
  );
}
