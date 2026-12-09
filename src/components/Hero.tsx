import { useRef, useEffect } from "react";
import gsap from "gsap";

interface HeroProps {
  onExplore: () => void;
  onFindGift: () => void;
  // Stamp A: Dark berry atelier stamp → full-screen ink impression
  onInkStamp?: (coords: { x: number; y: number }) => void;
  isInkStampActive?: boolean;
  // Stamp B: Gold "A little personal" tag → wax-seal press
  onWaxSeal?: (coords: { x: number; y: number }) => void;
  isWaxSealActive?: boolean;
  // Pink gift photo → full-screen gift unwrapping choreography
  onGiftUnwrap?: (coords: { x: number; y: number }, triggerEl: HTMLButtonElement) => void;
}

export function Hero({
  onExplore,
  onFindGift,
  onInkStamp,
  isInkStampActive,
  onWaxSeal,
  isWaxSealActive,
  onGiftUnwrap,
}: HeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subcopyRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const tagBadgeRef = useRef<HTMLDivElement>(null);
  const mainImageRef = useRef<HTMLDivElement>(null);
  const secondaryImageRef = useRef<HTMLButtonElement>(null);
  const floatingCardRef = useRef<HTMLDivElement>(null);
  const stampRef = useRef<HTMLDivElement>(null);
  const igShortcutRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      // 1. Initial states
      gsap.set([headlineRef.current, subcopyRef.current, ctaRef.current], {
        opacity: 0,
        y: 28,
      });

      gsap.set(mainImageRef.current, {
        clipPath: "polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)",
        scale: 1.05,
        opacity: 0,
      });

      gsap.set(secondaryImageRef.current, {
        clipPath: "polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)",
        opacity: 0,
        y: 18,
      });

      gsap.set(
        [floatingCardRef.current, tagBadgeRef.current, stampRef.current, igShortcutRef.current],
        {
          opacity: 0,
          scale: 0.9,
          rotation: -4,
        },
      );

      // 2. Sequenced entrance choreography
      tl.to(mainImageRef.current, {
        clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
        scale: 1,
        opacity: 1,
        duration: 1.3,
        ease: "power4.inOut",
      })
        .to(headlineRef.current, { opacity: 1, y: 0, duration: 1.0 }, "-=0.85")
        .to(
          secondaryImageRef.current,
          {
            clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: "power3.out",
          },
          "-=0.7",
        )
        .to(subcopyRef.current, { opacity: 1, y: 0, duration: 0.75 }, "-=0.6")
        .to(ctaRef.current, { opacity: 1, y: 0, duration: 0.75 }, "-=0.5")
        .to(
          [tagBadgeRef.current, floatingCardRef.current, stampRef.current, igShortcutRef.current],
          {
            opacity: 1,
            scale: 1,
            rotation: 0,
            duration: 0.85,
            stagger: 0.12,
            ease: "back.out(1.3)",
          },
          "-=0.4",
        );

      // Subtle mouse parallax on desktop
      const isTouch = window.matchMedia("(pointer: coarse)").matches;
      if (!isTouch && containerRef.current) {
        const handleMouseMove = (e: MouseEvent) => {
          if (!containerRef.current) return;
          const rect = containerRef.current.getBoundingClientRect();
          const xPos = ((e.clientX - rect.left) / rect.width - 0.5) * 16;
          const yPos = ((e.clientY - rect.top) / rect.height - 0.5) * 16;

          gsap.to(mainImageRef.current, {
            x: xPos * 0.4,
            y: yPos * 0.4,
            duration: 1.4,
            ease: "power2.out",
          });
          gsap.to(secondaryImageRef.current, {
            x: -xPos * 0.9,
            y: -yPos * 0.9,
            duration: 1.2,
            ease: "power2.out",
          });
          gsap.to(floatingCardRef.current, {
            x: xPos * 1.1,
            y: yPos * 1.1,
            duration: 1.3,
            ease: "power2.out",
          });
          gsap.to(tagBadgeRef.current, {
            x: -xPos * 1.3,
            y: -yPos * 1.3,
            duration: 1.5,
            ease: "power2.out",
          });
        };

        const container = containerRef.current;
        container.addEventListener("mousemove", handleMouseMove);
        return () => container.removeEventListener("mousemove", handleMouseMove);
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative flex items-center pt-4 pb-10 md:py-10 lg:py-12 px-4 md:px-8 lg:px-12 overflow-hidden"
    >
      {/* Background Architectural Color-Block Accent */}
      <div className="absolute top-0 right-0 w-[42%] h-full bg-[#E9BFC0]/25 -z-10 rounded-bl-[140px] pointer-events-none transition-all" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#E9D7A8]/18 blur-3xl -z-10 rounded-full pointer-events-none" />
      <div className="absolute top-8 left-8 right-8 h-px bg-gradient-to-r from-transparent via-[#713C4C]/15 to-transparent -z-10" />

      <div className="mx-auto max-w-[1360px] w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* Left Column: Asymmetric Editorial Typography */}
        <div className="lg:col-span-6 z-10 space-y-6 md:space-y-7">
          {/* Eyebrow metadata */}
          <div className="flex items-center gap-3 text-[11px] md:text-xs font-mono uppercase tracking-[0.22em] text-[#713C4C]">
            <span className="w-8 h-px bg-[#713C4C]" />
            <span>The Art of Thoughtful Gifting</span>
            <span className="text-[#C7797B]">✧</span>
            <span className="hidden sm:inline text-[#705246]/70">Oakville Atelier</span>
          </div>

          {/* Main Headline with fluid mobile clamp sizing */}
          <h1
            ref={headlineRef}
            className="font-display text-[clamp(3.1rem,12vw,5rem)] sm:text-[80px] md:text-[98px] lg:text-[110px] xl:text-[120px] leading-[0.89] tracking-[-0.04em] text-[#30231F]"
          >
            Gifts that
            <br />
            tell <span className="italic font-normal text-[#713C4C]">your</span>
            <br />
            <span className="relative inline-block">
              story.
              {/* Artistic Calligraphic Underline SVG */}
              <svg
                viewBox="0 0 280 24"
                className="absolute -bottom-3 left-0 w-full h-5 text-[#C7797B] pointer-events-none"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
              >
                <path d="M4 14C80 4 190 2 276 16M40 20C120 12 210 11 250 18" />
              </svg>
            </span>
          </h1>

          {/* Supporting Copy */}
          <p
            ref={subcopyRef}
            className="font-sans text-base md:text-lg text-[#705246] max-w-md leading-relaxed font-normal pt-1"
          >
            Thoughtful details. Personal touches.
            <br />
            Little things that mean a lot.
          </p>

          {/* CTAs */}
          <div ref={ctaRef} className="flex flex-wrap items-center gap-4 sm:gap-6 pt-2">
            <button
              onClick={onExplore}
              className="px-8 py-4 rounded-full bg-[#713C4C] hover:bg-[#30231F] text-[#FFFDFC] text-sm font-medium tracking-wide flex items-center gap-3 transition-all duration-300 shadow-md hover:shadow-xl hover:-translate-y-0.5 group"
            >
              <span>Explore the collection</span>
              <svg
                className="w-4 h-4 transform group-hover:translate-x-1.5 transition-transform duration-300"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </button>

            <button
              onClick={onFindGift}
              className="py-4 px-2 text-sm font-medium text-[#713C4C] hover:text-[#30231F] border-b border-[#713C4C] hover:border-[#30231F] flex items-center gap-2 transition-colors group"
            >
              <span>Find their perfect gift</span>
              <span className="text-base transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300">
                ↗
              </span>
            </button>
          </div>

          {/* Micro Atelier Coordinates Footer */}
          <div className="pt-5 border-t border-[#713C4C]/15 flex items-center gap-6 text-xs text-[#705246] font-mono">
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#713C4C]" />
              EST. OAKVILLE · ONTARIO
            </span>
            <span className="hidden sm:inline">43.4675° N, 79.6877° W</span>
          </div>
        </div>

        {/* Right Column: Layered Multi-Image Composition with dedicated layout zones */}
        <div className="lg:col-span-6 relative flex justify-center items-center pt-10 pb-8 lg:py-10">
          <div className="relative w-full max-w-[470px]">
            {/* Main Editorial Image Frame */}
            <div
              ref={mainImageRef}
              className="relative w-full aspect-[4/5] rounded-[36px] overflow-hidden bg-[#E9BFC0]/30 atelier-shadow-lg border-2 border-white/80 group z-10"
            >
              <img
                src="/images/atelier-still-life.png"
                alt="Editorial still life: Hand-engraved crystal champagne coupe with silk ribbon and fresh tulip"
                className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
              />
              {/* Subtle Gradient Vignette & Cinemagraph Light Sweep */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#30231F]/35 via-[#30231F]/5 to-transparent pointer-events-none" />
              <div
                className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent opacity-60 animate-pulse pointer-events-none"
                style={{ animationDuration: "6s" }}
              />
            </div>

            {/* Dedicated Reserved Caption Zone + Discreet Lower-Right Instagram Shortcut */}
            <div className="relative z-20 mt-4 ml-32 sm:ml-40 flex items-center gap-2.5 sm:gap-3">
              <div className="flex-1 min-w-0 p-3.5 rounded-2xl glass-pill border border-[#E9BFC0]/50 flex items-center justify-between shadow-md">
                <div className="min-w-0">
                  <span className="text-[9px] uppercase font-mono tracking-widest text-[#C7797B] font-semibold block">
                    Atelier Still Life No. 01
                  </span>
                  <p className="font-display text-sm sm:text-lg text-[#30231F] leading-tight mt-0.5 truncate sm:whitespace-normal">
                    Hand-engraved coupe on blush linen
                  </p>
                </div>
                <span className="text-xl font-display text-[#713C4C] italic ml-2 sm:ml-3 shrink-0">
                  ✧
                </span>
              </div>

              {/* Small Frosted-Glass Instagram Shortcut */}
              <a
                ref={igShortcutRef}
                href="https://www.instagram.com/wnacreative_co/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit WNA Creative Co. on Instagram"
                className="group/ig relative shrink-0 w-11 h-11 sm:w-12 sm:h-12 rounded-full glass-pill border border-white/80 shadow-md flex items-center justify-center transition-all duration-300 hover:-translate-y-1 hover:scale-105 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#713C4C]"
              >
                {/* Delicate Instagram gradient ring revealed on hover */}
                <span
                  className="absolute -inset-[1.5px] rounded-full opacity-0 group-hover/ig:opacity-100 transition-opacity duration-300 pointer-events-none"
                  style={{
                    background:
                      "linear-gradient(135deg, #F58529 0%, #DD2A7B 50%, #8134AF 80%, #515BD4 100%)",
                    padding: "1.5px",
                    WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                    WebkitMaskComposite: "xor",
                    maskComposite: "exclude",
                  }}
                />

                {/* Recognizable Instagram camera logo with gradient */}
                <svg
                  className="w-5 h-5 relative z-10 transition-transform duration-300 group-hover/ig:scale-110"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient
                      id="wnaHeroIgGrad"
                      x1="2"
                      y1="22"
                      x2="22"
                      y2="2"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop offset="0%" stopColor="#F58529" />
                      <stop offset="45%" stopColor="#DD2A7B" />
                      <stop offset="78%" stopColor="#8134AF" />
                      <stop offset="100%" stopColor="#515BD4" />
                    </linearGradient>
                  </defs>
                  <rect
                    x="2.5"
                    y="2.5"
                    width="19"
                    height="19"
                    rx="5.5"
                    stroke="url(#wnaHeroIgGrad)"
                    strokeWidth="2"
                  />
                  <circle cx="12" cy="12" r="4.1" stroke="url(#wnaHeroIgGrad)" strokeWidth="2" />
                  <circle cx="17.4" cy="6.6" r="1.15" fill="url(#wnaHeroIgGrad)" />
                </svg>

                {/* Hover Tooltip */}
                <span className="absolute -top-9 right-0 opacity-0 group-hover/ig:opacity-100 group-focus-visible/ig:opacity-100 transition-all duration-200 pointer-events-none whitespace-nowrap glass-pill px-2.5 py-1 rounded-full text-[10px] font-mono tracking-wider text-[#713C4C] shadow-md border border-[#E9BFC0]/60">
                  @wnacreative_co
                </span>
              </a>
            </div>

            {/* Secondary Layered Image (Interactive Pink Gift Experience) — Anchored to lower-left, never covering caption */}
            <button
              ref={secondaryImageRef}
              type="button"
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                onGiftUnwrap?.(
                  { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 },
                  e.currentTarget,
                );
              }}
              aria-label="Open interactive gift unwrapping experience"
              title="Click to unwrap the WNA gift experience ✦"
              className="group/gift absolute bottom-2 left-0 sm:-left-6 lg:-left-8 w-28 sm:w-40 aspect-[3/4] rounded-2xl overflow-hidden atelier-shadow-lg border-4 border-[#FFFDFC] z-20 transform -rotate-3 bg-[#F7F1E9] transition-all hover:rotate-0 hover:scale-105 duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#E9D7A8] text-left"
            >
              <img
                src="https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=800&q=80"
                alt="Artisanal gift wrapping detail with raw silk ribbon and wax seal"
                className="w-full h-full object-cover transition-transform duration-500 group-hover/gift:scale-105"
              />
              <span className="absolute top-2 right-2 px-2 py-0.5 rounded-full bg-[#713C4C]/90 text-[#FFFDFC] text-[8px] font-mono uppercase tracking-wider opacity-0 group-hover/gift:opacity-100 transition-opacity shadow-sm">
                ✦ Unwrap
              </span>
              <div className="absolute inset-x-0 bottom-0 p-2 bg-[#FFFDFC]/95 text-center">
                <span className="text-[9px] font-mono uppercase tracking-wider text-[#713C4C] block font-semibold">
                  Wax Seal & Silk Bow
                </span>
              </div>
            </button>

            {/* STAMP B: Floating Circular Gold Tag / Wax Seal — triggers WaxSeal interaction */}
            <div
              ref={tagBadgeRef}
              className="absolute -top-5 right-0 sm:-right-3 lg:-right-5 z-30 group/wax"
            >
              <button
                onClick={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  onWaxSeal?.({
                    x: rect.left + rect.width / 2,
                    y: rect.top + rect.height / 2,
                  });
                }}
                type="button"
                aria-label="Click to reveal the WNA wax seal impression"
                title="A little personal. A lot of love. ✦"
                className={`w-24 h-24 sm:w-32 sm:h-32 rounded-full bg-[#E9D7A8] border border-[#713C4C]/40 p-2.5 sm:p-3 shadow-xl flex items-center justify-center text-center transform transition-all duration-500 cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#E9D7A8] ${
                  isWaxSealActive
                    ? "scale-95 rotate-0 shadow-[0_8px_28px_rgba(201,168,76,0.5)] ring-4 ring-[#E9D7A8]/60"
                    : "rotate-6 animate-ribbon hover:scale-110 hover:rotate-12"
                }`}
              >
                <div className="w-full h-full rounded-full border border-dashed border-[#713C4C]/40 flex flex-col items-center justify-center p-1.5 sm:p-2 text-[#713C4C]">
                  <span className="font-display text-sm sm:text-lg leading-tight font-medium select-none">
                    A little
                    <br />
                    <i className="font-serif">personal.</i>
                    <br />
                    A lot of love.
                  </span>
                </div>
              </button>

              {/* Discovery hint for Stamp B */}
              <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 opacity-0 group-hover/wax:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap z-30">
                <span className="glass-pill px-2.5 py-1 rounded-full text-[9px] font-mono tracking-wider text-[#713C4C] shadow-md border border-[#E9D7A8]/60 flex items-center gap-1">
                  <span>✦ Press the seal</span>
                </span>
              </div>
            </div>

            {/* Floating Editorial Quote Pill */}
            <div
              ref={floatingCardRef}
              className="absolute -top-4 left-1 sm:left-3 z-20 max-w-[60%] sm:max-w-none glass-pill rounded-full py-2 px-3.5 sm:px-5 shadow-lg border border-[#E9BFC0]/60 flex items-center gap-2 text-[11px] sm:text-xs font-display text-[#30231F] italic transition-transform hover:scale-105"
            >
              <span className="text-[#C7797B] shrink-0">✳</span>
              <span className="truncate sm:whitespace-normal">
                Made for someone, not just anyone
              </span>
            </div>

            {/* STAMP A: Hand-Pressed Atelier Stamp → triggers AtelierInkStamp full-screen impression */}
            <div
              ref={stampRef}
              className="absolute bottom-24 right-0 sm:bottom-28 sm:-right-5 lg:-right-7 z-30 group/stamp"
            >
              <button
                onClick={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  onInkStamp?.({
                    x: rect.left + rect.width / 2,
                    y: rect.top + rect.height / 2,
                  });
                }}
                className={`w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-[#713C4C] text-[#FFFDFC] flex items-center justify-center shadow-2xl p-2 transform transition-all duration-500 cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#E9BFC0] active:scale-90 ${
                  isInkStampActive
                    ? "rotate-45 scale-105 ring-4 ring-[#E9BFC0] shadow-[0_0_30px_rgba(233,191,192,0.7)]"
                    : "rotate-12 hover:rotate-[28deg] hover:scale-110 hover:shadow-[0_14px_30px_rgba(113,60,76,0.38)]"
                }`}
                type="button"
                aria-label="Click to trigger the WNA Atelier editorial ink impression"
                title="✦ An atelier moment"
              >
                <div className="text-center font-mono text-[9px] tracking-widest uppercase leading-tight select-none">
                  <span className="text-[#E9D7A8]">★ OAKVILLE ★</span>
                  <br />
                  <span className="font-display text-base lowercase italic font-normal text-white">
                    atelier
                  </span>
                  <br />
                  <span className="text-[#E9BFC0]">HANDMADE</span>
                </div>
              </button>

              {/* Discovery Hint Pill for Stamp A */}
              <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 opacity-0 group-hover/stamp:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap z-30">
                <span className="glass-pill px-3 py-1 rounded-full text-[10px] font-mono tracking-wider text-[#713C4C] shadow-md border border-[#E9BFC0]/60 flex items-center gap-1.5">
                  <span>✦ An atelier moment</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
