(() => {
  /**
   * Reusable About Section controller:
   * - Scroll-triggered reveal animations (IntersectionObserver)
   * - Scroll-linked parallax for overlapping card & showcase
   * - Dual-layer synchronized horizontal marquee (continuous + scroll velocity)
   * - Interactive 3-slide architectural story switcher
   */
  function initAboutSection(root) {
    if (!root) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const revealEls = Array.from(root.querySelectorAll(".about-reveal"));
    const floatingCard = root.querySelector(".about-floating-card");
    const showcaseSlidesWrap = root.querySelector(".about-showcase-slides");
    const marqueeTracks = Array.from(root.querySelectorAll(".about-marquee-track"));

    // 1. Scroll-triggered reveals
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      revealEls.forEach((el) => el.classList.add("is-visible"));
    } else {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.16, rootMargin: "0px 0px -6% 0px" }
      );
      revealEls.forEach((el) => observer.observe(el));
    }

    // 2. Interactive architectural story switcher
    const slides = Array.from(root.querySelectorAll(".about-slide"));
    const progressBtns = Array.from(root.querySelectorAll(".about-progress-btn"));
    const prevBtn = root.querySelector("[data-about-prev]");
    const nextBtn = root.querySelector("[data-about-next]");
    const counterEl = root.querySelector("[data-about-counter]");
    const captionTitleEl = root.querySelector("[data-about-caption]");
    const captionEyebrowEl = root.querySelector("[data-about-eyebrow]");

    let activeIndex = 0;

    function setSlide(nextIdx) {
      if (!slides.length) return;
      activeIndex = (nextIdx + slides.length) % slides.length;

      slides.forEach((slide, idx) => {
        slide.classList.toggle("is-active", idx === activeIndex);
      });
      progressBtns.forEach((btn, idx) => {
        btn.classList.toggle("is-active", idx === activeIndex);
        btn.setAttribute("aria-pressed", idx === activeIndex ? "true" : "false");
      });

      const currentSlide = slides[activeIndex];
      if (counterEl) {
        counterEl.textContent = `0${activeIndex + 1} / 0${slides.length}`;
      }
      if (captionTitleEl && currentSlide.dataset.title) {
        captionTitleEl.textContent = currentSlide.dataset.title;
      }
      if (captionEyebrowEl && currentSlide.dataset.eyebrow) {
        captionEyebrowEl.textContent = currentSlide.dataset.eyebrow;
      }
    }

    if (prevBtn) prevBtn.addEventListener("click", () => setSlide(activeIndex - 1));
    if (nextBtn) nextBtn.addEventListener("click", () => setSlide(activeIndex + 1));
    progressBtns.forEach((btn, idx) => {
      btn.addEventListener("click", () => setSlide(idx));
    });

    // 3. Scroll-linked parallax + dual-layer marquee
    if (!prefersReducedMotion) {
      let marqueeOffset = 0;
      let lastScrollY = window.scrollY;
      let smoothScrollDelta = 0;
      let lastTime = performance.now();

      function animate(now) {
        const dt = Math.min(0.05, (now - lastTime) / 1000);
        lastTime = now;

        const rect = root.getBoundingClientRect();
        const vh = window.innerHeight || 900;
        const inView = rect.bottom > -100 && rect.top < vh + 100;

        if (inView) {
          // Normalized progress through viewport (-1 to 1)
          const progress = (vh - rect.top) / (vh + rect.height);
          const centered = (progress - 0.5) * 2;

          if (floatingCard && window.innerWidth >= 768) {
            floatingCard.style.transform = `translate3d(0, ${(-centered * 28).toFixed(2)}px, 0)`;
          } else if (floatingCard) {
            floatingCard.style.transform = "";
          }

          if (showcaseSlidesWrap) {
            const imgShift = (-centered * 16).toFixed(2);
            showcaseSlidesWrap.style.transform = `translate3d(0, ${imgShift}px, 0) scale(1.04)`;
          }
        }

        // Continuous drift + scroll-linked velocity for dual-layer marquee
        const currentScrollY = window.scrollY;
        const delta = currentScrollY - lastScrollY;
        lastScrollY = currentScrollY;
        smoothScrollDelta += (delta - smoothScrollDelta) * 0.12;

        marqueeOffset -= dt * 42 + smoothScrollDelta * 0.35;
        const firstTrack = marqueeTracks[0];
        if (firstTrack) {
          const halfWidth = firstTrack.scrollWidth / 2 || 1200;
          if (marqueeOffset <= -halfWidth) marqueeOffset += halfWidth;
          if (marqueeOffset > 0) marqueeOffset -= halfWidth;
          marqueeTracks.forEach((track) => {
            track.style.transform = `translate3d(${marqueeOffset.toFixed(2)}px, 0, 0)`;
          });
        }

        requestAnimationFrame(animate);
      }

      requestAnimationFrame(animate);
    }
  }

  const startAbout = () => {
    const aboutRoot = document.getElementById("about-section");
    initAboutSection(aboutRoot);
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", startAbout);
  } else {
    startAbout();
  }
})();
