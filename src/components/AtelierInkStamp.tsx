/**
 * AtelierInkStamp — Full-screen editorial printmaking moment
 * Triggered by clicking the dark berry "OAKVILLE ATELIER HANDMADE" stamp in the Hero.
 * Creates a beautiful ink-impression animation spreading across the viewport,
 * then gracefully restores the page. Completely non-blocking.
 */
import { useEffect, useRef } from "react";
import gsap from "gsap";

interface AtelierInkStampProps {
  isActive: boolean;
  originPos?: { x: number; y: number } | null;
  onComplete: () => void;
}

export function AtelierInkStamp({ isActive, originPos, onComplete }: AtelierInkStampProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const stampMarkRef = useRef<HTMLDivElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!isActive || hasAnimated.current) return;
    hasAnimated.current = true;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      // Skip full animation; just flash and complete
      setTimeout(onComplete, 400);
      hasAnimated.current = false;
      return;
    }

    const origin = originPos || { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const overlay = overlayRef.current;
    const mark = stampMarkRef.current;
    if (!overlay || !mark) return;

    // Position overlay off-screen initially, centered on stamp origin
    gsap.set(overlay, {
      display: "flex",
      opacity: 0,
      scale: 0.08,
      xPercent: 0,
      yPercent: 0,
      x: origin.x - window.innerWidth / 2,
      y: origin.y - window.innerHeight / 2,
      transformOrigin: "center center",
    });

    gsap.set(mark, { opacity: 0, scale: 0.5, rotation: -8 });

    const tl = gsap.timeline({
      onComplete: () => {
        hasAnimated.current = false;
        onComplete();
      },
    });

    tl
      // Phase 1: Ink spreads from stamp origin across entire viewport
      .to(overlay, {
        opacity: 1,
        scale: 1,
        x: 0,
        y: 0,
        duration: 0.72,
        ease: "power4.out",
      })
      // Phase 2: The editorial stamp mark impression appears
      .to(
        mark,
        {
          opacity: 1,
          scale: 1,
          rotation: 0,
          duration: 0.5,
          ease: "back.out(1.6)",
        },
        "-=0.3",
      )
      // Phase 3: Hold the moment
      .to({}, { duration: 1.2 })
      // Phase 4: Graceful departure — mark fades first
      .to(mark, {
        opacity: 0,
        scale: 0.9,
        rotation: 6,
        duration: 0.4,
        ease: "power2.in",
      })
      // Phase 5: Overlay contracts back toward origin
      .to(
        overlay,
        {
          opacity: 0,
          scale: 0.06,
          x: origin.x - window.innerWidth / 2,
          y: origin.y - window.innerHeight / 2,
          duration: 0.6,
          ease: "power4.in",
          onComplete: () => {
            gsap.set(overlay, { display: "none" });
          },
        },
        "-=0.1",
      );
  }, [isActive, originPos, onComplete]);

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[200] pointer-events-none items-center justify-center"
      style={{ display: "none" }}
      aria-hidden="true"
    >
      {/* Warm ink background — rich espresso tinted paper */}
      <div className="absolute inset-0 bg-[#30231F] opacity-[0.96]" />

      {/* Decorative border lines that draw from edges */}
      <div className="absolute inset-6 border border-[#E9BFC0]/20 rounded-[48px] pointer-events-none" />
      <div className="absolute inset-10 border border-[#E9BFC0]/10 rounded-[40px] pointer-events-none" />

      {/* Atmospheric paper grain overlay */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E\")",
        }}
      />

      {/* Corner ornamental details */}
      <div className="absolute top-8 left-8 w-16 h-16 border-t border-l border-[#E9BFC0]/30" />
      <div className="absolute top-8 right-8 w-16 h-16 border-t border-r border-[#E9BFC0]/30" />
      <div className="absolute bottom-8 left-8 w-16 h-16 border-b border-l border-[#E9BFC0]/30" />
      <div className="absolute bottom-8 right-8 w-16 h-16 border-b border-r border-[#E9BFC0]/30" />

      {/* Floating micro botanical details */}
      <div className="absolute top-20 left-24 text-[#E9BFC0]/25 font-serif text-5xl select-none rotate-[-20deg]">
        ✳
      </div>
      <div className="absolute bottom-24 right-20 text-[#E9D7A8]/20 font-serif text-6xl select-none rotate-[15deg]">
        ✧
      </div>
      <div className="absolute top-1/2 left-16 -translate-y-1/2 text-[#C7797B]/20 font-serif text-4xl select-none">
        ❧
      </div>
      <div className="absolute top-1/2 right-16 -translate-y-1/2 text-[#C7797B]/20 font-serif text-4xl select-none rotate-180">
        ❧
      </div>

      {/* Horizontal ornamental line across center */}
      <div className="absolute top-1/2 left-24 right-24 h-px bg-gradient-to-r from-transparent via-[#E9BFC0]/20 to-transparent -translate-y-24" />
      <div className="absolute top-1/2 left-24 right-24 h-px bg-gradient-to-r from-transparent via-[#E9BFC0]/20 to-transparent translate-y-24" />

      {/* Central editorial stamp impression */}
      <div
        ref={stampMarkRef}
        className="relative z-10 flex flex-col items-center text-center space-y-5 select-none"
      >
        {/* Outer ring */}
        <div className="relative">
          <div className="w-52 h-52 sm:w-64 sm:h-64 rounded-full border-2 border-[#E9BFC0]/50 flex items-center justify-center">
            <div className="w-44 h-44 sm:w-56 sm:h-56 rounded-full border border-dashed border-[#E9BFC0]/30 flex items-center justify-center">
              {/* Inner stamp content */}
              <div className="text-center text-[#F7F1E9] space-y-1 p-4">
                <div className="font-mono text-[9px] sm:text-[10px] tracking-[0.35em] uppercase text-[#E9D7A8]">
                  ★ Oakville ★
                </div>
                <div className="font-display text-5xl sm:text-6xl italic font-light text-white leading-none mt-1">
                  WNA
                </div>
                <div className="font-mono text-[8px] sm:text-[9px] tracking-[0.3em] uppercase text-[#E9BFC0]/80">
                  Creative Co.
                </div>
                <div className="w-16 h-px bg-[#E9BFC0]/40 mx-auto my-2" />
                <div className="font-serif text-xs text-[#E9D7A8]/70 italic">Artisan Atelier</div>
                <div className="font-mono text-[7px] tracking-[0.25em] uppercase text-[#E9BFC0]/50 mt-1">
                  Handcrafted · Ontario
                </div>
              </div>
            </div>
          </div>

          {/* Orbital small stars */}
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <div
              key={deg}
              className="absolute text-[#E9D7A8]/60 text-xs font-serif"
              style={{
                top: "50%",
                left: "50%",
                transform: `rotate(${deg}deg) translateY(-130%) rotate(-${deg}deg) translate(-50%, -50%)`,
              }}
            >
              ✧
            </div>
          ))}
        </div>

        {/* Tagline beneath the stamp circle */}
        <div className="space-y-1">
          <p className="font-display text-lg sm:text-xl text-[#E9D7A8]/80 italic">
            Gifts that tell your story.
          </p>
          <p className="font-mono text-[9px] tracking-[0.28em] text-[#E9BFC0]/50 uppercase">
            Est. Oakville · Ontario · Canada
          </p>
        </div>
      </div>

      {/* Ribbon line through composition */}
      <div className="absolute top-1/3 left-0 right-0 h-px bg-gradient-to-r from-[#E9BFC0]/0 via-[#E9BFC0]/15 to-[#E9BFC0]/0" />
    </div>
  );
}
