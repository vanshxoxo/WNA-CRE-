import { useRef } from "react";
import { COLLECTIONS_DATA } from "../data/mockData";
import type { CollectionName } from "../types";

interface CollectionDiscoveryProps {
  onSelectCollection: (name: CollectionName) => void;
  onExploreAll: () => void;
}

export function CollectionDiscovery({
  onSelectCollection,
  onExploreAll,
}: CollectionDiscoveryProps) {
  const panel1ImgRef = useRef<HTMLImageElement>(null);
  const panel2ImgRef = useRef<HTMLImageElement>(null);

  const handlePanelMouseMove = (
    e: React.MouseEvent<HTMLDivElement>,
    imgRef: React.RefObject<HTMLImageElement | null>,
  ) => {
    if (window.matchMedia("(pointer: coarse)").matches || !imgRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * -14;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -14;
    imgRef.current.style.transform = `scale(1.06) translate3d(${x}px, ${y}px, 0)`;
  };

  const handlePanelMouseLeave = (imgRef: React.RefObject<HTMLImageElement | null>) => {
    if (!imgRef.current) return;
    imgRef.current.style.transform = "";
  };
  return (
    <section className="py-14 md:py-20 px-4 md:px-8 lg:px-12 max-w-[1380px] mx-auto">
      {/* Chapter Eyebrow & Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 pb-5 border-b border-[#713C4C]/15">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#C7797B] font-semibold block mb-2">
            Chapter 03 — Curated Disciplines
          </span>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-[#30231F] leading-tight">
            Little things.{" "}
            <span className="italic font-normal text-[#713C4C]">Lovely possibilities.</span>
          </h2>
        </div>
        <button
          onClick={onExploreAll}
          className="self-start md:self-end text-sm font-medium text-[#713C4C] hover:text-[#30231F] border-b border-[#713C4C] pb-1 flex items-center gap-2 group transition-colors"
        >
          <span>Explore all 6 collections</span>
          <span className="transform group-hover:translate-x-1 transition-transform">↗</span>
        </button>
      </div>

      {/* Asymmetric Editorial Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8 items-stretch">
        {/* Panel 1: Tall Signature Feature (Glassware - 7 cols) */}
        <div
          onClick={() => onSelectCollection(COLLECTIONS_DATA[1].title)}
          onMouseMove={(e) => handlePanelMouseMove(e, panel1ImgRef)}
          onMouseLeave={() => handlePanelMouseLeave(panel1ImgRef)}
          className="md:col-span-7 group cursor-pointer relative rounded-[32px] overflow-hidden bg-[#E9BFC0]/20 border border-white/80 atelier-shadow flex flex-col justify-between min-h-[480px] p-7 md:p-10 transition-all duration-700 hover:shadow-2xl"
        >
          <img
            ref={panel1ImgRef}
            src={COLLECTIONS_DATA[1].image}
            alt={COLLECTIONS_DATA[1].title}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#30231F]/85 via-[#30231F]/30 to-transparent transition-opacity group-hover:opacity-90" />

          {/* Top Tag & Interactive Arrow */}
          <div className="relative z-10 flex justify-between items-start">
            <span className="px-3.5 py-1 rounded-full bg-[#FFFDFC]/90 backdrop-blur-md text-[#713C4C] text-[10px] font-mono uppercase tracking-widest font-semibold border border-white/60 transition-transform group-hover:translate-x-1">
              {COLLECTIONS_DATA[1].tag}
            </span>
            <span className="w-10 h-10 rounded-full bg-white/80 backdrop-blur-md text-[#713C4C] flex items-center justify-center font-serif text-lg group-hover:bg-[#FFFDFC] group-hover:rotate-45 transition-all shadow-sm">
              ↗
            </span>
          </div>

          {/* Bottom Content */}
          <div className="relative z-10 text-[#FFFDFC] space-y-1.5">
            <span className="text-xs font-mono text-[#E9BFC0] tracking-wider uppercase block">
              01 / Signature Drinkware
            </span>
            <h3 className="font-display text-3xl sm:text-4xl lg:text-5xl font-normal leading-tight text-white group-hover:text-[#F7E7E7] transition-colors">
              {COLLECTIONS_DATA[1].title}
            </h3>
            <p className="text-sm font-sans text-[#F7F1E9]/85 max-w-md line-clamp-2 transition-opacity group-hover:text-white">
              {COLLECTIONS_DATA[1].description}
            </p>
          </div>
        </div>

        {/* Panel 2: Hand-Painted Botanical (5 cols) */}
        <div
          onClick={() => onSelectCollection(COLLECTIONS_DATA[2].title)}
          onMouseMove={(e) => handlePanelMouseMove(e, panel2ImgRef)}
          onMouseLeave={() => handlePanelMouseLeave(panel2ImgRef)}
          className="md:col-span-5 group cursor-pointer relative rounded-[32px] overflow-hidden bg-[#E9D7A8]/30 border border-white/80 atelier-shadow flex flex-col justify-between min-h-[480px] p-7 md:p-10 transition-all duration-700 hover:shadow-2xl"
        >
          <img
            ref={panel2ImgRef}
            src={COLLECTIONS_DATA[2].image}
            alt={COLLECTIONS_DATA[2].title}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#30231F]/80 via-transparent to-transparent" />

          <div className="relative z-10 flex justify-between items-start">
            <span className="px-3.5 py-1 rounded-full bg-[#FFFDFC]/90 backdrop-blur-md text-[#713C4C] text-[10px] font-mono uppercase tracking-widest font-semibold transition-transform group-hover:translate-x-1">
              {COLLECTIONS_DATA[2].tag}
            </span>
            <span className="w-10 h-10 rounded-full bg-white/80 backdrop-blur-md text-[#713C4C] flex items-center justify-center font-serif text-lg group-hover:bg-[#FFFDFC] group-hover:rotate-45 transition-all shadow-sm">
              ↗
            </span>
          </div>

          <div className="relative z-10 text-[#FFFDFC] space-y-1.5">
            <span className="text-xs font-mono text-[#E9D7A8] tracking-wider uppercase block">
              02 / Artisan Brushwork
            </span>
            <h3 className="font-display text-3xl sm:text-4xl text-white leading-tight group-hover:text-[#F7E7E7] transition-colors">
              {COLLECTIONS_DATA[2].title}
            </h3>
            <p className="text-xs sm:text-sm font-sans text-[#F7F1E9]/85 line-clamp-2">
              {COLLECTIONS_DATA[2].subtitle}
            </p>
          </div>
        </div>

        {/* Panel 3: Mirrors & Accessories (4 cols) */}
        <div
          onClick={() => onSelectCollection(COLLECTIONS_DATA[3].title)}
          className="md:col-span-4 group cursor-pointer relative rounded-[28px] overflow-hidden bg-[#FFFDFC] border border-[#713C4C]/15 atelier-shadow p-5 flex flex-col justify-between min-h-[360px] transition-all duration-500 hover:shadow-xl hover:-translate-y-1"
        >
          <div className="rounded-2xl overflow-hidden aspect-[4/3] relative mb-3 bg-[#E9BFC0]/15">
            <img
              src={COLLECTIONS_DATA[3].image}
              alt={COLLECTIONS_DATA[3].title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-white/90 text-[#713C4C] text-[9px] font-mono uppercase tracking-widest font-semibold shadow-sm">
              {COLLECTIONS_DATA[3].tag}
            </span>
          </div>
          <div>
            <h4 className="font-display text-2xl text-[#30231F] group-hover:text-[#713C4C] transition-colors">
              {COLLECTIONS_DATA[3].title}
            </h4>
            <p className="text-xs text-[#705246] mt-1 line-clamp-2 font-sans">
              {COLLECTIONS_DATA[3].subtitle}
            </p>
          </div>
          <div className="mt-3 pt-3 border-t border-[#713C4C]/10 flex items-center justify-between text-xs text-[#713C4C] font-semibold">
            <span>Explore pieces</span>
            <span className="group-hover:translate-x-1 transition-transform">↗</span>
          </div>
        </div>

        {/* Panel 4: Wedding & Celebration (4 cols) */}
        <div
          onClick={() => onSelectCollection(COLLECTIONS_DATA[4].title)}
          className="md:col-span-4 group cursor-pointer relative rounded-[28px] overflow-hidden bg-[#FFFDFC] border border-[#713C4C]/15 atelier-shadow p-5 flex flex-col justify-between min-h-[360px] transition-all duration-500 hover:shadow-xl hover:-translate-y-1"
        >
          <div className="rounded-2xl overflow-hidden aspect-[4/3] relative mb-3 bg-[#E9BFC0]/15">
            <img
              src={COLLECTIONS_DATA[4].image}
              alt={COLLECTIONS_DATA[4].title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-white/90 text-[#713C4C] text-[9px] font-mono uppercase tracking-widest font-semibold shadow-sm">
              {COLLECTIONS_DATA[4].tag}
            </span>
          </div>
          <div>
            <h4 className="font-display text-2xl text-[#30231F] group-hover:text-[#713C4C] transition-colors">
              {COLLECTIONS_DATA[4].title}
            </h4>
            <p className="text-xs text-[#705246] mt-1 line-clamp-2 font-sans">
              {COLLECTIONS_DATA[4].subtitle}
            </p>
          </div>
          <div className="mt-3 pt-3 border-t border-[#713C4C]/10 flex items-center justify-between text-xs text-[#713C4C] font-semibold">
            <span>Explore pieces</span>
            <span className="group-hover:translate-x-1 transition-transform">↗</span>
          </div>
        </div>

        {/* Panel 5: Gift Sets & Hampers (4 cols) */}
        <div
          onClick={() => onSelectCollection(COLLECTIONS_DATA[5].title)}
          className="md:col-span-4 group cursor-pointer relative rounded-[28px] overflow-hidden bg-[#FFFDFC] border border-[#713C4C]/15 atelier-shadow p-5 flex flex-col justify-between min-h-[360px] transition-all duration-500 hover:shadow-xl hover:-translate-y-1"
        >
          <div className="rounded-2xl overflow-hidden aspect-[4/3] relative mb-3 bg-[#E9BFC0]/15">
            <img
              src={COLLECTIONS_DATA[5].image}
              alt={COLLECTIONS_DATA[5].title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-white/90 text-[#713C4C] text-[9px] font-mono uppercase tracking-widest font-semibold shadow-sm">
              {COLLECTIONS_DATA[5].tag}
            </span>
          </div>
          <div>
            <h4 className="font-display text-2xl text-[#30231F] group-hover:text-[#713C4C] transition-colors">
              {COLLECTIONS_DATA[5].title}
            </h4>
            <p className="text-xs text-[#705246] mt-1 line-clamp-2 font-sans">
              {COLLECTIONS_DATA[5].subtitle}
            </p>
          </div>
          <div className="mt-3 pt-3 border-t border-[#713C4C]/10 flex items-center justify-between text-xs text-[#713C4C] font-semibold">
            <span>Explore pieces</span>
            <span className="group-hover:translate-x-1 transition-transform">↗</span>
          </div>
        </div>
      </div>

      <div className="mt-8 text-center">
        <p className="text-xs text-[#705246]/80 font-mono">
          An invitation to imagine. All imagery represents art-directed aesthetic direction.
        </p>
      </div>
    </section>
  );
}
