import { useState, useEffect } from "react";
import { PRODUCTS_DATA, COLLECTIONS_LIST } from "../data/mockData";
import type { Product, CollectionName } from "../types";

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
  onSelectCategory: (category: CollectionName) => void;
}

export function SearchModal({
  isOpen,
  onClose,
  onSelectProduct,
  onSelectCategory,
}: SearchModalProps) {
  const [query, setQuery] = useState("");
  const [highlightedIndex, setHighlightedIndex] = useState(0);

  const filtered = PRODUCTS_DATA.filter(
    (p) =>
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.description.toLowerCase().includes(query.toLowerCase()) ||
      p.category.toLowerCase().includes(query.toLowerCase()) ||
      p.occasions.some((o) => o.toLowerCase().includes(query.toLowerCase())),
  );

  useEffect(() => {
    setHighlightedIndex(0);
  }, [query, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowDown" && filtered.length > 0) {
        e.preventDefault();
        setHighlightedIndex((prev) => (prev + 1) % filtered.length);
      } else if (e.key === "ArrowUp" && filtered.length > 0) {
        e.preventDefault();
        setHighlightedIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
      } else if (e.key === "Enter" && filtered[highlightedIndex]) {
        e.preventDefault();
        onClose();
        onSelectProduct(filtered[highlightedIndex]);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, filtered, highlightedIndex, onClose, onSelectProduct]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center p-4 md:p-8 bg-[#30231F]/60 backdrop-blur-md animate-in fade-in duration-300 pt-16 md:pt-24"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-[#F7F1E9] rounded-3xl shadow-2xl border border-white/60 p-6 md:p-8 animate-in zoom-in-95 duration-300 max-h-[85vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Search Collections"
      >
        {/* Search Input Bar */}
        <div className="relative flex items-center border-b-2 border-[#713C4C]/20 pb-3">
          <svg
            className="w-6 h-6 text-[#713C4C] mr-3 shrink-0"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="M21 21l-4.35-4.35" />
          </svg>
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search engraved coupes, vanity mirrors, hampers, bridesmaid gifts..."
            className="w-full bg-transparent text-lg md:text-xl font-display text-[#30231F] placeholder:text-[#705246]/60 outline-none"
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              className="p-1 rounded-full text-[#713C4C] hover:bg-white/80"
              aria-label="Clear search"
            >
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>
          )}
          <button
            onClick={onClose}
            aria-label="Close search"
            className="ml-3 px-3 py-1.5 rounded-full bg-white/70 hover:bg-white text-xs font-semibold uppercase text-[#713C4C]"
          >
            Esc
          </button>
        </div>

        {/* Quick Category Chips */}
        <div className="py-4 border-b border-[#713C4C]/10 flex flex-wrap gap-2">
          <span className="text-[11px] font-mono uppercase tracking-wider text-[#C7797B] self-center mr-2">
            Categories:
          </span>
          {COLLECTIONS_LIST.map((col) => (
            <button
              key={col}
              onClick={() => {
                onClose();
                onSelectCategory(col);
              }}
              className="text-xs px-3 py-1 rounded-full bg-white/80 hover:bg-[#713C4C] hover:text-white text-[#713C4C] border border-[#713C4C]/15 transition-colors"
            >
              {col}
            </button>
          ))}
        </div>

        {/* Results List */}
        <div className="flex-1 overflow-y-auto py-4 space-y-3">
          {filtered.length === 0 ? (
            <div className="py-12 text-center text-[#705246]">
              <p className="font-display text-2xl text-[#30231F]">No matches found for "{query}"</p>
              <p className="text-sm mt-1">
                Try searching for "glassware", "wedding", "mirror", or "hamper".
              </p>
            </div>
          ) : (
            filtered.map((product) => (
              <button
                key={product.id}
                onClick={() => {
                  onClose();
                  onSelectProduct(product);
                }}
                className="w-full text-left p-3 rounded-2xl bg-white hover:bg-[#FDFBF7] border border-[#E9BFC0]/30 transition-all flex items-center gap-4 group"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-16 h-16 object-cover rounded-xl bg-[#E9BFC0]/20 shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] uppercase font-mono tracking-wider text-[#C7797B]">
                      {product.category}
                    </span>
                    <span className="text-xs text-[#705246] font-medium">
                      {product.priceEstimate}
                    </span>
                  </div>
                  <h4 className="font-display text-lg text-[#30231F] group-hover:text-[#713C4C] transition-colors truncate">
                    {product.name}
                  </h4>
                  <p className="text-xs text-[#705246] truncate">{product.tagline}</p>
                </div>
                <span className="text-sm text-[#C7797B] opacity-0 group-hover:opacity-100 transition-opacity pr-2">
                  ↗
                </span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
