import gsap from "gsap";

export type RouteView = "home" | "shop" | "story" | "custom" | "contact" | "faq" | "account";

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Reusable editorial clip-path mask reveal for images on scroll or mount.
 */
export function animateImageMaskReveal(
  element: HTMLElement | null,
  options?: { delay?: number; duration?: number; trigger?: HTMLElement | null },
) {
  if (!element || prefersReducedMotion()) return;

  gsap.fromTo(
    element,
    {
      clipPath: "polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)",
      scale: 1.04,
      opacity: 0.4,
    },
    {
      clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
      scale: 1,
      opacity: 1,
      duration: options?.duration ?? 0.9,
      delay: options?.delay ?? 0,
      ease: "power3.out",
      ...(options?.trigger
        ? {
            scrollTrigger: {
              trigger: options.trigger,
              start: "top 80%",
              once: true,
            },
          }
        : {}),
    },
  );
}

/**
 * Reusable editorial text rise reveal.
 */
export function animateTextReveal(
  elements: (HTMLElement | null)[] | HTMLElement | null,
  options?: { delay?: number; stagger?: number; trigger?: HTMLElement | null },
) {
  if (!elements || prefersReducedMotion()) return;

  gsap.fromTo(
    elements,
    { y: 24, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: 0.75,
      delay: options?.delay ?? 0,
      stagger: options?.stagger ?? 0.08,
      ease: "power3.out",
      ...(options?.trigger
        ? {
            scrollTrigger: {
              trigger: options.trigger,
              start: "top 82%",
              once: true,
            },
          }
        : {}),
    },
  );
}
