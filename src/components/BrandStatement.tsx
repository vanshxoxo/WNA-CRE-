import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function BrandStatement() {
  const containerRef = useRef<HTMLDivElement>(null);
  const line1Ref = useRef<HTMLSpanElement>(null);
  const line2Ref = useRef<HTMLSpanElement>(null);
  const line3Ref = useRef<HTMLSpanElement>(null);
  const paragraphRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
      });

      tl.fromTo(
        [line1Ref.current, line2Ref.current, line3Ref.current],
        {
          opacity: 0,
          y: 35,
          rotateX: 15,
        },
        {
          opacity: 1,
          y: 0,
          rotateX: 0,
          duration: 0.9,
          stagger: 0.18,
          ease: "power3.out",
        },
      ).fromTo(
        paragraphRef.current,
        {
          opacity: 0,
          y: 20,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power2.out",
        },
        "-=0.4",
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative bg-[#FFFDFC] py-12 md:py-16 overflow-hidden border-y border-[#713C4C]/10"
    >
      {/* Decorative Ribbon Marquee with Hover Pause */}
      <div className="absolute top-0 inset-x-0 bg-[#E9D7A8]/65 py-2 overflow-hidden border-b border-[#713C4C]/15 select-none">
        <div className="animate-marquee flex items-center gap-10 font-display text-xs md:text-sm text-[#713C4C] tracking-wide whitespace-nowrap">
          <span>Made for someone, not just anyone</span>
          <span className="text-[#C7797B]">✳</span>
          <span>Thoughtful by nature</span>
          <span className="text-[#C7797B]">✧</span>
          <span>Personal by design</span>
          <span className="text-[#C7797B]">✳</span>
          <span>Crafted with intention in Oakville, Ontario</span>
          <span className="text-[#C7797B]">✧</span>
          <span>Hand-Etched Glassware & Hand-Painted Keepsakes</span>
          <span className="text-[#C7797B]">✳</span>
          <span>Made for someone, not just anyone</span>
          <span className="text-[#C7797B]">✳</span>
          <span>Thoughtful by nature</span>
          <span className="text-[#C7797B]">✧</span>
          <span>Personal by design</span>
        </div>
      </div>

      <div className="mx-auto max-w-4xl px-6 md:px-12 text-center pt-8 md:pt-10">
        <span className="inline-block text-[11px] font-mono uppercase tracking-[0.22em] text-[#C7797B] font-semibold mb-3">
          Chapter 02 — The Atelier Manifesto
        </span>

        <h2 className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-[84px] text-[#30231F] leading-[1.04] tracking-tight">
          <span ref={line1Ref} className="block">
            Made personal.
          </span>
          <span ref={line2Ref} className="block italic font-normal text-[#713C4C]">
            Made memorable.
          </span>
          <span ref={line3Ref} className="relative inline-block">
            Made for them.
            <span className="absolute -right-6 -top-3 text-2xl text-[#E9BFC0] font-serif">✧</span>
          </span>
        </h2>

        <p
          ref={paragraphRef}
          className="mx-auto mt-6 max-w-lg text-sm sm:text-base text-[#705246] font-sans leading-relaxed"
        >
          For the big milestones and the quiet just-because moments. We take fine crystal, polished
          brass, and woven linens, inscribing them with the names, dates, and memories that belong
          only to you.
        </p>

        {/* Delicate decorative triad */}
        <div className="mt-8 flex items-center justify-center gap-6 sm:gap-8 text-xs font-mono uppercase tracking-widest text-[#713C4C]/80">
          <span className="flex items-center gap-2">
            <span className="text-[#C7797B]">✧</span> Bespoke Vectors
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-[#E9BFC0]" />
          <span className="flex items-center gap-2">
            <span className="text-[#C7797B]">✧</span> Artisanal Touch
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-[#E9BFC0]" />
          <span className="flex items-center gap-2">
            <span className="text-[#C7797B]">✧</span> Heirloom Unboxing
          </span>
        </div>
      </div>
    </div>
  );
}
