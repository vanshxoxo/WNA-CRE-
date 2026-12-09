import { useState, useEffect, useRef } from "react";
import {
  PRODUCTS_DATA,
  COLLECTIONS_LIST,
  COLLECTIONS_DATA,
  OCCASIONS_LIST,
} from "../data/mockData";
import type { Product, CollectionName, OccasionName } from "../types";
import { animateImageMaskReveal, animateTextReveal } from "../utils/motion";

interface ShopPageProps {
  initialCategory?: CollectionName | "All collections";
  onQuickView: (product: Product) => void;
  wishlistIds: number[];
  onToggleWishlist: (product: Product) => void;
  onNavigateToCustom: () => void;
}

function parsePrice(priceEstimate: string): number {
  const match = priceEstimate.match(/\d+/);
  return match ? parseInt(match[0], 10) : 0;
}

export function ShopPage({
  initialCategory = "All collections",
  onQuickView,
  wishlistIds,
  onToggleWishlist,
  onNavigateToCustom,
}: ShopPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<CollectionName | "All collections">(
    initialCategory,
  );
  const [selectedOccasion, setSelectedOccasion] = useState<OccasionName | "All occasions">(
    "All occasions",
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<"featured" | "name-asc" | "price-asc" | "price-desc">(
    "featured",
  );

  const headerRef = useRef<HTMLDivElement>(null);
  const collectionImgRef = useRef<HTMLDivElement>(null);

  const activeCollectionMeta =
    selectedCategory !== "All collections"
      ? COLLECTIONS_DATA.find((c) => c.title === selectedCategory)
      : null;

  // Sync when navigating to a new category from Header/MegaMenu while already on ShopPage
  useEffect(() => {
    setSelectedCategory(initialCategory);
  }, [initialCategory]);

  useEffect(() => {
    animateTextReveal(headerRef.current);
    if (collectionImgRef.current) {
      animateImageMaskReveal(collectionImgRef.current);
    }
  }, [selectedCategory]);

  const filtered = PRODUCTS_DATA.filter((p) => {
    const matchesCategory =
      selectedCategory === "All collections" || p.category === selectedCategory;
    const matchesOccasion =
      selectedOccasion === "All occasions" || p.occasions.includes(selectedOccasion);
    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.tagline.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesOccasion && matchesSearch;
  });

  const sorted = [...filtered].sort((a, b) => {
    if (sortBy === "name-asc") return a.name.localeCompare(b.name);
    if (sortBy === "price-asc") return parsePrice(a.priceEstimate) - parsePrice(b.priceEstimate);
    if (sortBy === "price-desc") return parsePrice(b.priceEstimate) - parsePrice(a.priceEstimate);
    return 0; // default featured order
  });

  return (
    <main className="pt-8 pb-28 px-4 md:px-8 lg:px-12 max-w-[1380px] mx-auto min-h-screen">
      {/* Header Banner (Collection-Specific Editorial Intro when filtered) */}
      <div ref={headerRef} className="py-12 md:py-16 border-b border-[#713C4C]/15 mb-10">
        {activeCollectionMeta ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <button
                type="button"
                onClick={() => setSelectedCategory("All collections")}
                className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#713C4C] hover:text-[#30231F] transition-colors"
              >
                <span>← All Collections</span>
              </button>
              <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#C7797B] font-semibold block">
                {activeCollectionMeta.tag}
              </span>
              <h1 className="font-display text-4xl sm:text-6xl text-[#30231F] leading-tight">
                {activeCollectionMeta.title}
              </h1>
              <p className="text-sm sm:text-base text-[#705246] max-w-xl font-sans leading-relaxed">
                {activeCollectionMeta.description}
              </p>
            </div>
            <div className="lg:col-span-5">
              <div
                ref={collectionImgRef}
                className="rounded-3xl overflow-hidden aspect-[16/10] border-2 border-white shadow-xl bg-[#E9BFC0]/20"
              >
                <img
                  src={activeCollectionMeta.image}
                  alt={activeCollectionMeta.title}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        ) : (
          <>
            <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#C7797B] font-semibold block mb-2">
              The WNA Boutique Catalog
            </span>
            <h1 className="font-display text-4xl sm:text-6xl md:text-7xl text-[#30231F] leading-tight">
              A little something.{" "}
              <span className="italic font-normal text-[#713C4C]">A lot of meaning.</span>
            </h1>
            <p className="mt-4 text-sm sm:text-base text-[#705246] max-w-2xl font-sans leading-relaxed">
              Explore sample pieces designed in our Oakville atelier. Each design is a starting
              point: names, dates, bespoke illustrations, and colourways are tailored for you.
            </p>
          </>
        )}
      </div>

      {/* Filters and Search Bar */}
      <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-6 pb-8 mb-8 border-b border-[#713C4C]/10">
        {/* Category Pills */}
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setSelectedCategory("All collections")}
            className={`px-4 py-2 rounded-full text-xs font-medium transition-all ${
              selectedCategory === "All collections"
                ? "bg-[#713C4C] text-[#FFFDFC] shadow"
                : "bg-white text-[#713C4C] hover:bg-[#E9BFC0]/30 border border-[#713C4C]/15"
            }`}
          >
            All Collections ({PRODUCTS_DATA.length})
          </button>
          {COLLECTIONS_LIST.map((col) => {
            const isSelected = selectedCategory === col;
            return (
              <button
                key={col}
                onClick={() => setSelectedCategory(col)}
                className={`px-4 py-2 rounded-full text-xs font-medium transition-all ${
                  isSelected
                    ? "bg-[#713C4C] text-[#FFFDFC] shadow"
                    : "bg-white text-[#713C4C] hover:bg-[#E9BFC0]/30 border border-[#713C4C]/15"
                }`}
              >
                {col}
              </button>
            );
          })}
        </div>

        {/* Search & Sort Controls */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 sm:w-64">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter by keyword..."
              className="w-full pl-9 pr-4 py-2 rounded-full bg-white border border-[#713C4C]/20 text-xs text-[#30231F] focus:outline-none focus:border-[#713C4C]"
            />
            <svg
              className="w-3.5 h-3.5 text-[#705246] absolute left-3 top-2.5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="M21 21l-4.35-4.35" />
            </svg>
          </div>

          <select
            value={selectedOccasion}
            onChange={(e) => setSelectedOccasion(e.target.value as any)}
            aria-label="Filter by occasion"
            className="px-4 py-2 rounded-full bg-white border border-[#713C4C]/20 text-xs text-[#713C4C] font-medium outline-none"
          >
            <option value="All occasions">Occasion: All</option>
            {OCCASIONS_LIST.map((occ) => (
              <option key={occ.name} value={occ.name}>
                {occ.name}
              </option>
            ))}
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            aria-label="Sort products"
            className="px-4 py-2 rounded-full bg-white border border-[#713C4C]/20 text-xs text-[#713C4C] font-medium outline-none"
          >
            <option value="featured">Sort: Atelier Featured</option>
            <option value="name-asc">Sort: Name (A–Z)</option>
            <option value="price-asc">Sort: Price (Low–High)</option>
            <option value="price-desc">Sort: Price (High–Low)</option>
          </select>
        </div>
      </div>

      {/* Active Result Count & Reset */}
      <div className="flex items-center justify-between text-xs text-[#705246] font-mono mb-6">
        <span>
          Showing {sorted.length} {sorted.length === 1 ? "concept" : "concepts"}
        </span>
        {(selectedCategory !== "All collections" ||
          selectedOccasion !== "All occasions" ||
          searchQuery.trim() !== "") && (
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("All collections");
              setSelectedOccasion("All occasions");
              setSearchQuery("");
            }}
            className="text-[#713C4C] underline hover:text-[#30231F] transition-colors cursor-pointer"
          >
            Reset filters
          </button>
        )}
      </div>

      {/* Product Grid */}
      {sorted.length === 0 ? (
        <div className="py-24 text-center max-w-md mx-auto">
          <span className="font-display text-6xl text-[#C7797B]">✳</span>
          <h3 className="font-display text-3xl text-[#30231F] mt-4">No matching concepts found.</h3>
          <p className="text-sm text-[#705246] mt-2 font-sans">
            Have something singular in mind? We craft completely custom orders from your
            imagination.
          </p>
          <button
            onClick={onNavigateToCustom}
            className="mt-6 px-8 py-3.5 rounded-full bg-[#713C4C] text-[#FFFDFC] text-xs font-semibold uppercase tracking-wider hover:bg-[#30231F] transition-colors"
          >
            Request a Custom Piece ↗
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
          {sorted.map((product) => {
            const isSaved = wishlistIds.includes(product.id);

            return (
              <article
                key={product.id}
                className="group flex flex-col justify-between rounded-3xl bg-[#FFFDFC] border border-[#E9BFC0]/30 p-4 transition-all duration-500 hover:shadow-xl hover:-translate-y-1"
              >
                <div>
                  <div className="relative rounded-2xl overflow-hidden aspect-[4/5] bg-[#E9BFC0]/20 mb-4 cursor-pointer">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover transition-opacity duration-700 group-hover:opacity-0"
                    />
                    <img
                      src={product.secondaryImage}
                      alt={`${product.name} alternate view`}
                      className="absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-700 group-hover:opacity-100 group-hover:scale-105"
                    />

                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
                      <span className="text-[9px] font-mono uppercase tracking-widest bg-[#FFFDFC]/95 text-[#713C4C] px-2.5 py-1 rounded-full font-semibold shadow-sm border border-[#E9BFC0]/40">
                        Concept Sample
                      </span>
                      {product.badge && (
                        <span className="text-[9px] font-mono uppercase tracking-widest bg-[#713C4C] text-[#FFFDFC] px-2.5 py-1 rounded-full font-semibold shadow-sm">
                          {product.badge}
                        </span>
                      )}
                    </div>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleWishlist(product);
                      }}
                      aria-label={isSaved ? "Remove from wishlist" : "Save to wishlist"}
                      className={`absolute bottom-3 right-3 w-9 h-9 rounded-full bg-white/95 text-[#713C4C] flex items-center justify-center shadow-md transition-transform hover:scale-110 ${
                        isSaved ? "text-[#C7797B]" : ""
                      }`}
                    >
                      <svg
                        className="w-4 h-4"
                        viewBox="0 0 24 24"
                        fill={isSaved ? "#C7797B" : "none"}
                        stroke="currentColor"
                        strokeWidth="1.8"
                      >
                        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                      </svg>
                    </button>

                    <button
                      onClick={() => onQuickView(product)}
                      className="absolute inset-x-3 bottom-3 py-3 rounded-xl bg-[#FFFDFC]/95 text-[#713C4C] text-xs font-semibold uppercase tracking-wider transition-all duration-300 opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 text-center shadow-lg hover:bg-[#713C4C] hover:text-white"
                    >
                      Personalize Piece ↗
                    </button>
                  </div>

                  <div className="space-y-1 px-1">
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

                <div className="pt-4 mt-4 border-t border-[#713C4C]/10 flex items-center justify-between px-1">
                  <span className="text-xs font-semibold text-[#30231F] font-sans">
                    {product.priceEstimate}
                  </span>
                  <button
                    onClick={() => onQuickView(product)}
                    className="text-xs font-semibold text-[#713C4C] underline hover:text-[#30231F]"
                  >
                    Personalize ↗
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </main>
  );
}
