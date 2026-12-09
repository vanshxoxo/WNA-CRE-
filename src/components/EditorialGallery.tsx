import { useRef, useState } from "react";
import { EDITORIAL_CHAPTERS } from "../data/mockData";
import type { LightboxImage } from "./ImageLightbox";

interface EditorialGalleryProps {
  onOpenLightbox?: (image: LightboxImage) => void;
}

export function EditorialGallery({ onOpenLightbox }: EditorialGalleryProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const dragStartX = useRef(0);
  const dragStartScrollLeft = useRef(0);

  const checkScroll = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
      const maxScroll = Math.max(1, scrollWidth - clientWidth);
      setCanScrollLeft(scrollLeft > 10);
      setCanScrollRight(scrollLeft < maxScroll - 10);
      setScrollProgress(Math.min(1, Math.max(0, scrollLeft / maxScroll)));
    }
  };

  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const scrollAmount = direction === "left" ? -440 : 440;
      scrollContainerRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!scrollContainerRef.current) return;
    setIsDragging(true);
    dragStartX.current = e.pageX - scrollContainerRef.current.offsetLeft;
    dragStartScrollLeft.current = scrollContainerRef.current.scrollLeft;
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging || !scrollContainerRef.current) return;
    e.preventDefault();
    const x = e.pageX - scrollContainerRef.current.offsetLeft;
    const walk = (x - dragStartX.current) * 1.4;
    scrollContainerRef.current.scrollLeft = dragStartScrollLeft.current - walk;
  };

  const stopDragging = () => {
    setIsDragging(false);
  };

  return (
    <section className="py-14 md:py-20 px-4 md:px-8 lg:px-12 max-w-[1380px] mx-auto overflow-x-clip">
      {/* Chapter Eyebrow & Headline */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-9 pb-5 border-b border-[#713C4C]/15">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#C7797B] font-semibold block mb-2">
            Chapter 07 — The Atelier Journal
          </span>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-[#30231F] leading-tight">
            Crafting memories,{" "}
            <span className="italic font-normal text-[#713C4C]">frame by frame.</span>
          </h2>
        </div>

        {/* Scroll Controls with Active Disabled States */}
        <div className="flex items-center gap-3 self-start md:self-end">
          <button
            onClick={() => scroll("left")}
            disabled={!canScrollLeft}
            aria-label="Scroll left in gallery"
            className={`w-11 h-11 rounded-full border transition-all flex items-center justify-center ${
              canScrollLeft
                ? "border-[#713C4C]/40 text-[#713C4C] hover:bg-[#713C4C] hover:text-white cursor-pointer"
                : "border-[#713C4C]/15 text-[#713C4C]/30 cursor-not-allowed"
            }`}
          >
            ←
          </button>
          <button
            onClick={() => scroll("right")}
            disabled={!canScrollRight}
            aria-label="Scroll right in gallery"
            className={`w-11 h-11 rounded-full border transition-all flex items-center justify-center ${
              canScrollRight
                ? "border-[#713C4C]/40 text-[#713C4C] hover:bg-[#713C4C] hover:text-white cursor-pointer"
                : "border-[#713C4C]/15 text-[#713C4C]/30 cursor-not-allowed"
            }`}
          >
            →
          </button>
        </div>
      </div>

      {/* Horizontal Editorial Reel with Drag-to-Scroll */}
      <div
        ref={scrollContainerRef}
        onScroll={checkScroll}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={stopDragging}
        onMouseLeave={stopDragging}
        className={`flex gap-6 md:gap-8 overflow-x-auto pb-6 pt-2 scrollbar-none select-none ${
          isDragging ? "cursor-grabbing snap-none" : "cursor-grab snap-x snap-mandatory"
        }`}
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {EDITORIAL_CHAPTERS.map((item, idx) => (
          <div
            key={idx}
            className="snap-start shrink-0 w-[300px] sm:w-[420px] md:w-[460px] rounded-3xl bg-[#FFFDFC] border border-[#E9BFC0]/40 p-5 sm:p-6 shadow-md flex flex-col justify-between group transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
          >
            <div className="space-y-4">
              {/* Image Frame with Aspect — Clickable for Full-Screen Lightbox */}
              <div
                onClick={() => {
                  if (!isDragging && onOpenLightbox) {
                    onOpenLightbox({
                      src: item.image,
                      alt: item.title,
                      eyebrow: `${item.number} / ${item.chapter}`,
                      title: item.title,
                      caption: item.description,
                    });
                  }
                }}
                className="relative rounded-2xl overflow-hidden aspect-[4/3] bg-[#E9BFC0]/20 cursor-zoom-in"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute top-3 left-3 text-[10px] font-mono uppercase tracking-widest bg-white/95 backdrop-blur-sm text-[#713C4C] px-3 py-1 rounded-full font-bold shadow-sm">
                  {item.number} / {item.chapter}
                </span>
                {onOpenLightbox && (
                  <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full bg-[#30231F]/75 text-[#FFFDFC] text-[10px] font-mono uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity">
                    View ↗
                  </span>
                )}
              </div>

              {/* Stat / Principle callout */}
              <div className="flex items-baseline gap-2 pt-1">
                <span className="font-display text-2xl sm:text-3xl font-bold text-[#713C4C]">
                  {item.stat}
                </span>
                <span className="text-xs text-[#705246] font-mono uppercase tracking-wider">
                  {item.statLabel}
                </span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl text-[#30231F] leading-tight group-hover:text-[#713C4C] transition-colors">
                {item.title}
              </h3>

              <p className="text-xs sm:text-sm text-[#705246] font-sans leading-relaxed">
                {item.description}
              </p>
            </div>

            <div className="mt-5 pt-4 border-t border-[#713C4C]/10 flex items-center justify-between text-xs text-[#C7797B] font-mono uppercase tracking-wider">
              <span>WNA Atelier Archive</span>
              <span>✧</span>
            </div>
          </div>
        ))}
      </div>

      {/* Subtle Editorial Progress Bar */}
      <div className="mt-4 flex items-center gap-4">
        <div className="h-[2px] flex-1 bg-[#713C4C]/10 rounded-full overflow-hidden">
          <div
            className="h-full bg-[#713C4C] transition-all duration-200 rounded-full"
            style={{ width: `${Math.max(15, scrollProgress * 100)}%` }}
          />
        </div>
        <span className="font-mono text-[10px] uppercase tracking-widest text-[#705246]/70 hidden sm:inline">
          Drag or scroll to explore
        </span>
      </div>
    </section>
  );
}
