"use client";

import { useEffect, useRef, useState } from "react";

type DropdownKey = "join" | "paperwork" | "resources" | "about" | null;
type DrawerSubmenuKey = "join" | "paperwork" | "resources" | "company" | null;

export function SiteHeader() {
  const [isHidden, setIsHidden] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<DropdownKey>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [expandedSubmenu, setExpandedSubmenu] = useState<DrawerSubmenuKey>(null);
  const panelRef = useRef<HTMLElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  const openDrawer = (trigger: HTMLButtonElement) => {
    lastTriggerRef.current = trigger;
    setDrawerOpen(true);
    requestAnimationFrame(() => {
      closeBtnRef.current?.focus({ preventScroll: true });
    });
  };

  const closeDrawer = () => {
    if (lastTriggerRef.current) {
      lastTriggerRef.current.focus({ preventScroll: true });
    } else if (document.activeElement instanceof HTMLElement && panelRef.current?.contains(document.activeElement)) {
      document.activeElement.blur();
    }
    setDrawerOpen(false);
  };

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
      if (e.key === "Escape") {
        setOpenDropdown(null);
        if (drawerOpen) closeDrawer();
      }
    };
    document.addEventListener("click", close);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("click", close);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [drawerOpen]);

  useEffect(() => {
    document.documentElement.style.overflow = drawerOpen ? "hidden" : "";
    document.body.style.overflow = drawerOpen ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
    };
  }, [drawerOpen]);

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
              <button
                type="button"
                className="menu-trigger-btn"
                data-menu-open=""
                aria-label="Open navigation menu"
                aria-controls="nav-drawer-panel"
                aria-expanded={drawerOpen}
                onClick={(e) => {
                  e.stopPropagation();
                  if (drawerOpen) closeDrawer();
                  else openDrawer(e.currentTarget);
                }}
              >
                <span>MENU</span>
                <span className="menu-trigger-lines" aria-hidden="true">
                  <span></span>
                  <span></span>
                </span>
              </button>
            </div>

            <button
              type="button"
              className="burger-btn"
              data-menu-open=""
              aria-label="Open navigation menu"
              aria-controls="nav-drawer-panel"
              aria-expanded={drawerOpen}
              onClick={(e) => {
                e.stopPropagation();
                if (drawerOpen) closeDrawer();
                else openDrawer(e.currentTarget);
              }}
            >
              <span></span>
              <span></span>
            </button>
          </div>
        </div>
      </header>

      <div
        id="nav-drawer-overlay"
        className={`nav-drawer-overlay${drawerOpen ? " is-open" : ""}`}
        aria-hidden={!drawerOpen}
        onClick={(e) => {
          if (panelRef.current && !panelRef.current.contains(e.target as Node)) {
            closeDrawer();
          }
        }}
      >
        <aside
          ref={panelRef}
          id="nav-drawer-panel"
          className="nav-drawer-panel"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
        >
          <div className="nav-drawer-header">
            <button
              ref={closeBtnRef}
              id="nav-drawer-close"
              type="button"
              className="nav-drawer-close"
              aria-label="Close navigation menu"
              onClick={closeDrawer}
            >
              <span>CLOSE</span>
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" aria-hidden="true">
                <path stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>

          <nav className="nav-drawer-nav" aria-label="Drawer navigation">
            <div className="nav-drawer-item" style={{ ["--item-index" as string]: 0 }}>
              <a className="nav-drawer-link" href="#hero-root" onClick={closeDrawer}>
                Home
              </a>
            </div>

            <div className="nav-drawer-item" style={{ ["--item-index" as string]: 1 }}>
              <a className="nav-drawer-link" href="#about-section" onClick={closeDrawer}>
                About
              </a>
            </div>

            <div className="nav-drawer-item" style={{ ["--item-index" as string]: 2 }}>
              <a
                className="nav-drawer-link"
                href="https://www.findrealestate.com/search"
                data-drawer-disabled="true"
                aria-disabled="true"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                }}
              >
                Search
              </a>
            </div>

            <div className="nav-drawer-item" style={{ ["--item-index" as string]: 3 }}>
              <a
                className="nav-drawer-link"
                href="https://www.findrealestate.com/neighborhoods"
                data-drawer-disabled="true"
                aria-disabled="true"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                }}
              >
                Neighborhoods
              </a>
            </div>

            <div className="nav-drawer-item" style={{ ["--item-index" as string]: 4 }}>
              <a
                className="nav-drawer-link"
                href="https://www.findrealestate.com/agents"
                data-drawer-disabled="true"
                aria-disabled="true"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                }}
              >
                Agents
              </a>
            </div>

            <div className="nav-drawer-item" style={{ ["--item-index" as string]: 5 }}>
              <button
                type="button"
                className="nav-drawer-subtoggle"
                data-drawer-disabled="true"
                aria-disabled="true"
                aria-expanded={expandedSubmenu === "join"}
                aria-controls="drawer-sub-join"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                }}
              >
                <span>Join</span>
                <span className="nav-drawer-arrow" aria-hidden="true">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <path stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" d="M6 9l6 6 6-6" />
                  </svg>
                </span>
              </button>
              <div id="drawer-sub-join" className={`nav-drawer-submenu${expandedSubmenu === "join" ? " is-expanded" : ""}`}>
                <div className="nav-drawer-submenu-inner">
                  <a className="nav-drawer-sublink" href="https://www.findrealestate.com/join/new-york-city">New York City</a>
                  <a className="nav-drawer-sublink" href="https://www.findrealestate.com/join/miami">Miami</a>
                  <a className="nav-drawer-sublink" href="https://www.findrealestate.com/join/east-hampton">East Hampton</a>
                  <a className="nav-drawer-sublink" href="https://www.findrealestate.com/join/philadelphia">Philadelphia</a>
                  <span className="nav-drawer-sublink is-disabled" aria-disabled="true">Boston (coming soon)</span>
                  <a className="nav-drawer-sublink" href="https://www.findrealestate.com/join/hoboken">Hoboken</a>
                  <a className="nav-drawer-sublink" href="https://www.findrealestate.com/join/saratoga">Saratoga</a>
                  <a className="nav-drawer-sublink" href="https://www.findrealestate.com/join/staten-island">Staten Island</a>
                </div>
              </div>
            </div>

            <div className="nav-drawer-item" style={{ ["--item-index" as string]: 6 }}>
              <button
                type="button"
                className="nav-drawer-subtoggle"
                data-drawer-disabled="true"
                aria-disabled="true"
                aria-expanded={expandedSubmenu === "paperwork"}
                aria-controls="drawer-sub-paperwork"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                }}
              >
                <span>Paperwork</span>
                <span className="nav-drawer-arrow" aria-hidden="true">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <path stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" d="M6 9l6 6 6-6" />
                  </svg>
                </span>
              </button>
              <div id="drawer-sub-paperwork" className={`nav-drawer-submenu${expandedSubmenu === "paperwork" ? " is-expanded" : ""}`}>
                <div className="nav-drawer-submenu-inner">
                  <a className="nav-drawer-sublink" href="https://www.findrealestate.com/paperwork">Paperwork Overview</a>
                  <a className="nav-drawer-sublink" href="https://www.findrealestate.com/mortgage-services">Mortgage Services</a>
                </div>
              </div>
            </div>

            <div className="nav-drawer-item" style={{ ["--item-index" as string]: 7 }}>
              <button
                type="button"
                className="nav-drawer-subtoggle"
                data-drawer-disabled="true"
                aria-disabled="true"
                aria-expanded={expandedSubmenu === "resources"}
                aria-controls="drawer-sub-resources"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                }}
              >
                <span>Resources</span>
                <span className="nav-drawer-arrow" aria-hidden="true">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <path stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" d="M6 9l6 6 6-6" />
                  </svg>
                </span>
              </button>
              <div id="drawer-sub-resources" className={`nav-drawer-submenu${expandedSubmenu === "resources" ? " is-expanded" : ""}`}>
                <div className="nav-drawer-submenu-inner">
                  <a className="nav-drawer-sublink" href="https://www.findrealestate.com/blog">Blog</a>
                  <a className="nav-drawer-sublink" href="https://www.findrealestate.com/guides">Guides</a>
                </div>
              </div>
            </div>

            <div className="nav-drawer-item" style={{ ["--item-index" as string]: 8 }}>
              <button
                type="button"
                className="nav-drawer-subtoggle"
                data-drawer-disabled="true"
                aria-disabled="true"
                aria-expanded={expandedSubmenu === "company"}
                aria-controls="drawer-sub-company"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                }}
              >
                <span>Company</span>
                <span className="nav-drawer-arrow" aria-hidden="true">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <path stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" d="M6 9l6 6 6-6" />
                  </svg>
                </span>
              </button>
              <div id="drawer-sub-company" className={`nav-drawer-submenu${expandedSubmenu === "company" ? " is-expanded" : ""}`}>
                <div className="nav-drawer-submenu-inner">
                  <a className="nav-drawer-sublink" href="https://www.findrealestate.com/about">About Us</a>
                  <a className="nav-drawer-sublink" href="https://www.findrealestate.com/contact">Contact</a>
                </div>
              </div>
            </div>
          </nav>

          <div className="nav-drawer-footer">
            <h3 className="nav-drawer-social-title">Follow Us</h3>
            <div className="nav-drawer-socials">
              <a className="nav-drawer-social-link" href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <rect width="16" height="16" x="4" y="4" rx="4.5" stroke="currentColor" strokeWidth="1.5" />
                  <circle cx="12" cy="12" r="3.5" stroke="currentColor" strokeWidth="1.5" />
                  <circle cx="16.8" cy="7.2" r="0.9" fill="currentColor" />
                </svg>
              </a>
              <a className="nav-drawer-social-link" href="https://www.facebook.com/" target="_blank" rel="noreferrer" aria-label="Facebook">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <path stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" d="M14.5 8H16V5h-2a4 4 0 0 0-4 4v2H8v3h2v6h3v-6h2.5l.5-3H13V9a1 1 0 0 1 1-1z" />
                </svg>
              </a>
              <a className="nav-drawer-social-link" href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <path stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" d="M8 10v7M8 7.5v.01M12 17v-7m0 2.2A2.8 2.8 0 0 1 17 14v3" />
                </svg>
              </a>
              <a className="nav-drawer-social-link" href="https://www.youtube.com/" target="_blank" rel="noreferrer" aria-label="YouTube">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <rect width="18" height="12.5" x="3" y="5.75" rx="3.2" stroke="currentColor" strokeWidth="1.5" />
                  <path fill="currentColor" d="M10.5 9.6v4.8l4.2-2.4z" />
                </svg>
              </a>
              <a className="nav-drawer-social-link" href="https://x.com/" target="_blank" rel="noreferrer" aria-label="X">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <path stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" d="M5 5l14 14M19 5L5 19" />
                </svg>
              </a>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}
