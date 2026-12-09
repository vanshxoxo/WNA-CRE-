import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface PersonalTouchProps {
  onLearnMore: () => void;
}

export function PersonalTouch({ onLearnMore }: PersonalTouchProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageFrameRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        imageFrameRef.current,
        {
          opacity: 0,
          scale: 0.95,
          y: 30,
        },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 1.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
        },
      );

      gsap.fromTo(
        contentRef.current,
        {
          opacity: 0,
          x: 25,
        },
        {
          opacity: 1,
          x: 0,
          duration: 1.0,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
        },
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="bg-[#E9D7A8]/45 py-14 md:py-20 px-4 md:px-8 lg:px-12 border-y border-[#713C4C]/15 relative overflow-hidden"
    >
      <div className="max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
        {/* Left Column: Macro Still-Life with Layered Inscriptions */}
        <div ref={imageFrameRef} className="lg:col-span-6 relative">
          <div className="relative rounded-[32px] overflow-hidden aspect-[4/3] sm:aspect-[5/4] atelier-shadow-lg border-2 border-white/80 bg-[#FFFDFC]">
            <img
              src="/images/atelier-still-life.png"
              alt="Macro detail of etched glassware and silk ribbon on linen"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#30231F]/35 via-transparent to-transparent pointer-events-none" />

            {/* Inset Inscription Pill */}
            <div className="absolute bottom-6 right-6 glass-pill px-5 py-3 rounded-2xl shadow-lg border border-white/80">
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#C7797B] block font-semibold">
                Studio Detail
              </span>
              <p className="font-display text-xl text-[#30231F] italic">
                It’s all in the little details.
              </p>
            </div>
          </div>

          {/* Floating Detail Stamp Card */}
          <div className="hidden sm:flex absolute -top-5 -left-4 sm:left-4 bg-[#713C4C] text-[#FFFDFC] p-4 sm:p-5 rounded-2xl shadow-xl border border-[#E9BFC0]/30 max-w-[200px] transform -rotate-3 hover:rotate-0 transition-transform duration-300">
            <span className="text-[9px] font-mono tracking-widest uppercase text-[#E9BFC0] block font-bold">
              Personal Touch
            </span>
            <p className="font-display text-base sm:text-lg text-white mt-1 leading-tight">
              Shaped and inscribed with thoughtful intention.
            </p>
          </div>
        </div>

        {/* Right Column: Editorial Copy & Craft Manifesto */}
        <div ref={contentRef} className="lg:col-span-6 space-y-6">
          <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#713C4C] font-semibold block">
            Chapter 06 — The Personal Touch
          </span>

          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-[#30231F] leading-[1.04]">
            Not just a gift.
            <br />
            A little piece of
            <br />
            <span className="italic font-normal text-[#713C4C]">someone’s story.</span>
          </h2>

          <p className="text-base sm:text-lg text-[#705246] leading-relaxed font-sans max-w-lg">
            A name, an anniversary date, an inside joke engraved where only they will notice it. We
            believe it is the quiet, deliberate details that transform a beautiful object into an
            heirloom passed between generations.
          </p>

          <div className="grid grid-cols-2 gap-6 pt-4 border-t border-[#713C4C]/15">
            <div>
              <span className="font-display text-2xl sm:text-3xl text-[#713C4C]">Intention</span>
              <p className="text-xs text-[#705246] mt-1 font-sans">
                Every monogram and illustration arranged to honor their story.
              </p>
            </div>
            <div>
              <span className="font-display text-2xl sm:text-3xl text-[#713C4C]">Presentation</span>
              <p className="text-xs text-[#705246] mt-1 font-sans">
                Finished with tactile ribbons, paper wrapping & wax seals.
              </p>
            </div>
          </div>

          <div className="pt-2">
            <button
              onClick={onLearnMore}
              className="px-8 py-3.5 rounded-full bg-[#713C4C] hover:bg-[#30231F] text-[#FFFDFC] text-xs font-semibold uppercase tracking-wider flex items-center gap-3 transition-colors shadow-md hover:shadow-lg"
            >
              <span>Our Story & Values</span>
              <span>↗</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
