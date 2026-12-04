(() => {
  function initMenuDrawer() {
    const overlay = document.getElementById("nav-drawer-overlay");
    const panel = document.getElementById("nav-drawer-panel");
    const openBtns = Array.from(document.querySelectorAll("[data-menu-open]"));
    const closeBtn = document.getElementById("nav-drawer-close");
    const subToggles = Array.from(document.querySelectorAll("[data-drawer-subtoggle]"));
    const anchorLinks = Array.from(document.querySelectorAll("[data-drawer-close-on-click]"));

    if (!overlay || !panel) return;

    let lastTrigger = null;

    function openDrawer(trigger) {
      lastTrigger = trigger || null;
      overlay.classList.add("is-open");
      overlay.setAttribute("aria-hidden", "false");
      openBtns.forEach((btn) => btn.setAttribute("aria-expanded", "true"));
      document.documentElement.style.overflow = "hidden";
      document.body.style.overflow = "hidden";
      if (closeBtn) closeBtn.focus({ preventScroll: true });
    }

    function closeDrawer() {
      if (lastTrigger && typeof lastTrigger.focus === "function") {
        lastTrigger.focus({ preventScroll: true });
      } else if (document.activeElement && overlay.contains(document.activeElement)) {
        document.activeElement.blur();
      }
      overlay.classList.remove("is-open");
      overlay.setAttribute("aria-hidden", "true");
      openBtns.forEach((btn) => btn.setAttribute("aria-expanded", "false"));
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
    }

    openBtns.forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        if (overlay.classList.contains("is-open")) {
          closeDrawer();
        } else {
          openDrawer(btn);
        }
      });
    });

    if (closeBtn) {
      closeBtn.addEventListener("click", closeDrawer);
    }

    // Click outside the panel closes the drawer
    overlay.addEventListener("click", (e) => {
      if (!panel.contains(e.target)) {
        closeDrawer();
      }
    });

    // Escape key closes the drawer
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && overlay.classList.contains("is-open")) {
        closeDrawer();
      }
    });

    // Temporarily disabled drawer items (preserve visuals & structure, block click action)
    const disabledItems = Array.from(panel.querySelectorAll('[data-drawer-disabled="true"]'));
    disabledItems.forEach((item) => {
      item.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
      });
    });

    // Expandable submenus with animated arrow rotation
    subToggles.forEach((toggle) => {
      toggle.addEventListener("click", () => {
        if (toggle.getAttribute("data-drawer-disabled") === "true") return;
        const targetId = toggle.getAttribute("data-drawer-subtoggle");
        const submenu = targetId ? document.getElementById(targetId) : null;
        if (!submenu) return;

        const isExpanded = toggle.getAttribute("aria-expanded") === "true";

        // Collapse other open submenus for clean vertical rhythm
        subToggles.forEach((other) => {
          if (other !== toggle) {
            other.setAttribute("aria-expanded", "false");
            const otherId = other.getAttribute("data-drawer-subtoggle");
            const otherMenu = otherId ? document.getElementById(otherId) : null;
            if (otherMenu) otherMenu.classList.remove("is-expanded");
          }
        });

        toggle.setAttribute("aria-expanded", isExpanded ? "false" : "true");
        submenu.classList.toggle("is-expanded", !isExpanded);
      });
    });

    // Close drawer when clicking in-page anchor links (Home, About)
    anchorLinks.forEach((link) => {
      link.addEventListener("click", closeDrawer);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initMenuDrawer);
  } else {
    initMenuDrawer();
  }
})();
