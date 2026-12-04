"use client";

import { useEffect, useRef, useState } from "react";

interface FooterNavItem {
  label: string;
  href: string;
  enabled: boolean;
}

const FOOTER_NAV_ITEMS: FooterNavItem[] = [
  { label: "Home", href: "#hero-root", enabled: true },
  { label: "About Us", href: "#about-section", enabled: true },
  { label: "Developments", href: "#building-development-section", enabled: true },
  { label: "Interiors", href: "#interior-design-section", enabled: true },
  { label: "Client Portal", href: "#portal", enabled: false },
];

const FOOTER_SOCIALS = [
  { label: "Facebook", href: "https://facebook.com/", enabled: false },
  { label: "Instagram", href: "https://instagram.com/", enabled: false },
  { label: "Youtube", href: "https://youtube.com/", enabled: false },
  { label: "Linkedin", href: "https://linkedin.com/", enabled: false },
];

const LEGAL_LINKS = [
  "Terms",
  "Privacy policy",
  "Fair Housing Notice",
  "Accessibility",
  "Operating Procedure",
  "Press",
];

export function Footer() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [logoVisible, setLogoVisible] = useState(false);

  const logoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = logoRef.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      setLogoVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setLogoVisible(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = email.trim();
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);

    if (!isValid) {
      setError(true);
      setStatusMessage("Please enter a valid email address.");
      return;
    }

    setError(false);
    setStatusMessage("Thank you for subscribing to A.H.M. GROUP updates.");
    setEmail("");
  };

  return (
    <footer id="site-footer" className="footer-wrapper">
      <div className="container">
        <div className="footer-content">
          <div className="footer-newsletter-container">
            <div>
              <div className="footer-newsletter-title">Subscribe to our Newsletter!</div>
              <div className="footer-newsletter-form">
                <form onSubmit={handleSubmit} noValidate>
                  <div className="footer-input-container">
                    <div className={`footer-input-wrapper${error ? " is-error" : ""}`}>
                      <input
                        type="email"
                        className="footer-input"
                        placeholder="Enter address"
                        autoComplete="email"
                        name="email"
                        aria-label="Email address"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (error) setError(false);
                          if (statusMessage) setStatusMessage(null);
                        }}
                      />
                    </div>
                    <button
                      id="btn_newsletter_signup_footer"
                      type="submit"
                      className="footer-newsletter-submit-btn"
                      aria-label="Subscribe to newsletter"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" aria-hidden="true">
                        <path
                          fill="currentColor"
                          d="m20.78 12.531-6.75 6.75a.75.75 0 1 1-1.06-1.061l5.47-5.47H3.75a.75.75 0 1 1 0-1.5h14.69l-5.47-5.469a.75.75 0 1 1 1.06-1.061l6.75 6.75a.75.75 0 0 1 0 1.061"
                        />
                      </svg>
                    </button>
                  </div>
                  {statusMessage && (
                    <p className={`footer-newsletter-status${error ? " is-error" : ""}`} role="status">
                      {statusMessage}
                    </p>
                  )}
                </form>
              </div>
            </div>

            <div className="footer-contacts">
              <div data-contact="address" className="footer-contact">
                <div className="footer-contact-label">Head Office</div>
                <div className="footer-contact-value">
                  <div>House 42, Road 11, Banani,</div>
                  <div>Dhaka 1213, Bangladesh</div>
                </div>
              </div>

              <div data-contact="email" className="footer-contact">
                <div className="footer-contact-label">Email Us</div>
                <div className="footer-contact-value">
                  <a href="mailto:hello@ahmgroup.com">hello@ahmgroup.com</a>
                </div>
              </div>

              <div data-contact="phone" className="footer-contact">
                <div className="footer-contact-label">Call Us</div>
                <div className="footer-contact-value">
                  <a href="tel:+880255042180">
                    <span>+880 2 5504 2180</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="footer-links">
            <nav className="footer-nav" aria-label="Footer navigation">
              {FOOTER_NAV_ITEMS.map((item) => (
                <a
                  key={item.label}
                  className="footer-nav-link"
                  href={item.href}
                  aria-disabled={!item.enabled || undefined}
                  onClick={
                    item.enabled
                      ? undefined
                      : (e) => {
                          e.preventDefault();
                        }
                  }
                >
                  <span data-text={item.label}>{item.label}</span>
                </a>
              ))}
            </nav>

            <div className="footer-socials" aria-label="Social media">
              {FOOTER_SOCIALS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="footer-social-link"
                  aria-disabled={!social.enabled || undefined}
                  onClick={(e) => {
                    if (!social.enabled) e.preventDefault();
                  }}
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>

          <div ref={logoRef} className={`footer-logo${logoVisible ? " is-visible" : ""}`}>
            <span className="footer-brand-display" aria-label="A.H.M.">
              A.H.M.
            </span>
          </div>

          <div className="footer-copyright-container">
            <div className="footer-sublinks">
              {LEGAL_LINKS.map((label) => (
                <a
                  key={label}
                  href={`#${label.toLowerCase().replace(/\s+/g, "-")}`}
                  aria-disabled="true"
                  onClick={(e) => e.preventDefault()}
                >
                  {label}
                </a>
              ))}
            </div>
            <div>A.H.M. GROUP</div>
            <div>Copyright &copy; 2026</div>
          </div>
        </div>
      </div>
    </footer>
  );
}
