import { useEffect, useRef } from "react";
import gsap from "gsap";
import { prefersReducedMotion } from "../utils/motion";

export interface LightboxImage {
  src: string;
  alt: string;
  eyebrow?: string;
  title?: string;
  caption?: string;
}

interface ImageLightboxProps {
  image: LightboxImage | null;
  onClose: () => void;
}

export function ImageLightbox({ image, onClose }: ImageLightboxProps) {
  const frameRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!image) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);

    if (!prefersReducedMotion() && frameRef.current) {
      gsap.fromTo(
        frameRef.current,
        { opacity: 0, scale: 0.94, y: 16 },
        { opacity: 1, scale: 1, y: 0, duration: 0.35, ease: "power3.out" },
      );
    }

    return () => window.removeEventListener("keydown", handleKey);
  }, [image, onClose]);

  if (!image) return null;

  return (
    <div
      className="fixed inset-0 z-[170] bg-[#30231F]/88 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={image.title || image.alt}
    >
      <div
        ref={frameRef}
        onClick={(e) => e.stopPropagation()}
        className="relative max-w-4xl w-full bg-[#FFFDFC] rounded-3xl overflow-hidden shadow-2xl border border-white/40"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close image viewer"
          className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-[#FFFDFC]/90 text-[#30231F] hover:bg-[#713C4C] hover:text-white transition-colors flex items-center justify-center shadow-md cursor-pointer"
        >
          ✕
        </button>

        <div className="bg-[#F7F1E9] max-h-[72vh] flex items-center justify-center overflow-hidden">
          <img src={image.src} alt={image.alt} className="w-full max-h-[72vh] object-contain" />
        </div>

        {(image.title || image.caption || image.eyebrow) && (
          <div className="p-5 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#FFFDFC]">
            <div>
              {image.eyebrow && (
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#C7797B] font-semibold block mb-1">
                  {image.eyebrow}
                </span>
              )}
              {image.title && (
                <h3 className="font-display text-2xl text-[#30231F]">{image.title}</h3>
              )}
              {image.caption && (
                <p className="text-xs sm:text-sm text-[#705246] font-sans mt-1">{image.caption}</p>
              )}
            </div>
            <button
              type="button"
              onClick={onClose}
              className="self-start sm:self-center px-5 py-2 rounded-full border border-[#713C4C]/30 text-xs font-mono uppercase tracking-wider text-[#713C4C] hover:bg-[#713C4C] hover:text-white transition-colors shrink-0"
            >
              Close ✕
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
