import Script from "next/script";

export default function Home() {
  return (
    <>
      <header id="site-header" className="header-wrapper header-transparent">
        <div className="container">
          <div className="header-content">
            <div className="header-logo">
              <a href="#" aria-label="A.H.M. GROUP Home">
                <span className="brand-wordmark">A.H.M.</span>
              </a>
            </div>

            <nav className="header-nav" aria-label="Primary navigation">
              <div className="header-nav-item">
                <a href="https://www.findrealestate.com/search">
                  <span data-text="Search">Search</span>
                </a>
              </div>
              <div className="header-nav-item">
                <a href="https://www.findrealestate.com/neighborhoods">
                  <span data-text="Neighborhoods">Neighborhoods</span>
                </a>
              </div>
              <div className="header-nav-item">
                <a href="https://www.findrealestate.com/agents">
                  <span data-text="Agents">Agents</span>
                </a>
              </div>

              <div className="header-nav-dropdown">
                <button
                  type="button"
                  className="header-nav-item"
                  data-dropdown-toggle="menu-join"
                  aria-haspopup="menu"
                  aria-expanded="false"
                >
                  <span data-text="Join">Join</span>
                  <div className="header-nav-arrow">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <path
                        fill="currentColor"
                        fillRule="evenodd"
                        d="M17.566 9.431a.8.8 0 0 1 .005 1.131l-1.78 1.797c-.669.674-1.218 1.229-1.708 1.622-.51.41-1.034.712-1.665.792a3.3 3.3 0 0 1-.83 0c-.63-.08-1.154-.382-1.665-.792-.49-.393-1.04-.948-1.707-1.622l-1.781-1.797A.8.8 0 0 1 7.57 9.436L9.32 11.2c.71.716 1.195 1.205 1.606 1.535.398.32.648.424.866.452q.211.027.424 0c.219-.028.468-.133.866-.452.41-.33.897-.819 1.607-1.535l1.747-1.763a.8.8 0 0 1 1.131-.005"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                </button>
                <div id="menu-join" className="drop-menu" role="menu">
                  <a className="drop-menu-item" href="https://www.findrealestate.com/join/new-york-city" role="menuitem">
                    New York City
                  </a>
                  <a className="drop-menu-item" href="https://www.findrealestate.com/join/miami" role="menuitem">
                    Miami
                  </a>
                  <a className="drop-menu-item" href="https://www.findrealestate.com/join/east-hampton" role="menuitem">
                    East Hampton
                  </a>
                  <a className="drop-menu-item" href="https://www.findrealestate.com/join/philadelphia" role="menuitem">
                    Philadelphia
                  </a>
                  <span className="drop-menu-item is-disabled" aria-disabled="true" role="menuitem">
                    Boston (coming soon)
                  </span>
                  <a className="drop-menu-item" href="https://www.findrealestate.com/join/hoboken" role="menuitem">
                    Hoboken
                  </a>
                  <a className="drop-menu-item" href="https://www.findrealestate.com/join/saratoga" role="menuitem">
                    Saratoga
                  </a>
                  <a className="drop-menu-item" href="https://www.findrealestate.com/join/staten-island" role="menuitem">
                    Staten Island
                  </a>
                </div>
              </div>

              <div className="header-nav-dropdown">
                <button
                  type="button"
                  className="header-nav-item"
                  data-dropdown-toggle="menu-paperwork"
                  aria-haspopup="menu"
                  aria-expanded="false"
                >
                  <span data-text="Paperwork">Paperwork</span>
                  <div className="header-nav-arrow">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <path
                        fill="currentColor"
                        fillRule="evenodd"
                        d="M17.566 9.431a.8.8 0 0 1 .005 1.131l-1.78 1.797c-.669.674-1.218 1.229-1.708 1.622-.51.41-1.034.712-1.665.792a3.3 3.3 0 0 1-.83 0c-.63-.08-1.154-.382-1.665-.792-.49-.393-1.04-.948-1.707-1.622l-1.781-1.797A.8.8 0 0 1 7.57 9.436L9.32 11.2c.71.716 1.195 1.205 1.606 1.535.398.32.648.424.866.452q.211.027.424 0c.219-.028.468-.133.866-.452.41-.33.897-.819 1.607-1.535l1.747-1.763a.8.8 0 0 1 1.131-.005"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                </button>
                <div id="menu-paperwork" className="drop-menu" role="menu">
                  <a className="drop-menu-item" href="https://www.findrealestate.com/paperwork" role="menuitem">
                    Paperwork Overview
                  </a>
                  <a className="drop-menu-item" href="https://www.findrealestate.com/mortgage-services" role="menuitem">
                    Mortgage Services
                  </a>
                </div>
              </div>

              <div className="header-nav-dropdown">
                <button
                  type="button"
                  className="header-nav-item"
                  data-dropdown-toggle="menu-resources"
                  aria-haspopup="menu"
                  aria-expanded="false"
                >
                  <span data-text="Resources">Resources</span>
                  <div className="header-nav-arrow">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <path
                        fill="currentColor"
                        fillRule="evenodd"
                        d="M17.566 9.431a.8.8 0 0 1 .005 1.131l-1.78 1.797c-.669.674-1.218 1.229-1.708 1.622-.51.41-1.034.712-1.665.792a3.3 3.3 0 0 1-.83 0c-.63-.08-1.154-.382-1.665-.792-.49-.393-1.04-.948-1.707-1.622l-1.781-1.797A.8.8 0 0 1 7.57 9.436L9.32 11.2c.71.716 1.195 1.205 1.606 1.535.398.32.648.424.866.452q.211.027.424 0c.219-.028.468-.133.866-.452.41-.33.897-.819 1.607-1.535l1.747-1.763a.8.8 0 0 1 1.131-.005"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                </button>
                <div id="menu-resources" className="drop-menu" role="menu">
                  <a className="drop-menu-item" href="https://www.findrealestate.com/blog" role="menuitem">
                    Blog
                  </a>
                  <a className="drop-menu-item" href="https://www.findrealestate.com/guides" role="menuitem">
                    Guides
                  </a>
                </div>
              </div>

              <div className="header-nav-dropdown">
                <button
                  type="button"
                  className="header-nav-item"
                  data-dropdown-toggle="menu-about"
                  aria-haspopup="menu"
                  aria-expanded="false"
                >
                  <span data-text="About">About</span>
                  <div className="header-nav-arrow">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <path
                        fill="currentColor"
                        fillRule="evenodd"
                        d="M17.566 9.431a.8.8 0 0 1 .005 1.131l-1.78 1.797c-.669.674-1.218 1.229-1.708 1.622-.51.41-1.034.712-1.665.792a3.3 3.3 0 0 1-.83 0c-.63-.08-1.154-.382-1.665-.792-.49-.393-1.04-.948-1.707-1.622l-1.781-1.797A.8.8 0 0 1 7.57 9.436L9.32 11.2c.71.716 1.195 1.205 1.606 1.535.398.32.648.424.866.452q.211.027.424 0c.219-.028.468-.133.866-.452.41-.33.897-.819 1.607-1.535l1.747-1.763a.8.8 0 0 1 1.131-.005"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                </button>
                <div id="menu-about" className="drop-menu" role="menu">
                  <a className="drop-menu-item" href="https://www.findrealestate.com/about" role="menuitem">
                    About Us
                  </a>
                  <a className="drop-menu-item" href="https://www.findrealestate.com/contact" role="menuitem">
                    Contact
                  </a>
                </div>
              </div>
            </nav>

            <div className="header-actions">
              <a className="button-round color-primary" href="https://app.findrealestate.com/login">
                <div className="button-content">
                  <div className="button-round-text">
                    <span data-text="Sign In">Sign In</span>
                  </div>
                </div>
              </a>
            </div>

            <button id="burger-btn" className="burger-btn" aria-label="Menu control" aria-expanded="false">
              <span></span>
              <span></span>
            </button>
          </div>
        </div>
      </header>

      <div id="mobile-menu" className="mobile-menu">
        <a className="mobile-menu-item" href="https://www.findrealestate.com/search">
          Search
        </a>
        <a className="mobile-menu-item" href="https://www.findrealestate.com/neighborhoods">
          Neighborhoods
        </a>
        <a className="mobile-menu-item" href="https://www.findrealestate.com/agents">
          Agents
        </a>
        <a className="mobile-menu-item" href="https://www.findrealestate.com/join/new-york-city">
          Join
        </a>
        <a className="mobile-menu-item" href="https://www.findrealestate.com/paperwork">
          Paperwork
        </a>
        <a className="mobile-menu-item" href="https://www.findrealestate.com/blog">
          Resources
        </a>
        <a className="mobile-menu-item" href="https://www.findrealestate.com/about">
          About
        </a>
        <div style={{ marginTop: "auto" }}>
          <a
            className="button-round color-primary"
            style={{ width: "100%", textAlign: "center" }}
            href="https://app.findrealestate.com/login"
          >
            <div className="button-content">
              <div className="button-round-text">
                <span data-text="Sign In">Sign In</span>
              </div>
            </div>
          </a>
        </div>
      </div>

      <main>
        <section id="hero-root" className="hero-root">
          <div className="hero-top">
            <div className="hero-bg">
              <div id="hero-back" className="hero-back">
                <img src="/assets/images/back.jpg" alt="" width={3840} height={2612} decoding="async" />
              </div>

              <div id="hero-house" className="hero-house">
                <img src="/assets/images/house.png" alt="" width={3840} height={3416} decoding="async" />
              </div>

              <div id="hero-composite" className="hero-composite">
                <div id="hero-composite-house" className="hero-house">
                  <img src="/assets/images/house.png" alt="" width={3840} height={3416} decoding="async" />
                </div>
              </div>

              <div className="hero-clouds">
                <div id="hero-cloud-left" className="hero-cloud">
                  <img src="/assets/images/cloud.png" alt="" width={2248} height={954} decoding="async" />
                </div>
                <div id="hero-cloud-right" className="hero-cloud">
                  <img src="/assets/images/cloud.png" alt="" width={2248} height={954} decoding="async" />
                </div>
              </div>

              <div id="hero-logo" className="hero-logo">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 977 423">
                  <g>
                    <text
                      x="488.5"
                      y="245"
                      textAnchor="middle"
                      fontFamily="Arial, Helvetica, sans-serif"
                      fontWeight="900"
                      fontSize="255"
                      letterSpacing="-6"
                    >
                      A.H.M.
                    </text>
                    <text
                      x="488.5"
                      y="388"
                      textAnchor="middle"
                      fontFamily="Arial, Helvetica, sans-serif"
                      fontWeight="700"
                      fontSize="112"
                      letterSpacing="12"
                    >
                      GROUP
                    </text>
                  </g>
                </svg>
              </div>

              <div id="hero-smoke-top" className="hero-smoke">
                <img src="/assets/images/smoke.png" alt="" width={3840} height={1240} decoding="async" />
              </div>
            </div>

            <div id="hero-content" className="hero-content">
              <div className="container">
                <div id="hero-title" className="hero-title">
                  <h1>Find What Moves You</h1>
                </div>
                <div id="hero-text" className="hero-text">
                  <p>
                    Expert agents. Real guidance. <span className="em">A clear path to find what’s next.</span>
                  </p>
                </div>
                <div id="hero-actions" className="hero-actions">
                  <div>
                    <button
                      id="find-properties-btn"
                      type="button"
                      className="button-round color-primary"
                      aria-haspopup="dialog"
                      aria-expanded="false"
                    >
                      <div className="button-content">
                        <div className="button-round-text">
                          <span data-text="Find Properties">Find Properties</span>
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
                </div>
              </div>
            </div>
          </div>

          <div>
            <div className="hero-overlap">
              <div className="hero-smoke">
                <img src="/assets/images/smoke.png" alt="" width={3840} height={1240} decoding="async" />
              </div>
              <div className="hero-overlay"></div>
            </div>
          </div>
        </section>

        <section id="about-section" className="about-section" aria-labelledby="about-heading">
          <div className="container">
            <div className="about-chapter-bar about-reveal">
              <span>01 / ABOUT A.H.M. GROUP</span>
              <span>ARCHITECTURE &middot; ADVISORY &middot; LIVING</span>
            </div>

            <div className="about-intro-grid">
              <h2 id="about-heading" className="about-heading about-reveal">
                <span className="about-heading-line">
                  <span className="about-heading-upright">Spaces Built</span>
                </span>
                <span className="about-heading-line">
                  <span className="about-heading-italic">with quiet conviction.</span>
                </span>
              </h2>

              <div className="about-copy-col about-reveal about-reveal--delay-1">
                <p className="about-lead">
                  Architecture that moves with you. Guidance rooted in clarity, craft, and lasting value.
                </p>
                <p className="about-body">
                  At A.H.M. GROUP, we curate residential and commercial landmarks defined by natural light, generous
                  proportion, and enduring detail&mdash;connecting discerning buyers and investors with spaces that
                  elevate everyday life.
                </p>
                <div className="about-signature">A.H.M. GROUP &middot; REAL ESTATE ADVISORY</div>
              </div>
            </div>

            <div className="about-stage-wrap about-reveal about-reveal--delay-2">
              <div className="about-floating-card">
                <img
                  src="/assets/images/about/tower-night.avif"
                  alt="Illuminated modern residential tower at dusk"
                  width={395}
                  height={263}
                  loading="lazy"
                  decoding="async"
                />
                <span className="about-floating-tag">Landmark Portfolio</span>
              </div>

              <div className="about-marquee-band">
                <div className="about-marquee about-marquee--back" aria-hidden="true">
                  <div className="about-marquee-track">
                    <span>
                      PRIME LOCATIONS &middot; ARCHITECTURAL CRAFT &middot; UNCOMPROMISING QUALITY &middot; ENDURING
                      VALUE &middot; BESPOKE ADVISORY &middot;
                    </span>
                    <span>
                      PRIME LOCATIONS &middot; ARCHITECTURAL CRAFT &middot; UNCOMPROMISING QUALITY &middot; ENDURING
                      VALUE &middot; BESPOKE ADVISORY &middot;
                    </span>
                  </div>
                </div>

                <div className="about-marquee about-marquee--front" aria-hidden="true">
                  <div className="about-marquee-track">
                    <span>
                      PRIME LOCATIONS &middot; ARCHITECTURAL CRAFT &middot; UNCOMPROMISING QUALITY &middot; ENDURING
                      VALUE &middot; BESPOKE ADVISORY &middot;
                    </span>
                    <span>
                      PRIME LOCATIONS &middot; ARCHITECTURAL CRAFT &middot; UNCOMPROMISING QUALITY &middot; ENDURING
                      VALUE &middot; BESPOKE ADVISORY &middot;
                    </span>
                  </div>
                </div>

                <div className="about-showcase">
                  <div className="about-showcase-slides">
                    <div
                      className="about-slide is-active"
                      data-eyebrow="01 / INTERIORS"
                      data-title="Spaces that flow with light and proportion"
                    >
                      <img
                        src="/assets/images/about/interior-living.webp"
                        alt="Integrated modern living and kitchen interior with warm wood paneling"
                        width={1280}
                        height={720}
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                    <div
                      className="about-slide"
                      data-eyebrow="02 / RESIDENCES"
                      data-title="Crafted for a life, extraordinary"
                    >
                      <img
                        src="/assets/images/about/interior-dining.webp"
                        alt="Contemporary dining and living room with bespoke architectural lighting"
                        width={1280}
                        height={720}
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                    <div
                      className="about-slide"
                      data-eyebrow="03 / SANCTUARY"
                      data-title="Where city energy meets serene outdoor living"
                    >
                      <img
                        src="/assets/images/about/terrace-garden.webp"
                        alt="Landscaped architectural terrace garden"
                        width={1280}
                        height={720}
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                  </div>
                  <div className="about-showcase-scrim"></div>
                  <div className="about-showcase-overlay">
                    <div>
                      <div className="about-showcase-eyebrow" data-about-eyebrow>
                        01 / INTERIORS
                      </div>
                      <h3 className="about-showcase-title" data-about-caption>
                        Spaces that flow with light and proportion
                      </h3>
                    </div>
                  </div>
                </div>
              </div>

              <div className="about-controls-bar">
                <div className="about-progress-group">
                  <span className="about-counter" data-about-counter>
                    01 / 03
                  </span>
                  <div className="about-progress-tracks" role="group" aria-label="Select architectural highlight">
                    <button type="button" className="about-progress-btn is-active" aria-label="Slide 1" aria-pressed="true" />
                    <button type="button" className="about-progress-btn" aria-label="Slide 2" aria-pressed="false" />
                    <button type="button" className="about-progress-btn" aria-label="Slide 3" aria-pressed="false" />
                  </div>
                </div>

                <div className="about-nav-actions">
                  <div className="about-arrow-group">
                    <button type="button" className="about-square-btn" data-about-prev aria-label="Previous highlight">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <path
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M19 12H5m0 0 6 6m-6-6 6-6"
                        />
                      </svg>
                    </button>
                    <button type="button" className="about-square-btn" data-about-next aria-label="Next highlight">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <path
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M5 12h14m0 0-6 6m6-6-6-6"
                        />
                      </svg>
                    </button>
                  </div>

                  <a className="button-round color-primary" href="https://www.findrealestate.com/about">
                    <div className="button-content">
                      <div className="button-round-text">
                        <span data-text="Our Story">Our Story</span>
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
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <div id="find-properties-modal" className="modal-overlay" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <div className="modal-dialog">
          <button id="modal-close-btn" className="modal-close" type="button" aria-label="Close dialog">
            &times;
          </button>
          <h2 id="modal-title" className="modal-title">
            Find properties with AI
          </h2>
          <p className="modal-subtitle">
            Chat with our AI for a minute and get your own page of places, with new ones every day.
          </p>
          <form id="find-properties-form" className="modal-form">
            <input className="modal-input" type="text" name="name" placeholder="Your name" required />
            <input className="modal-input" type="tel" name="phone" placeholder="Mobile phone" required />
            <input className="modal-input" type="email" name="email" placeholder="Email" required />
            <div className="modal-actions">
              <button type="submit" className="button-round color-primary">
                <div className="button-content">
                  <div className="button-round-text">
                    <span data-text="Next">Next</span>
                  </div>
                </div>
              </button>
            </div>
          </form>
        </div>
      </div>

      <Script src="/js/main.js" strategy="afterInteractive" />
      <Script src="/js/about.js" strategy="afterInteractive" />
    </>
  );
}
