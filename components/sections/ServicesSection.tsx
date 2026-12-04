"use client";

import "./services.css";

interface ServicesSectionProps {
  onOpenModal: () => void;
}

const SERVICES = [
  {
    num: "1",
    title: "Buy",
    desc: "Acquire residences and commercial landmarks with dedicated advisory, transparent valuation, and end-to-end transaction support.",
    image: "/assets/interior-design/interior-01.webp",
    alt: "Modern residential living room interior",
  },
  {
    num: "2",
    title: "Sell",
    desc: "Position your property with editorial presentation, qualified buyer networks, and strategic negotiation to maximize value.",
    image: "/assets/building-development/building-01.jpg",
    alt: "Contemporary architectural residential tower",
  },
  {
    num: "3",
    title: "Rent",
    desc: "Explore curated residential suites and prime commercial spaces tailored to how you live, work, and grow.",
    image: "/assets/interior-design/interior-08.webp",
    alt: "Sunlit courtyard gallery apartment",
  },
] as const;

export function ServicesSection({ onOpenModal }: ServicesSectionProps) {
  return (
    <section id="services-section" className="services-section" aria-labelledby="services-heading">
      <div className="container">
        <div className="services-header">
          <span className="services-eyebrow">Services</span>
          <h2 id="services-heading" className="services-heading">
            How A.H.M. Group
            <span className="services-heading-muted">Can Help You</span>
          </h2>
        </div>
      </div>

      <div className="services-list">
        {SERVICES.map((item) => (
          <button
            key={item.title}
            type="button"
            className="services-row"
            onClick={onOpenModal}
            aria-label={`${item.title} with A.H.M. Group`}
          >
            <div className="services-row-bg" aria-hidden="true">
              <img src={item.image} alt={item.alt} loading="lazy" decoding="async" />
            </div>

            <div className="container">
              <div className="services-row-inner">
                <div className="services-row-left">
                  <span className="services-num">{item.num}</span>
                  <p className="services-desc">{item.desc}</p>
                </div>

                <span className="services-title">{item.title}</span>

                <span className="services-arrow" aria-hidden="true">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <path
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M4 12h16m0 0-6-6m6 6-6 6"
                    />
                  </svg>
                </span>
              </div>
            </div>
          </button>
        ))}
      </div>

      <div className="container">
        <div className="services-footer">
          <p className="services-footer-copy">
            Our dedicated advisors guide you through every stage of real estate{" "}
            <span className="services-footer-muted">with market clarity and architectural insight.</span>
          </p>

          <button type="button" className="services-cta-btn" onClick={onOpenModal}>
            <span>Get Started with A.H.M.</span>
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24">
              <path
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M5 12h14m0 0-5-5m5 5-5 5"
              />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
