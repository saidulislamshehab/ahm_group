"use client";

import { useEffect, useRef } from "react";
import "./steps.css";

interface StepsSectionProps {
  onOpenModal: () => void;
}

const STEPS = [
  {
    num: "01",
    title: "Speak With an Advisor.",
    desc: "We connect you with a dedicated specialist who truly listens.",
  },
  {
    num: "02",
    title: "Define Your Vision.",
    desc: "We uncover what matters most, beyond just what\u2019s on the market.",
  },
  {
    num: "03",
    title: "Step Into What\u2019s Next.",
    desc: "We curate the right space \u2014 and guide every detail home.",
  },
] as const;

export function StepsSection({ onOpenModal }: StepsSectionProps) {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const leftEl = root.querySelector<HTMLElement>(".steps-left");
    const rows = Array.from(root.querySelectorAll<HTMLElement>(".steps-row"));

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      leftEl?.classList.add("is-visible");
      rows.forEach((r) => r.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            leftEl?.classList.add("is-visible");
            rows.forEach((row, idx) => {
              row.style.transitionDelay = `${(idx + 1) * 110}ms`;
              row.classList.add("is-visible");
            });
            observer.disconnect();
          }
        });
      },
      { threshold: 0.18 }
    );

    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="steps-section" ref={rootRef} className="steps-section" aria-labelledby="steps-heading">
      <div className="container">
        <div className="steps-grid">
          <div className="steps-left">
            <h2 id="steps-heading" className="steps-heading">
              Property,
              <span className="steps-heading-muted">Reimagined.</span>
            </h2>

            <button type="button" className="button-round color-primary" onClick={onOpenModal}>
              <div className="button-content">
                <div className="button-round-text">
                  <span data-text="Begin Your Search">Begin Your Search</span>
                </div>
                <span className="button-icon-after">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <path
                      fill="currentColor"
                      d="m20.78 12.531-6.75 6.75a.75.75 0 1 1-1.06-1.061l5.47-5.47H3.75a.75.75 0 1 1 0-1.5h14.69l-5.47-5.469a.75.75 0 1 1 1.06-1.061l6.75 6.75a.75.75 0 0 1 0 1.061"
                    />
                  </svg>
                </span>
              </div>
            </button>
          </div>

          <div className="steps-right">
            <div className="steps-label">Steps:</div>
            <div className="steps-list">
              {STEPS.map((step) => (
                <div key={step.num} className="steps-row">
                  <span className="steps-num">{step.num}</span>
                  <p className="steps-text">
                    {step.title} <span className="steps-desc">{step.desc}</span>
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
