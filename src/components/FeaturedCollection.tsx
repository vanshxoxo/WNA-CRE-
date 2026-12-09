import { useState } from "react";
import { PRODUCTS_DATA } from "../data/mockData";
import type { Product } from "../types";

interface FeaturedCollectionProps {
  onQuickView: (product: Product) => void;
  onExploreAll: () => void;
  wishlistIds: number[];
  onToggleWishlist: (product: Product) => void;
}

export function FeaturedCollection({
  onQuickView,
  onExploreAll,
  wishlistIds,
  onToggleWishlist,
}: FeaturedCollectionProps) {
  const featured = PRODUCTS_DATA.filter((p) => p.isFeatured);
  const [animatingHeartId, setAnimatingHeartId] = useState<number | null>(null);

  const handleHeartClick = (e: React.MouseEvent, product: Product) => {
    e.stopPropagation();
    setAnimatingHeartId(product.id);
    onToggleWishlist(product);
    setTimeout(() => {
      setAnimatingHeartId(null);
    }, 400);
  };

  return (
    <section className="py-14 md:py-20 px-4 md:px-8 lg:px-12 max-w-[1380px] mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 pb-5 border-b border-[#713C4C]/15">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#C7797B] font-semibold block mb-2">
            Chapter 05 — The Thoughtful Edit
          </span>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-[#30231F] leading-tight">
            Good things, <span className="italic font-normal text-[#713C4C]">made personal.</span>
          </h2>
        </div>
        <button
          onClick={onExploreAll}
          className="self-start md:self-end text-sm font-medium text-[#713C4C] hover:text-[#30231F] border-b border-[#713C4C] pb-1 flex items-center gap-2 group transition-colors"
        >
          <span>Discover the full edit</span>
          <span className="transform group-hover:translate-x-1 transition-transform">↗</span>
        </button>
      </div>

      {/* Grid of Product Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-7">
        {featured.map((product) => {
          const isSaved = wishlistIds.includes(product.id);
          const isHeartAnimating = animatingHeartId === product.id;

          return (
            <article
              key={product.id}
              className="group flex flex-col justify-between rounded-3xl bg-[#FFFDFC] border border-[#E9BFC0]/30 p-4 transition-all duration-500 hover:shadow-xl hover:-translate-y-1"
            >
              <div>
                {/* Visual Image Container with Dual-Image Reveal */}
                <div
                  onClick={() => onQuickView(product)}
                  className="relative rounded-2xl overflow-hidden aspect-[4/5] bg-[#E9BFC0]/20 mb-4 cursor-pointer"
                >
                  {/* Primary Image */}
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-opacity duration-700 group-hover:opacity-0"
                  />
                  {/* Secondary Image on Hover */}
                  <img
                    src={product.secondaryImage}
                    alt={`${product.name} alternate view`}
                    className="absolute inset-0 w-full h-full object-cover opacity-0 transition-all duration-700 group-hover:opacity-100 group-hover:scale-105"
                  />

                  {/* Top Badges */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
                    <span className="text-[9px] font-mono uppercase tracking-widest bg-[#FFFDFC]/95 text-[#713C4C] px-2.5 py-1 rounded-full font-semibold shadow-sm border border-[#E9BFC0]/40">
                      Sample Concept
                    </span>
                    {product.badge && (
                      <span className="text-[9px] font-mono uppercase tracking-widest bg-[#713C4C] text-[#FFFDFC] px-2.5 py-1 rounded-full font-semibold shadow-sm">
                        {product.badge}
                      </span>
                    )}
                  </div>

                  {/* Wishlist Button with Click Bounce Animation */}
                  <button
                    onClick={(e) => handleHeartClick(e, product)}
                    aria-label={isSaved ? "Remove from wishlist" : "Save to wishlist"}
                    className={`absolute bottom-3 right-3 w-9 h-9 rounded-full bg-white/95 text-[#713C4C] flex items-center justify-center shadow-md transition-all ${
                      isHeartAnimating ? "scale-125" : "hover:scale-110"
                    } ${isSaved ? "text-[#C7797B]" : ""}`}
                  >
                    <svg
                      className="w-4 h-4 transition-transform"
                      viewBox="0 0 24 24"
                      fill={isSaved ? "#C7797B" : "none"}
                      stroke="currentColor"
                      strokeWidth="1.8"
                    >
                      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                    </svg>
                  </button>

                  {/* Hover Quick View Trigger bar */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onQuickView(product);
                    }}
                    className="absolute inset-x-3 bottom-3 py-3 rounded-xl bg-[#FFFDFC]/95 text-[#713C4C] text-xs font-semibold uppercase tracking-wider transition-all duration-300 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 text-center shadow-lg hover:bg-[#713C4C] hover:text-white"
                  >
                    Personalize Piece ↗
                  </button>
                </div>

                {/* Metadata */}
                <div className="space-y-1.5 px-1">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#C7797B] block">
                    {product.category}
                  </span>
                  <h3
                    onClick={() => onQuickView(product)}
                    className="font-display text-xl sm:text-2xl text-[#30231F] leading-tight cursor-pointer hover:text-[#713C4C] transition-colors"
                  >
                    {product.name}
                  </h3>
                  <p className="text-xs text-[#705246] line-clamp-2 leading-relaxed font-sans">
                    {product.tagline}
                  </p>
                </div>
              </div>

              {/* Price & Action */}
              <div className="pt-4 mt-4 border-t border-[#713C4C]/10 flex items-center justify-between px-1">
                <span className="text-xs font-semibold text-[#30231F] font-sans">
                  {product.priceEstimate}
                </span>
                <button
                  onClick={() => onQuickView(product)}
                  className="text-xs font-semibold text-[#713C4C] underline hover:text-[#30231F]"
                >
                  Details ↗
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
