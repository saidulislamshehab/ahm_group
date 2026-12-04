"use client";

import { useEffect, useRef } from "react";

interface HeroSectionProps {
  onOpenModal: () => void;
  isModalOpen: boolean;
}

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const seg = (p: number, start: number, duration: number) => clamp((p - start) / duration, 0, 1);
const easeExpoOut = (t: number) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));

export function HeroSection({ onOpenModal, isModalOpen }: HeroSectionProps) {
  const heroRootRef = useRef<HTMLElement>(null);
  const heroBackRef = useRef<HTMLDivElement>(null);
  const heroHouseRef = useRef<HTMLDivElement>(null);
  const heroHouseImgRef = useRef<HTMLImageElement>(null);
  const heroCompositeRef = useRef<HTMLDivElement>(null);
  const heroCompositeHouseRef = useRef<HTMLDivElement>(null);
  const heroCompositeHouseImgRef = useRef<HTMLImageElement>(null);
  const cloudLeftRef = useRef<HTMLDivElement>(null);
  const cloudRightRef = useRef<HTMLDivElement>(null);
  const heroLogoRef = useRef<HTMLDivElement>(null);
  const heroSmokeTopRef = useRef<HTMLDivElement>(null);
  const heroContentRef = useRef<HTMLDivElement>(null);
  const heroTitleRef = useRef<HTMLDivElement>(null);
  const heroTextRef = useRef<HTMLDivElement>(null);
  const heroActionsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const heroLogoPaths = heroLogoRef.current
      ? Array.from(heroLogoRef.current.querySelectorAll<SVGGeometryElement>("svg path, svg text"))
      : [];

    const pathLengths = heroLogoPaths.map((path) => {
      const len = typeof path.getTotalLength === "function" ? path.getTotalLength() : 1000;
      path.style.strokeDasharray = `${len}`;
      path.style.strokeDashoffset = `${len}`;
      return len;
    });

    let introStart: number | null = null;
    let introDone = false;
    let currentScrollProgress = 0;
    let rafId = 0;

    function applyIntroFrame(elapsedMs: number) {
      const t = elapsedMs / 1000;

      if (heroRootRef.current) {
        heroRootRef.current.style.opacity = `${clamp(t / 0.6, 0, 1)}`;
      }

      if (heroBackRef.current) {
        const e = easeExpoOut(clamp(t / 5, 0, 1));
        heroBackRef.current.style.transform = `scale(${lerp(1.1, 1, e)})`;
      }

      const houseT = Math.max(0, t - 0.2);
      const houseOpacity = clamp(houseT / 0.6, 0, 1);
      const houseY = lerp(10, 0, easeExpoOut(clamp(houseT / 3, 0, 1)));
      [heroHouseImgRef.current, heroCompositeHouseImgRef.current].forEach((img) => {
        if (!img) return;
        img.style.opacity = `${houseOpacity}`;
        img.style.transform = `translate3d(0, ${houseY}%, 0)`;
      });

      if (heroTitleRef.current) {
        const e = easeExpoOut(clamp(t / 1.4, 0, 1));
        heroTitleRef.current.style.opacity = `${clamp(t / 0.8, 0, 1)}`;
        heroTitleRef.current.style.transform = `translate3d(0, ${lerp(24, 0, e)}px, 0)`;
      }

      const subT = Math.max(0, t - 0.4);
      const subE = easeExpoOut(clamp(subT / 1.2, 0, 1));
      [heroTextRef.current, heroActionsRef.current].forEach((el) => {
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

    function getTargetScrollProgress() {
      if (!heroRootRef.current) return 0;
      const total = heroRootRef.current.offsetHeight || window.innerHeight * 5;
      return clamp(window.scrollY / total, 0, 1);
    }

    function applyScrollFrame(p: number, cloudLeftIntroY: number, cloudRightIntroY: number) {
      const houseY = -40 * p;
      const houseScale = 1 + 0.3 * p;
      const houseOpacity = 1 - seg(p, 0.38, 0.12);

      if (heroHouseRef.current) {
        heroHouseRef.current.style.transform = `translate3d(0, ${houseY}%, 0) scale(${houseScale})`;
        heroHouseRef.current.style.opacity = `${houseOpacity}`;
      }
      if (heroCompositeHouseRef.current) {
        heroCompositeHouseRef.current.style.transform = `translate3d(0, ${houseY}%, 0) scale(${houseScale})`;
      }

      if (heroSmokeTopRef.current) {
        const smokeY = lerp(70, 0, p);
        heroSmokeTopRef.current.style.transform = `translate3d(0, ${smokeY}%, 0)`;
      }

      if (cloudLeftRef.current) {
        cloudLeftRef.current.style.transform = `translate3d(${-15 * p}%, ${cloudLeftIntroY}%, 0)`;
      }
      if (cloudRightRef.current) {
        cloudRightRef.current.style.transform = `translate3d(${15 * p}%, ${cloudRightIntroY}%, 0)`;
      }

      if (heroContentRef.current) {
        const contentOpacity = 1 - seg(p, 0, 0.18);
        const contentY = 20 * p;
        const contentScale = 1 - 0.1 * p;
        heroContentRef.current.style.opacity = `${contentOpacity}`;
        heroContentRef.current.style.transform = `translate3d(0, ${contentY}%, 0) scale(${contentScale})`;
        heroContentRef.current.style.pointerEvents = contentOpacity > 0.05 ? "auto" : "none";
      }

      if (heroLogoRef.current) {
        const fadeIn = seg(p, 0.22, 0.04);
        const fadeOut = seg(p, 0.48, 0.17);
        heroLogoRef.current.style.opacity = `${clamp(fadeIn * (1 - fadeOut), 0, 1)}`;

        const drawProgress = seg(p, 0.22, 0.3);
        heroLogoPaths.forEach((path, idx) => {
          const len = pathLengths[idx];
          path.style.strokeDashoffset = `${len * (1 - drawProgress)}`;
        });
      }

      if (heroCompositeRef.current) {
        heroCompositeRef.current.style.opacity = `${seg(p, 0.38, 0.12)}`;
      }
    }

    function tick(timestamp: number) {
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
      rafId = requestAnimationFrame(tick);
    }

    let timerId = 0;
    let fallbackTimerId = 0;
    let started = false;

    const startHeroAnimation = () => {
      if (started) return;
      started = true;
      window.clearTimeout(timerId);
      window.clearTimeout(fallbackTimerId);
      rafId = requestAnimationFrame(tick);
    };

    const isIntroPlaying = document.documentElement.dataset.ahmIntro === "playing";
    if (isIntroPlaying) {
      window.addEventListener("ahm:intro-complete", startHeroAnimation, { once: true });
      fallbackTimerId = window.setTimeout(startHeroAnimation, 3000);
    } else {
      timerId = window.setTimeout(startHeroAnimation, 200);
    }

    return () => {
      window.removeEventListener("ahm:intro-complete", startHeroAnimation);
      window.clearTimeout(timerId);
      window.clearTimeout(fallbackTimerId);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section id="hero-root" ref={heroRootRef} className="hero-root">
      <div className="hero-top">
        <div className="hero-bg">
          <div id="hero-back" ref={heroBackRef} className="hero-back">
            <img src="/assets/images/back.jpg" alt="" width={3840} height={2612} decoding="async" />
          </div>

          <div id="hero-house" ref={heroHouseRef} className="hero-house">
            <img ref={heroHouseImgRef} src="/assets/images/house.png" alt="" width={3840} height={3416} decoding="async" />
          </div>

          <div id="hero-composite" ref={heroCompositeRef} className="hero-composite">
            <div id="hero-composite-house" ref={heroCompositeHouseRef} className="hero-house">
              <img
                ref={heroCompositeHouseImgRef}
                src="/assets/images/house.png"
                alt=""
                width={3840}
                height={3416}
                decoding="async"
              />
            </div>
          </div>

          <div className="hero-clouds">
            <div id="hero-cloud-left" ref={cloudLeftRef} className="hero-cloud">
              <img src="/assets/images/cloud.png" alt="" width={2248} height={954} decoding="async" />
            </div>
            <div id="hero-cloud-right" ref={cloudRightRef} className="hero-cloud">
              <img src="/assets/images/cloud.png" alt="" width={2248} height={954} decoding="async" />
            </div>
          </div>

          <div id="hero-logo" ref={heroLogoRef} className="hero-logo">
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

          <div id="hero-smoke-top" ref={heroSmokeTopRef} className="hero-smoke">
            <img src="/assets/images/smoke.png" alt="" width={3840} height={1240} decoding="async" />
          </div>
        </div>

        <div id="hero-content" ref={heroContentRef} className="hero-content">
          <div className="container">
            <div id="hero-title" ref={heroTitleRef} className="hero-title">
              <h1>Building Better Space</h1>
            </div>
            <div id="hero-text" ref={heroTextRef} className="hero-text">
              <p>
                Thoughtful architecture. Lasting value.{" "}
                <span className="em">Spaces crafted for how you live and work.</span>
              </p>
            </div>
            <div id="hero-actions" ref={heroActionsRef} className="hero-actions">
              <div>
                <button
                  id="find-properties-btn"
                  type="button"
                  className="button-round color-primary"
                  aria-haspopup="dialog"
                  aria-expanded={isModalOpen}
                  onClick={onOpenModal}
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
  );
}
