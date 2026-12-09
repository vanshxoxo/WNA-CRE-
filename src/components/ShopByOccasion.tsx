import { useState } from "react";
import { OCCASIONS_LIST, PRODUCTS_DATA } from "../data/mockData";
import type { OccasionName, Product } from "../types";

interface ShopByOccasionProps {
  onQuickView: (product: Product) => void;
  onExploreOccasion: (occasion: OccasionName) => void;
}

export function ShopByOccasion({ onQuickView, onExploreOccasion }: ShopByOccasionProps) {
  const [activeOccasion, setActiveOccasion] = useState<OccasionName>("Birthday");

  const currentOccasionData =
    OCCASIONS_LIST.find((o) => o.name === activeOccasion) || OCCASIONS_LIST[0];

  // Find products matching this occasion
  const matchingProducts = PRODUCTS_DATA.filter((p) => p.occasions.includes(activeOccasion)).slice(
    0,
    3,
  );

  return (
    <section className="py-14 md:py-20 px-4 md:px-8 lg:px-12 max-w-[1380px] mx-auto">
      {/* Chapter Eyebrow & Headline */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 pb-5 border-b border-[#713C4C]/15">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#C7797B] font-semibold block mb-2">
            Chapter 08 — Big Days. Little Reasons.
          </span>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-[#30231F] leading-tight">
            There’s always <span className="italic font-normal text-[#713C4C]">an occasion.</span>
          </h2>
        </div>

        <button
          onClick={() => onExploreOccasion(activeOccasion)}
          className="self-start md:self-end text-sm font-medium text-[#713C4C] hover:text-[#30231F] border-b border-[#713C4C] pb-1 flex items-center gap-2 group transition-colors"
        >
          <span>View all {activeOccasion} concepts</span>
          <span className="transform group-hover:translate-x-1 transition-transform">↗</span>
        </button>
      </div>

      {/* Occasion Selector Pills (8 Occasions) with Smooth Selection States */}
      <div className="flex flex-wrap gap-2 sm:gap-3 mb-10">
        {OCCASIONS_LIST.map((occ) => {
          const isSelected = occ.name === activeOccasion;
          return (
            <button
              key={occ.name}
              onClick={() => setActiveOccasion(occ.name)}
              className={`px-4 sm:px-5 py-2.5 sm:py-3 rounded-full text-xs sm:text-sm font-medium transition-all duration-300 flex items-center gap-2 ${
                isSelected
                  ? "bg-[#713C4C] text-[#FFFDFC] shadow-md scale-105"
                  : "bg-[#FFFDFC] text-[#713C4C] hover:bg-[#E9BFC0]/30 border border-[#713C4C]/20"
              }`}
            >
              <span>{occ.name}</span>
              {isSelected && <span className="text-[#E9D7A8] text-xs">✧</span>}
            </button>
          );
        })}
      </div>

      {/* Dynamic Occasion Feature Banner + Matching Products */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
        {/* Left Moodboard Card with Crossfade Image */}
        <div className="lg:col-span-5 rounded-3xl overflow-hidden relative bg-[#30231F] text-[#FFFDFC] p-7 sm:p-10 flex flex-col justify-between min-h-[400px] shadow-xl">
          <img
            key={currentOccasionData.name}
            src={currentOccasionData.image}
            alt={currentOccasionData.name}
            className="absolute inset-0 w-full h-full object-cover opacity-40 transition-all duration-700 hover:scale-105 animate-in fade-in"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#30231F] via-[#30231F]/50 to-transparent" />

          <div className="relative z-10">
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#E9BFC0] bg-[#713C4C]/90 px-3 py-1 rounded-full font-semibold">
              {currentOccasionData.tag}
            </span>
            <h3 className="font-display text-4xl sm:text-5xl text-white mt-4 leading-tight">
              {currentOccasionData.name}
            </h3>
          </div>

          <div className="relative z-10 pt-6 border-t border-white/20">
            <p className="text-sm font-sans text-[#F7F1E9]/90 leading-relaxed">
              {currentOccasionData.description}
            </p>
            <button
              onClick={() => onExploreOccasion(activeOccasion)}
              className="mt-6 px-6 py-2.5 rounded-full bg-[#E9BFC0] text-[#713C4C] text-xs font-semibold uppercase tracking-wider hover:bg-white transition-colors shadow-sm"
            >
              Explore {activeOccasion} Picks ↗
            </button>
          </div>
        </div>

        {/* Right Product Grid */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
          {matchingProducts.map((p) => (
            <div
              key={p.id}
              onClick={() => onQuickView(p)}
              className="group cursor-pointer rounded-2xl bg-[#FFFDFC] border border-[#E9BFC0]/30 p-4 shadow-sm hover:shadow-md transition-all flex flex-col justify-between hover:-translate-y-1"
            >
              <div>
                <div className="relative rounded-xl overflow-hidden aspect-[4/5] mb-3 bg-[#E9BFC0]/20">
                  <img
                    src={p.image}
                    alt={p.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute bottom-2 left-2 text-[9px] font-mono uppercase tracking-wider bg-white/90 text-[#713C4C] px-2 py-0.5 rounded font-semibold shadow-sm">
                    {p.badge || "Sample Concept"}
                  </span>
                </div>
                <h4 className="font-display text-lg text-[#30231F] group-hover:text-[#713C4C] transition-colors leading-snug">
                  {p.name}
                </h4>
                <p className="text-xs text-[#705246] mt-1 line-clamp-2 font-sans">{p.tagline}</p>
              </div>

              <div className="mt-4 pt-3 border-t border-[#713C4C]/10 flex items-center justify-between text-xs text-[#713C4C] font-semibold">
                <span>Personalize</span>
                <span className="group-hover:translate-x-1 transition-transform">↗</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
