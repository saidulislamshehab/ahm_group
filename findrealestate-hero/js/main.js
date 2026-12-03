(() => {
  const heroRoot = document.getElementById("hero-root");
  const heroBack = document.getElementById("hero-back");
  const heroHouse = document.getElementById("hero-house");
  const heroHouseImg = heroHouse ? heroHouse.querySelector("img") : null;
  const heroComposite = document.getElementById("hero-composite");
  const heroCompositeHouse = document.getElementById("hero-composite-house");
  const heroCompositeHouseImg = heroCompositeHouse ? heroCompositeHouse.querySelector("img") : null;
  const cloudLeft = document.getElementById("hero-cloud-left");
  const cloudRight = document.getElementById("hero-cloud-right");
  const heroLogo = document.getElementById("hero-logo");
  const heroLogoPaths = heroLogo ? Array.from(heroLogo.querySelectorAll("svg path, svg text")) : [];
  const heroSmokeTop = document.getElementById("hero-smoke-top");
  const heroContent = document.getElementById("hero-content");
  const heroTitle = document.getElementById("hero-title");
  const heroText = document.getElementById("hero-text");
  const heroActions = document.getElementById("hero-actions");
  const header = document.getElementById("site-header");

  const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const seg = (p, start, duration) => clamp((p - start) / duration, 0, 1);
  const easeExpoOut = (t) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));

  // Prepare SVG paths for DrawSVG scroll reveal
  const pathLengths = heroLogoPaths.map((path) => {
    const len = typeof path.getTotalLength === "function" ? path.getTotalLength() : 1000;
    path.style.strokeDasharray = `${len}`;
    path.style.strokeDashoffset = `${len}`;
    return len;
  });

  // =========================================================================
  // Intro Entrance Animation (matches GSAP intro timeline on mount + 200ms)
  // =========================================================================
  let introStart = null;
  let introDone = false;
  let currentScrollProgress = 0;

  function applyIntroFrame(elapsedMs) {
    const t = elapsedMs / 1000;

    // Hero root fade in (0 -> 0.6s)
    if (heroRoot) {
      heroRoot.style.opacity = `${clamp(t / 0.6, 0, 1)}`;
    }

    // Background sky subtle zoom out (scale 1.1 -> 1, 5s expo.out)
    if (heroBack) {
      const e = easeExpoOut(clamp(t / 5, 0, 1));
      heroBack.style.transform = `scale(${lerp(1.1, 1, e)})`;
    }

    // House images rise & fade in (delay 0.2s)
    const houseT = Math.max(0, t - 0.2);
    const houseOpacity = clamp(houseT / 0.6, 0, 1);
    const houseY = lerp(10, 0, easeExpoOut(clamp(houseT / 3, 0, 1)));
    [heroHouseImg, heroCompositeHouseImg].forEach((img) => {
      if (!img) return;
      img.style.opacity = `${houseOpacity}`;
      img.style.transform = `translate3d(0, ${houseY}%, 0)`;
    });

    // Headline, subtitle & CTA entrance
    if (heroTitle) {
      const e = easeExpoOut(clamp(t / 1.4, 0, 1));
      heroTitle.style.opacity = `${clamp(t / 0.8, 0, 1)}`;
      heroTitle.style.transform = `translate3d(0, ${lerp(24, 0, e)}px, 0)`;
    }
    const subT = Math.max(0, t - 0.4);
    const subE = easeExpoOut(clamp(subT / 1.2, 0, 1));
    [heroText, heroActions].forEach((el) => {
      if (!el) return;
      el.style.opacity = `${clamp(subT / 0.7, 0, 1)}`;
      el.style.transform = `translate3d(0, ${lerp(18, 0, subE)}px, 0)`;
    });

    return {
      cloudLeftIntroY: lerp(50, 0, easeExpoOut(clamp(t / 3, 0, 1))),
      cloudRightIntroY: lerp(100, 0, easeExpoOut(clamp(Math.max(0, t - 0.1) / 4, 0, 1))),
      finished: t >= 5,
    };
  }

  // =========================================================================
  // Scroll-Driven Hero Scrub Timeline (scrub: 0.1)
  // =========================================================================
  function getTargetScrollProgress() {
    if (!heroRoot) return 0;
    const total = heroRoot.offsetHeight || window.innerHeight * 5;
    return clamp(window.scrollY / total, 0, 1);
  }

  function applyScrollFrame(p, cloudLeftIntroY, cloudRightIntroY) {
    // House parallax & zoom (0 -> 1)
    const houseY = -40 * p;
    const houseScale = 1 + 0.3 * p;
    const houseOpacity = 1 - seg(p, 0.3, 0.1);
    if (heroHouse) {
      heroHouse.style.transform = `translate3d(0, ${houseY}%, 0) scale(${houseScale})`;
      heroHouse.style.opacity = `${houseOpacity}`;
    }
    if (heroCompositeHouse) {
      heroCompositeHouse.style.transform = `translate3d(0, ${houseY}%, 0) scale(${houseScale})`;
    }

    // Smoke rises from translateY(70%) to 0%
    if (heroSmokeTop) {
      const smokeY = lerp(70, 0, p);
      heroSmokeTop.style.transform = `translate3d(0, ${smokeY}%, 0)`;
    }

    // Clouds drift outward horizontally while keeping any remaining intro Y
    if (cloudLeft) {
      cloudLeft.style.transform = `translate3d(${-15 * p}%, ${cloudLeftIntroY}%, 0)`;
    }
    if (cloudRight) {
      cloudRight.style.transform = `translate3d(${15 * p}%, ${cloudRightIntroY}%, 0)`;
    }

    // Hero text/CTA recedes and fades out (0 -> 0.2)
    if (heroContent) {
      const contentOpacity = 1 - seg(p, 0, 0.2);
      const contentY = 20 * p;
      const contentScale = 1 - 0.1 * p;
      heroContent.style.opacity = `${contentOpacity}`;
      heroContent.style.transform = `translate3d(0, ${contentY}%, 0) scale(${contentScale})`;
      heroContent.style.pointerEvents = contentOpacity > 0.05 ? "auto" : "none";
    }

    // Outlined FIND Real Estate SVG logo draw + fade
    if (heroLogo) {
      const fadeIn = seg(p, 0.1, 0.01);
      const fadeOut = seg(p, 0.28, 0.2);
      heroLogo.style.opacity = `${clamp(fadeIn * (1 - fadeOut), 0, 1)}`;

      const drawProgress = seg(p, 0.1, 0.3);
      heroLogoPaths.forEach((path, idx) => {
        const len = pathLengths[idx];
        path.style.strokeDashoffset = `${len * (1 - drawProgress)}`;
      });
    }

    // Masked composite reveal (0.3 -> 0.4)
    if (heroComposite) {
      heroComposite.style.opacity = `${seg(p, 0.3, 0.1)}`;
    }
  }

  function tick(timestamp) {
    if (introStart === null) {
      introStart = timestamp;
    }

    let cloudLeftIntroY = 0;
    let cloudRightIntroY = 0;
    if (!introDone) {
      const introState = applyIntroFrame(timestamp - introStart);
      cloudLeftIntroY = introState.cloudLeftIntroY;
      cloudRightIntroY = introState.cloudRightIntroY;
      introDone = introState.finished;
    }

    const target = getTargetScrollProgress();
    currentScrollProgress += (target - currentScrollProgress) * 0.1;
    if (Math.abs(target - currentScrollProgress) < 0.0001) {
      currentScrollProgress = target;
    }

    applyScrollFrame(currentScrollProgress, cloudLeftIntroY, cloudRightIntroY);
    requestAnimationFrame(tick);
  }

  setTimeout(() => {
    requestAnimationFrame(tick);
  }, 200);

  // =========================================================================
  // Header Hide/Show on Scroll
  // =========================================================================
  let lastScrollY = window.scrollY;
  window.addEventListener(
    "scroll",
    () => {
      const y = window.scrollY;
      if (!header) return;
      if (y > 120 && y > lastScrollY) {
        header.classList.add("header-hidden");
      } else {
        header.classList.remove("header-hidden");
      }
      lastScrollY = y;
    },
    { passive: true }
  );

  // =========================================================================
  // Header Dropdown Menus
  // =========================================================================
  const dropdownButtons = Array.from(document.querySelectorAll("[data-dropdown-toggle]"));

  function closeAllDropdowns() {
    dropdownButtons.forEach((btn) => {
      const targetId = btn.getAttribute("data-dropdown-toggle");
      const menu = targetId ? document.getElementById(targetId) : null;
      const arrow = btn.querySelector(".header-nav-arrow");
      btn.setAttribute("aria-expanded", "false");
      if (menu) menu.classList.remove("is-open");
      if (arrow) arrow.classList.remove("is-rotated");
    });
  }

  dropdownButtons.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const targetId = btn.getAttribute("data-dropdown-toggle");
      const menu = targetId ? document.getElementById(targetId) : null;
      const arrow = btn.querySelector(".header-nav-arrow");
      const isOpen = menu && menu.classList.contains("is-open");

      closeAllDropdowns();
      if (!isOpen && menu) {
        menu.classList.add("is-open");
        btn.setAttribute("aria-expanded", "true");
        if (arrow) arrow.classList.add("is-rotated");
      }
    });
  });

  document.addEventListener("click", closeAllDropdowns);

  // =========================================================================
  // Mobile Burger Menu
  // =========================================================================
  const burgerBtn = document.getElementById("burger-btn");
  const mobileMenu = document.getElementById("mobile-menu");

  if (burgerBtn && mobileMenu) {
    burgerBtn.addEventListener("click", () => {
      const active = burgerBtn.classList.toggle("is-active");
      mobileMenu.classList.toggle("is-open", active);
      burgerBtn.setAttribute("aria-expanded", active ? "true" : "false");
      document.body.style.overflow = active ? "hidden" : "";
    });
  }

  // =========================================================================
  // Find Properties Modal
  // =========================================================================
  const openModalBtn = document.getElementById("find-properties-btn");
  const modalOverlay = document.getElementById("find-properties-modal");
  const closeModalBtn = document.getElementById("modal-close-btn");
  const modalForm = document.getElementById("find-properties-form");

  function openModal() {
    if (!modalOverlay) return;
    modalOverlay.classList.add("is-open");
    if (openModalBtn) openModalBtn.setAttribute("aria-expanded", "true");
  }

  function closeModal() {
    if (!modalOverlay) return;
    modalOverlay.classList.remove("is-open");
    if (openModalBtn) openModalBtn.setAttribute("aria-expanded", "false");
  }

  if (openModalBtn) openModalBtn.addEventListener("click", openModal);
  if (closeModalBtn) closeModalBtn.addEventListener("click", closeModal);
  if (modalOverlay) {
    modalOverlay.addEventListener("click", (e) => {
      if (e.target === modalOverlay) closeModal();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeAllDropdowns();
      closeModal();
    }
  });

  if (modalForm) {
    modalForm.addEventListener("submit", (e) => {
      e.preventDefault();
      closeModal();
    });
  }
})();
