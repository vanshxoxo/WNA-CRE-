import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { prefersReducedMotion } from "../utils/motion";

interface GiftUnwrapExperienceProps {
  isActive: boolean;
  originPos?: { x: number; y: number } | null;
  triggerRef?: React.RefObject<HTMLButtonElement | null>;
  onClose: () => void;
  onExploreCollection: () => void;
}

const GOLD_ACCENTS = [
  { top: "14%", left: "18%", size: "text-base", glyph: "✧" },
  { top: "20%", right: "16%", size: "text-sm", glyph: "✳" },
  { top: "36%", left: "10%", size: "text-xs", glyph: "✧" },
  { top: "42%", right: "11%", size: "text-base", glyph: "✧" },
  { bottom: "26%", left: "15%", size: "text-sm", glyph: "✳" },
  { bottom: "22%", right: "18%", size: "text-xs", glyph: "✧" },
  { top: "12%", left: "50%", size: "text-xs", glyph: "✧" },
  { bottom: "14%", left: "48%", size: "text-sm", glyph: "✧" },
];

export function GiftUnwrapExperience({
  isActive,
  originPos,
  triggerRef,
  onClose,
  onExploreCollection,
}: GiftUnwrapExperienceProps) {
  const backdropRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const wrapLeftRef = useRef<HTMLDivElement>(null);
  const wrapRightRef = useRef<HTMLDivElement>(null);
  const ribbonHRef = useRef<HTMLDivElement>(null);
  const ribbonVRef = useRef<HTMLDivElement>(null);
  const bowRef = useRef<SVGSVGElement>(null);
  const swirlPathRef = useRef<SVGPathElement>(null);
  const messageRef = useRef<HTMLDivElement>(null);
  const particlesRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  const savedScrollY = useRef(0);
  const [replayCount, setReplayCount] = useState(0);

  // Preserve scroll position & body scroll lock while open
  useEffect(() => {
    if (!isActive) return;

    savedScrollY.current = window.scrollY;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKey);

    // Focus close button for keyboard accessibility
    requestAnimationFrame(() => {
      closeBtnRef.current?.focus();
    });

    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = prevOverflow;
      window.scrollTo({ top: savedScrollY.current, behavior: "auto" });
      triggerRef?.current?.focus();
    };
  }, [isActive, onClose, triggerRef]);

  // Gift-opening GSAP choreography
  useEffect(() => {
    if (!isActive) return;

    if (prefersReducedMotion()) {
      return;
    }

    const ctx = gsap.context(() => {
      const origin = originPos || { x: window.innerWidth / 3, y: window.innerHeight * 0.7 };
      const dx = origin.x - window.innerWidth / 2;
      const dy = origin.y - window.innerHeight / 2;

      gsap.set(backdropRef.current, { opacity: 0 });
      gsap.set(frameRef.current, {
        x: dx * 0.45,
        y: dy * 0.45,
        scale: 0.42,
        rotation: -4,
        opacity: 0,
      });
      gsap.set(wrapLeftRef.current, { xPercent: 0, opacity: 1 });
      gsap.set(wrapRightRef.current, { xPercent: 0, opacity: 1 });
      gsap.set(ribbonHRef.current, { scaleX: 1, x: 0, opacity: 1 });
      gsap.set(ribbonVRef.current, { scaleY: 1, y: 0, opacity: 1 });
      gsap.set(bowRef.current, { scale: 1, rotation: 0, opacity: 1 });
      gsap.set(messageRef.current, { opacity: 0, y: 20 });

      if (particlesRef.current) {
        gsap.set(particlesRef.current.children, { opacity: 0, scale: 0.4, y: 12 });
      }

      if (swirlPathRef.current) {
        const len = swirlPathRef.current.getTotalLength();
        gsap.set(swirlPathRef.current, {
          strokeDasharray: len,
          strokeDashoffset: len,
          opacity: 0.85,
        });
      }

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      // 1. Environment transitions to warm blush/cream/berry atmosphere & gift centers
      tl.to(backdropRef.current, { opacity: 1, duration: 0.45 })
        .to(
          frameRef.current,
          {
            x: 0,
            y: 0,
            scale: 1,
            rotation: 0,
            opacity: 1,
            duration: 0.75,
            ease: "power3.inOut",
          },
          "-=0.25",
        )
        // 2. Satin ribbon strand draws across & bow loosens
        .to(
          swirlPathRef.current,
          {
            strokeDashoffset: 0,
            duration: 0.85,
            ease: "power2.inOut",
          },
          "-=0.2",
        )
        .to(
          bowRef.current,
          {
            scale: 1.18,
            rotation: 12,
            opacity: 0,
            duration: 0.55,
            ease: "back.in(1.4)",
          },
          "-=0.45",
        )
        // 3. Independent horizontal & vertical ribbons glide apart
        .to(
          ribbonHRef.current,
          {
            x: 110,
            opacity: 0,
            duration: 0.65,
            ease: "power2.inOut",
          },
          "-=0.4",
        )
        .to(
          ribbonVRef.current,
          {
            y: -90,
            opacity: 0,
            duration: 0.65,
            ease: "power2.inOut",
          },
          "<",
        )
        // 4. Layered wrapping paper masks unfold left & right
        .to(
          wrapLeftRef.current,
          {
            xPercent: -105,
            opacity: 0,
            duration: 0.8,
            ease: "power3.inOut",
          },
          "-=0.45",
        )
        .to(
          wrapRightRef.current,
          {
            xPercent: 105,
            opacity: 0,
            duration: 0.8,
            ease: "power3.inOut",
          },
          "<",
        )
        // 5. Delicate gold shimmer accents float into view
        .to(
          particlesRef.current ? Array.from(particlesRef.current.children) : [],
          {
            opacity: 0.75,
            scale: 1,
            y: -8,
            stagger: 0.05,
            duration: 0.6,
            ease: "power2.out",
          },
          "-=0.45",
        )
        // 6. Final editorial message & CTA reveal
        .to(
          messageRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            ease: "power3.out",
          },
          "-=0.35",
        );
    }, stageRef);

    return () => ctx.revert();
  }, [isActive, originPos, replayCount]);

  if (!isActive) return null;

  return (
    <div
      ref={stageRef}
      className="fixed inset-0 z-[190] flex items-center justify-center p-4 sm:p-8 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="WNA Gift Unwrapping Experience"
    >
      {/* Warm blush, cream & soft berry editorial environment */}
      <div
        ref={backdropRef}
        onClick={onClose}
        className="fixed inset-0 bg-gradient-to-br from-[#F7F1E9] via-[#F2DFDD] to-[#E9BFC0]/80 backdrop-blur-md"
      >
        <div
          className="absolute inset-0 opacity-[0.04] pointer-events-none"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
          }}
        />
      </div>

      {/* Top Controls: Replay & Close */}
      <div className="fixed top-5 right-5 sm:top-7 sm:right-7 z-30 flex items-center gap-2.5">
        <button
          type="button"
          onClick={() => setReplayCount((c) => c + 1)}
          className="px-4 py-2 rounded-full bg-[#FFFDFC]/90 hover:bg-[#FFFDFC] text-[#713C4C] border border-[#713C4C]/20 text-xs font-mono uppercase tracking-wider shadow-sm transition-colors cursor-pointer"
        >
          ↻ Replay
        </button>
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          aria-label="Close gift experience"
          className="w-10 h-10 rounded-full bg-[#713C4C] hover:bg-[#30231F] text-[#FFFDFC] flex items-center justify-center shadow-md transition-colors cursor-pointer"
        >
          ✕
        </button>
      </div>

      {/* Delicate gold shimmer details */}
      <div
        ref={particlesRef}
        className="fixed inset-0 pointer-events-none z-10 max-w-4xl mx-auto"
        aria-hidden="true"
      >
        {GOLD_ACCENTS.map((item, idx) => (
          <span
            key={idx}
            className={`absolute font-serif text-[#C9A84C] select-none ${item.size}`}
            style={{
              top: item.top,
              left: item.left,
              right: item.right,
              bottom: item.bottom,
            }}
          >
            {item.glyph}
          </span>
        ))}
      </div>

      {/* Curving Satin SVG Ribbon Path */}
      <svg
        viewBox="0 0 800 500"
        className="fixed inset-0 w-full h-full pointer-events-none z-10 opacity-70"
        fill="none"
        aria-hidden="true"
      >
        <path
          ref={swirlPathRef}
          d="M-40 340 C 160 120, 320 420, 460 220 C 560 90, 680 280, 840 160"
          stroke="#C9A84C"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>

      {/* Main Centered Gift Composition */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative z-20 max-w-4xl w-full grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center my-auto"
      >
        {/* Left: Layered Gift Frame with Unfolding Wrapping Masks & Ribbons */}
        <div className="md:col-span-6 flex justify-center">
          <div
            ref={frameRef}
            className="relative w-64 sm:w-80 aspect-[3/4] rounded-[32px] overflow-hidden shadow-[0_32px_70px_rgba(48,35,31,0.22)] border-4 border-[#FFFDFC] bg-[#F7F1E9]"
          >
            <img
              src="https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=1200&q=85"
              alt="Artisanal gift wrapping detail with raw silk ribbon and wax seal"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#30231F]/30 via-transparent to-transparent pointer-events-none" />

            {/* Unfolding Left & Right Wrapping Paper Layers */}
            <div
              ref={wrapLeftRef}
              className="absolute inset-y-0 left-0 w-1/2 bg-[#F7F1E9] border-r border-[#C9A84C]/30 pointer-events-none"
            />
            <div
              ref={wrapRightRef}
              className="absolute inset-y-0 right-0 w-1/2 bg-[#EFE4D6] border-l border-[#C9A84C]/30 pointer-events-none"
            />

            {/* Independent Satin Ribbon Cross */}
            <div
              ref={ribbonHRef}
              className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-4 bg-gradient-to-r from-[#C9A84C] via-[#E9D7A8] to-[#C9A84C] shadow-sm pointer-events-none"
            />
            <div
              ref={ribbonVRef}
              className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-4 bg-gradient-to-b from-[#C9A84C] via-[#E9D7A8] to-[#C9A84C] shadow-sm pointer-events-none"
            />

            {/* Center SVG Bow */}
            <svg
              ref={bowRef}
              viewBox="0 0 120 80"
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-16 pointer-events-none drop-shadow-md"
              fill="none"
            >
              <path
                d="M60 40 C 32 10, 8 18, 16 40 C 22 56, 44 48, 60 40 Z"
                fill="#E9D7A8"
                stroke="#A87A28"
                strokeWidth="1.5"
              />
              <path
                d="M60 40 C 88 10, 112 18, 104 40 C 98 56, 76 48, 60 40 Z"
                fill="#E9D7A8"
                stroke="#A87A28"
                strokeWidth="1.5"
              />
              <circle cx="60" cy="40" r="7" fill="#C9A84C" stroke="#7C5416" strokeWidth="1.5" />
            </svg>
          </div>
        </div>

        {/* Right: Editorial Message Reveal */}
        <div ref={messageRef} className="md:col-span-6 text-center md:text-left space-y-5 px-2">
          <span className="inline-block font-mono text-[10px] sm:text-xs uppercase tracking-[0.26em] text-[#713C4C] font-semibold">
            WNA Atelier · The Art of Unboxing
          </span>

          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-[#30231F] leading-[1.03]">
            Every little detail is{" "}
            <span className="italic font-normal text-[#713C4C]">part of the gift.</span>
          </h2>

          <p className="font-sans text-sm sm:text-base text-[#705246] leading-relaxed max-w-md mx-auto md:mx-0">
            Thoughtfully chosen. Beautifully personal. Made to be remembered.
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center md:justify-start gap-4">
            <button
              type="button"
              onClick={onExploreCollection}
              className="px-8 py-4 rounded-full bg-[#713C4C] hover:bg-[#30231F] text-[#FFFDFC] text-xs sm:text-sm font-medium tracking-wide flex items-center gap-3 shadow-lg transition-all hover:-translate-y-0.5 cursor-pointer"
            >
              <span>Explore the collection</span>
              <span>↗</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="py-3 px-4 text-xs font-mono uppercase tracking-wider text-[#713C4C] hover:text-[#30231F] border-b border-[#713C4C]/40 transition-colors cursor-pointer"
            >
              Return to Hero
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
