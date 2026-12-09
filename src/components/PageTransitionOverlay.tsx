import { useEffect, useRef } from "react";
import gsap from "gsap";
import { prefersReducedMotion, type RouteView } from "../utils/motion";

export interface TransitionConfig {
  id: number;
  view: RouteView;
  categoryLabel?: string;
}

interface PageTransitionOverlayProps {
  transition: TransitionConfig | null;
  onMidpoint: () => void;
  onComplete: () => void;
}

const ROUTE_META: Record<
  RouteView,
  { chapter: string; title: string; bg: string; accent: string; text: string }
> = {
  home: {
    chapter: "WNA Creative Co.",
    title: "The Atelier",
    bg: "#F7F1E9",
    accent: "#713C4C",
    text: "#30231F",
  },
  shop: {
    chapter: "Curated Catalogue",
    title: "All Collections",
    bg: "#713C4C",
    accent: "#E9D7A8",
    text: "#FFFDFC",
  },
  story: {
    chapter: "Atelier Heritage",
    title: "Our Story",
    bg: "#30231F",
    accent: "#E9BFC0",
    text: "#F7F1E9",
  },
  custom: {
    chapter: "Bespoke Studio",
    title: "Custom Orders",
    bg: "#EFE4D6",
    accent: "#713C4C",
    text: "#30231F",
  },
  contact: {
    chapter: "Oakville Studio",
    title: "Get in Touch",
    bg: "#F7F1E9",
    accent: "#C7797B",
    text: "#30231F",
  },
  faq: {
    chapter: "Helpful Details",
    title: "Questions & Care",
    bg: "#FFFDFC",
    accent: "#713C4C",
    text: "#30231F",
  },
  account: {
    chapter: "Customer Atelier",
    title: "My Account",
    bg: "#F7F1E9",
    accent: "#713C4C",
    text: "#30231F",
  },
};

export function PageTransitionOverlay({
  transition,
  onMidpoint,
  onComplete,
}: PageTransitionOverlayProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const ribbonRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!transition) return;

    if (prefersReducedMotion()) {
      onMidpoint();
      onComplete();
      return;
    }

    const overlay = overlayRef.current;
    const label = labelRef.current;
    const ribbon = ribbonRef.current;
    if (!overlay || !label || !ribbon) {
      onMidpoint();
      onComplete();
      return;
    }

    const tl = gsap.timeline({
      onComplete: () => {
        gsap.set(overlay, { display: "none" });
        onComplete();
      },
    });

    // Distinct entrance direction/treatment per route family
    const isHorizontalWipe = transition.view === "shop" || transition.view === "custom";

    gsap.set(overlay, {
      display: "flex",
      clipPath: isHorizontalWipe
        ? "polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)"
        : "polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)",
      opacity: 1,
    });
    gsap.set(label, { opacity: 0, y: 14 });
    gsap.set(ribbon, { scaleX: 0, transformOrigin: "left center" });

    tl.to(overlay, {
      clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
      duration: 0.28,
      ease: "power3.inOut",
    })
      .to(
        label,
        {
          opacity: 1,
          y: 0,
          duration: 0.2,
          ease: "power2.out",
        },
        "-=0.14",
      )
      .to(
        ribbon,
        {
          scaleX: 1,
          duration: 0.22,
          ease: "power2.out",
        },
        "-=0.18",
      )
      .add(() => {
        onMidpoint();
      })
      .to(label, {
        opacity: 0,
        y: -10,
        duration: 0.16,
        ease: "power2.in",
      })
      .to(
        overlay,
        {
          clipPath: isHorizontalWipe
            ? "polygon(100% 0%, 100% 0%, 100% 100%, 100% 100%)"
            : "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",
          duration: 0.3,
          ease: "power3.inOut",
        },
        "-=0.06",
      );

    return () => {
      tl.kill();
    };
  }, [transition?.id]);

  const meta = transition ? ROUTE_META[transition.view] : ROUTE_META.home;
  const displayTitle =
    transition?.categoryLabel && transition.categoryLabel !== "All collections"
      ? transition.categoryLabel
      : meta.title;

  return (
    <div
      ref={overlayRef}
      style={{ display: "none", backgroundColor: meta.bg, color: meta.text }}
      className="fixed inset-0 z-[180] pointer-events-none items-center justify-center px-6"
      aria-hidden="true"
    >
      <div ref={labelRef} className="text-center max-w-xl space-y-3">
        <span
          className="block font-mono text-[10px] sm:text-xs uppercase tracking-[0.28em]"
          style={{ color: meta.accent }}
        >
          {meta.chapter}
        </span>
        <div className="font-display text-4xl sm:text-5xl md:text-6xl italic leading-tight">
          {displayTitle}
        </div>
        <div
          ref={ribbonRef}
          className="h-[1.5px] w-28 mx-auto rounded-full"
          style={{ backgroundColor: meta.accent }}
        />
      </div>
    </div>
  );
}
