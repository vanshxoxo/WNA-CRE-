/**
 * WaxSealStamp — Tactile wax-seal press animation
 * Triggered by clicking the gold "A little personal. A lot of love." circular badge in the Hero.
 * Creates a satisfying press-down and impression reveal, then a small ornamental border unfolds.
 * Completely independent from the AtelierInkStamp and WNABloom interactions.
 */
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

interface WaxSealStampProps {
  isActive: boolean;
  originPos?: { x: number; y: number } | null;
  onDismiss: () => void;
}

const SEAL_MESSAGES = [
  "Made with intention. Gifted with love.",
  "Every detail tells their story.",
  "Handcrafted in Oakville. Treasured everywhere.",
  "A little personal. An awful lot of meaning.",
  "Because the right gift says what words cannot.",
];

export function WaxSealStamp({ isActive, originPos, onDismiss }: WaxSealStampProps) {
  const sealRef = useRef<HTMLDivElement>(null);
  const imprintRef = useRef<HTMLDivElement>(null);
  const borderRef = useRef<SVGSVGElement>(null);
  const [isRendered, setIsRendered] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [message] = useState(() => SEAL_MESSAGES[Math.floor(Math.random() * SEAL_MESSAGES.length)]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (isActive && !isRendered) {
      setIsRendered(true);
      setIsClosing(false);

      if (prefersReducedMotion) return;

      const origin = originPos || { x: window.innerWidth / 2, y: window.innerHeight / 2 };

      requestAnimationFrame(() => {
        const seal = sealRef.current;
        const imprint = imprintRef.current;
        if (!seal || !imprint) return;

        // Position seal at stamp origin
        gsap.set(seal, {
          position: "fixed",
          left: origin.x,
          top: origin.y,
          xPercent: -50,
          yPercent: -50,
          scale: 0.3,
          opacity: 0,
          rotation: 20,
        });

        gsap.set(imprint, { opacity: 0, scale: 0.85 });

        const tl = gsap.timeline();

        tl
          // 1. Seal presses down into view — heavy, satisfying
          .to(seal, {
            scale: 1,
            opacity: 1,
            rotation: -3,
            duration: 0.35,
            ease: "back.out(1.2)",
          })
          // 2. Press impact — slight overshoot then settle
          .to(seal, {
            scale: 0.94,
            duration: 0.12,
            ease: "power2.in",
          })
          .to(seal, {
            scale: 1.02,
            duration: 0.08,
            ease: "power2.out",
          })
          .to(seal, {
            scale: 1,
            duration: 0.14,
            ease: "power2.inOut",
          })
          // 3. Imprint text reveals
          .to(
            imprint,
            {
              opacity: 1,
              scale: 1,
              duration: 0.4,
              ease: "power3.out",
            },
            "-=0.1",
          );
      });
    } else if (!isActive && isRendered) {
      setIsClosing(true);

      if (!prefersReducedMotion) {
        const seal = sealRef.current;
        if (seal) {
          gsap.to(seal, {
            scale: 0.2,
            opacity: 0,
            rotation: 15,
            duration: 0.4,
            ease: "back.in(1.2)",
            onComplete: () => {
              setIsRendered(false);
              setIsClosing(false);
              onDismiss();
            },
          });
          return;
        }
      }

      setTimeout(() => {
        setIsRendered(false);
        setIsClosing(false);
        onDismiss();
      }, 400);
    }
  }, [isActive, isRendered, originPos, onDismiss]);

  if (!isRendered) return null;

  return (
    <>
      {/* Click-away backdrop (subtle) */}
      <div
        className="fixed inset-0 z-[150] cursor-pointer"
        onClick={() => {
          setIsClosing(true);
          onDismiss();
        }}
        aria-label="Dismiss wax seal"
      />

      {/* The Wax Seal itself */}
      <div
        ref={sealRef}
        className="fixed z-[160] pointer-events-auto cursor-pointer select-none"
        onClick={() => {
          setIsClosing(true);
          onDismiss();
        }}
        style={{ width: 220, height: 220 }}
        aria-label="WNA wax seal impression — click to dismiss"
      >
        {/* Outer wax body */}
        <div
          className={`w-full h-full rounded-full flex items-center justify-center shadow-[0_28px_60px_rgba(48,35,31,0.5),0_8px_20px_rgba(48,35,31,0.3),inset_0_-4px_12px_rgba(48,35,31,0.25),inset_0_3px_8px_rgba(255,253,250,0.15)] transition-all ${
            isClosing ? "" : ""
          }`}
          style={{
            background:
              "radial-gradient(ellipse at 35% 30%, #E9D7A8, #C9A84C 40%, #A87A28 70%, #7C5416 100%)",
          }}
        >
          {/* Inner dashed ring */}
          <div
            className="w-[88%] h-[88%] rounded-full flex items-center justify-center"
            style={{
              border: "1.5px dashed rgba(48,35,31,0.3)",
              background:
                "radial-gradient(ellipse at 40% 35%, rgba(255,253,250,0.18), transparent 60%)",
            }}
          >
            {/* Embossed central mark */}
            <div ref={imprintRef} className="text-center text-[#30231F] space-y-1 px-4">
              <div className="font-mono text-[7px] tracking-[0.4em] uppercase text-[#30231F]/70">
                ★ WNA ★
              </div>
              <div className="font-display text-3xl italic font-normal leading-none text-[#30231F]">
                atelier
              </div>
              <div className="w-10 h-px bg-[#30231F]/30 mx-auto" />
              <div className="font-mono text-[6px] tracking-[0.3em] uppercase text-[#30231F]/60">
                Oakville
              </div>
            </div>
          </div>
        </div>

        {/* Wax drip edge effect */}
        <div
          className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-6 h-4 rounded-b-full opacity-70"
          style={{
            background: "radial-gradient(ellipse at 50% 0%, #C9A84C, #7C5416)",
          }}
        />
      </div>

      {/* Message card that unfolds beneath the seal */}
      <div
        className="fixed z-[155] pointer-events-none"
        style={{
          left: originPos?.x ?? window.innerWidth / 2,
          top: (originPos?.y ?? window.innerHeight / 2) + 120,
          transform: "translate(-50%, 0)",
          maxWidth: 280,
        }}
      >
        <div
          className="glass-pill rounded-2xl px-5 py-3 text-center shadow-xl border border-[#E9D7A8]/60 animate-in fade-in slide-in-from-top-2 duration-500"
          style={{ animationDelay: "0.5s", animationFillMode: "both" }}
        >
          <p className="font-display text-sm italic text-[#30231F] leading-snug">{message}</p>
          <p className="font-mono text-[9px] tracking-wider text-[#C7797B] uppercase mt-1">
            WNA Creative Co. · Oakville
          </p>
        </div>
        <div className="text-center mt-2 font-mono text-[9px] text-[#705246] tracking-wider">
          Tap to dismiss
        </div>
      </div>
    </>
  );
}
