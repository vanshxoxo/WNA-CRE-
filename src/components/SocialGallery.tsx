import { useEffect, useRef } from "react";
import gsap from "gsap";
import { INSTAGRAM_POSTS } from "../data/mockData";
import { prefersReducedMotion } from "../utils/motion";

const INSTAGRAM_URL = "https://www.instagram.com/wnacreative_co/";

function InstagramGlyph({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.5" cy="6.5" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function SocialGallery() {
  const sectionRef = useRef<HTMLElement>(null);
  const featureCardRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<SVGCircleElement>(null);
  const handleRef = useRef<HTMLDivElement>(null);
  const floatIconRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      // 1. Editorial mask reveal for the Instagram feature card
      if (featureCardRef.current) {
        gsap.fromTo(
          featureCardRef.current,
          {
            clipPath: "polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)",
            opacity: 0,
            y: 24,
          },
          {
            clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
              trigger: featureCardRef.current,
              start: "top 85%",
              once: true,
            },
          },
        );
      }

      // 2. Staggered text reveal for @wnacreative_co handle
      if (handleRef.current) {
        gsap.fromTo(
          handleRef.current.children,
          { opacity: 0, y: 10 },
          {
            opacity: 1,
            y: 0,
            duration: 0.45,
            stagger: 0.03,
            ease: "power2.out",
            scrollTrigger: {
              trigger: featureCardRef.current,
              start: "top 82%",
              once: true,
            },
          },
        );
      }

      // 3. Delicate rotating editorial ring + subtle gentle float on icon
      if (ringRef.current) {
        gsap.to(ringRef.current, {
          rotation: 360,
          transformOrigin: "50% 50%",
          duration: 28,
          repeat: -1,
          ease: "none",
        });
      }

      if (floatIconRef.current) {
        gsap.to(floatIconRef.current, {
          y: -4,
          rotation: 2,
          duration: 3.2,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleChars = "@wnacreative_co".split("");

  return (
    <section
      ref={sectionRef}
      className="py-14 md:py-20 px-4 md:px-8 lg:px-12 max-w-[1380px] mx-auto overflow-hidden"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 pb-5 border-b border-[#713C4C]/15">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#C7797B] font-semibold block mb-2">
            Chapter 11 — The Community
          </span>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-[#30231F] leading-tight">
            A world of <span className="italic font-normal text-[#713C4C]">little wonders.</span>
          </h2>
        </div>

        {/* Discreet secondary Instagram shortcut */}
        <a
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Visit WNA Creative Co. on Instagram"
          className="self-start md:self-end text-sm font-medium text-[#713C4C] hover:text-[#30231F] border-b border-[#713C4C] pb-1 inline-flex items-center gap-2 group transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#713C4C] rounded-sm"
        >
          <InstagramGlyph className="w-4 h-4 text-[#C7797B] group-hover:scale-110 transition-transform" />
          <span>Follow @wnacreative_co</span>
          <span className="transform group-hover:translate-x-1 transition-transform">↗</span>
        </a>
      </div>

      {/* Editorial Website Gallery (Approved WNA Imagery — not a live Instagram embed) */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3.5 sm:gap-4">
        {INSTAGRAM_POSTS.map((post) => (
          <a
            key={post.id}
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Visit WNA Creative Co. on Instagram — ${post.tag}`}
            className="group relative rounded-2xl overflow-hidden aspect-square bg-[#E9BFC0]/20 block shadow-sm hover:shadow-lg transition-all hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#713C4C]"
          >
            <img
              src={post.image}
              alt={post.caption}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-[#30231F]/80 p-3.5 flex flex-col justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-[#FFFDFC]">
              <span className="text-[9px] font-mono uppercase tracking-wider text-[#E9BFC0]">
                {post.tag}
              </span>
              <p className="text-[11px] font-sans line-clamp-3 leading-snug">{post.caption}</p>
              <div className="flex items-center gap-1 text-[11px] text-[#E9D7A8]">
                <span>@wnacreative_co ↗</span>
              </div>
            </div>
          </a>
        ))}
      </div>

      <div className="mt-4 text-center">
        <p className="text-[11px] text-[#705246]/75 font-mono">
          Editorial atelier photography from our website collection.
        </p>
      </div>

      {/* Compact Art-Directed Instagram Feature */}
      <div
        ref={featureCardRef}
        className="mt-10 rounded-[32px] bg-[#FFFDFC] border border-[#E9BFC0]/50 shadow-xl p-6 sm:p-10 md:p-12 relative overflow-hidden"
      >
        <div className="absolute -right-16 -top-16 w-56 h-56 rounded-full bg-[#E9BFC0]/20 blur-2xl pointer-events-none" />
        <div className="absolute -left-16 -bottom-16 w-56 h-56 rounded-full bg-[#E9D7A8]/25 blur-2xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8 md:gap-12">
          {/* Left: Animated Instagram Emblem with Editorial Ring */}
          <div className="flex items-center gap-6 sm:gap-8">
            <div className="relative w-24 h-24 sm:w-28 sm:h-28 flex items-center justify-center shrink-0">
              <svg
                viewBox="0 0 120 120"
                className="absolute inset-0 w-full h-full text-[#C7797B]/55 pointer-events-none"
                fill="none"
                aria-hidden="true"
              >
                <circle
                  ref={ringRef}
                  cx="60"
                  cy="60"
                  r="54"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeDasharray="6 6"
                />
                <circle
                  cx="60"
                  cy="60"
                  r="46"
                  stroke="#E9D7A8"
                  strokeWidth="1"
                  strokeOpacity="0.8"
                />
              </svg>

              <a
                ref={floatIconRef}
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit WNA Creative Co. on Instagram"
                className="group/ig w-16 h-16 sm:w-[70px] sm:h-[70px] rounded-2xl bg-gradient-to-br from-[#F7F1E9] to-[#E9BFC0]/45 border border-[#713C4C]/20 flex items-center justify-center text-[#713C4C] shadow-md transition-transform duration-300 hover:scale-110 hover:rotate-6 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#E9BFC0]"
              >
                <InstagramGlyph className="w-7 h-7 transition-transform duration-300 group-hover/ig:scale-110" />
              </a>
            </div>

            <div className="space-y-2 text-left">
              <div
                ref={handleRef}
                className="font-mono text-xs sm:text-sm tracking-[0.18em] text-[#C7797B] font-semibold inline-flex"
              >
                {handleChars.map((ch, idx) => (
                  <span key={idx} className="inline-block">
                    {ch}
                  </span>
                ))}
              </div>
              <h3 className="font-display text-3xl sm:text-4xl text-[#30231F] leading-tight">
                A little more of{" "}
                <span className="italic font-normal text-[#713C4C]">our world.</span>
              </h3>
              <p className="text-xs sm:text-sm text-[#705246] font-sans max-w-md leading-relaxed">
                Follow along for thoughtful details, new creations and little moments from the
                atelier.
              </p>
            </div>
          </div>

          {/* Right: Primary Instagram CTA */}
          <div className="shrink-0 w-full md:w-auto flex justify-center md:justify-end">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit WNA Creative Co. on Instagram"
              className="group/cta inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-[#713C4C] hover:bg-[#30231F] text-[#FFFDFC] text-xs sm:text-sm font-medium tracking-wide shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#E9BFC0]"
            >
              <InstagramGlyph className="w-4 h-4 text-[#E9D7A8]" />
              <span className="border-b border-transparent group-hover/cta:border-[#E9D7A8] transition-colors">
                Follow on Instagram
              </span>
              <span className="transform group-hover/cta:translate-x-1 transition-transform">
                ↗
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
