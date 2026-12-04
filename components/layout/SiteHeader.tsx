"use client";

import { useEffect, useRef, useState } from "react";
import { useTheme } from "@/components/ThemeProvider";
import { Moon, Sun } from "lucide-react";

type DrawerSubmenuKey = "join" | "paperwork" | "resources" | "company" | null;

export function SiteHeader() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);
  const [expandedSubmenu] = useState<DrawerSubmenuKey>(null);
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
      setIsScrolled(y > 40);
      setIsHidden(y > 120 && y > lastScrollY);
      lastScrollY = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && drawerOpen) {
        closeDrawer();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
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

  return (
    <>
      <header
        id="site-header"
        className={`header-wrapper header-transparent${isScrolled ? " header-scrolled" : ""}${isHidden ? " header-hidden" : ""}`}
      >
        <div className="container">
          <div className="header-content">
            <div className="header-logo">
              <a href="#" aria-label="A.H.M. GROUP Home">
                <span className="brand-wordmark">A.H.M.</span>
              </a>
            </div>

            <div className="header-nav" aria-hidden="true" />

            <div className="header-actions" style={{ display: "flex", alignItems: "center", gap: "2rem" }}>
              <button
                type="button"
                className="theme-toggle-btn"
                aria-label="Toggle dark mode"
                onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
              >
                {mounted && resolvedTheme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
              </button>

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
                  <span className="nav-drawer-sublink is-disabled" aria-disabled="true">New York City</span>
                  <span className="nav-drawer-sublink is-disabled" aria-disabled="true">Miami</span>
                  <span className="nav-drawer-sublink is-disabled" aria-disabled="true">East Hampton</span>
                  <span className="nav-drawer-sublink is-disabled" aria-disabled="true">Philadelphia</span>
                  <span className="nav-drawer-sublink is-disabled" aria-disabled="true">Boston (coming soon)</span>
                  <span className="nav-drawer-sublink is-disabled" aria-disabled="true">Hoboken</span>
                  <span className="nav-drawer-sublink is-disabled" aria-disabled="true">Saratoga</span>
                  <span className="nav-drawer-sublink is-disabled" aria-disabled="true">Staten Island</span>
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
                  <span className="nav-drawer-sublink is-disabled" aria-disabled="true">Paperwork Overview</span>
                  <span className="nav-drawer-sublink is-disabled" aria-disabled="true">Mortgage Services</span>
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
                  <span className="nav-drawer-sublink is-disabled" aria-disabled="true">Blog</span>
                  <span className="nav-drawer-sublink is-disabled" aria-disabled="true">Guides</span>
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
                  <a className="nav-drawer-sublink" href="#about-section" onClick={closeDrawer}>About Us</a>
                  <a className="nav-drawer-sublink" href="#site-footer" onClick={closeDrawer}>Contact</a>
                </div>
              </div>
            </div>
          </nav>

          <div className="nav-drawer-footer">
            <h3 className="nav-drawer-social-title">Follow Us</h3>
            <div className="nav-drawer-socials">
              <a
                className="nav-drawer-social-link"
                aria-label="Instagram"
                aria-disabled="true"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                }}
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <rect width="16" height="16" x="4" y="4" rx="4.5" stroke="currentColor" strokeWidth="1.5" />
                  <circle cx="12" cy="12" r="3.5" stroke="currentColor" strokeWidth="1.5" />
                  <circle cx="16.8" cy="7.2" r="0.9" fill="currentColor" />
                </svg>
              </a>
              <a
                className="nav-drawer-social-link"
                aria-label="Facebook"
                aria-disabled="true"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                }}
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <path stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" d="M14.5 8H16V5h-2a4 4 0 0 0-4 4v2H8v3h2v6h3v-6h2.5l.5-3H13V9a1 1 0 0 1 1-1z" />
                </svg>
              </a>
              <a
                className="nav-drawer-social-link"
                aria-label="LinkedIn"
                aria-disabled="true"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                }}
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <path stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" d="M8 10v7M8 7.5v.01M12 17v-7m0 2.2A2.8 2.8 0 0 1 17 14v3" />
                </svg>
              </a>
              <a
                className="nav-drawer-social-link"
                aria-label="YouTube"
                aria-disabled="true"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                }}
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <rect width="18" height="12.5" x="3" y="5.75" rx="3.2" stroke="currentColor" strokeWidth="1.5" />
                  <path fill="currentColor" d="M10.5 9.6v4.8l4.2-2.4z" />
                </svg>
              </a>
              <a
                className="nav-drawer-social-link"
                aria-label="X"
                aria-disabled="true"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                }}
              >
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
