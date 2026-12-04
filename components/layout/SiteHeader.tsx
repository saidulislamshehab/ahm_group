"use client";

import { useEffect, useState } from "react";

type DropdownKey = "join" | "paperwork" | "resources" | "about" | null;

export function SiteHeader() {
  const [isHidden, setIsHidden] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<DropdownKey>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    let lastScrollY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setIsHidden(y > 120 && y > lastScrollY);
      lastScrollY = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const close = () => setOpenDropdown(null);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenDropdown(null);
    };
    document.addEventListener("click", close);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("click", close);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const toggleDropdown = (key: Exclude<DropdownKey, null>, e: React.MouseEvent) => {
    e.stopPropagation();
    setOpenDropdown((prev) => (prev === key ? null : key));
  };

  return (
    <>
      <header
        id="site-header"
        className={`header-wrapper header-transparent${isHidden ? " header-hidden" : ""}`}
      >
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
                  aria-haspopup="menu"
                  aria-expanded={openDropdown === "join"}
                  onClick={(e) => toggleDropdown("join", e)}
                >
                  <span data-text="Join">Join</span>
                  <div className={`header-nav-arrow${openDropdown === "join" ? " is-rotated" : ""}`}>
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
                <div
                  id="menu-join"
                  className={`drop-menu${openDropdown === "join" ? " is-open" : ""}`}
                  role="menu"
                >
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
                  aria-haspopup="menu"
                  aria-expanded={openDropdown === "paperwork"}
                  onClick={(e) => toggleDropdown("paperwork", e)}
                >
                  <span data-text="Paperwork">Paperwork</span>
                  <div className={`header-nav-arrow${openDropdown === "paperwork" ? " is-rotated" : ""}`}>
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
                <div
                  id="menu-paperwork"
                  className={`drop-menu${openDropdown === "paperwork" ? " is-open" : ""}`}
                  role="menu"
                >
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
                  aria-haspopup="menu"
                  aria-expanded={openDropdown === "resources"}
                  onClick={(e) => toggleDropdown("resources", e)}
                >
                  <span data-text="Resources">Resources</span>
                  <div className={`header-nav-arrow${openDropdown === "resources" ? " is-rotated" : ""}`}>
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
                <div
                  id="menu-resources"
                  className={`drop-menu${openDropdown === "resources" ? " is-open" : ""}`}
                  role="menu"
                >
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
                  aria-haspopup="menu"
                  aria-expanded={openDropdown === "about"}
                  onClick={(e) => toggleDropdown("about", e)}
                >
                  <span data-text="About">About</span>
                  <div className={`header-nav-arrow${openDropdown === "about" ? " is-rotated" : ""}`}>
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
                <div
                  id="menu-about"
                  className={`drop-menu${openDropdown === "about" ? " is-open" : ""}`}
                  role="menu"
                >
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

            <button
              id="burger-btn"
              type="button"
              className={`burger-btn${mobileOpen ? " is-active" : ""}`}
              aria-label="Menu control"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              <span></span>
              <span></span>
            </button>
          </div>
        </div>
      </header>

      <div id="mobile-menu" className={`mobile-menu${mobileOpen ? " is-open" : ""}`}>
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
    </>
  );
}
