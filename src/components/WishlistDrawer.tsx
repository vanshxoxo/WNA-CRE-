import { useEffect } from "react";
import type { Product } from "../types";

interface WishlistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: Product[];
  onRemoveItem: (product: Product) => void;
  onQuickView: (product: Product) => void;
  onNavigateToShop: () => void;
  onMoveToBag?: (product: Product) => void;
}

export function WishlistDrawer({
  isOpen,
  onClose,
  items,
  onRemoveItem,
  onQuickView,
  onNavigateToShop,
  onMoveToBag,
}: WishlistDrawerProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#30231F]/50 backdrop-blur-sm animate-in fade-in duration-300"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-[#F7F1E9] h-full shadow-2xl border-l border-white/60 p-6 md:p-8 flex flex-col justify-between overflow-hidden animate-in slide-in-from-right duration-400"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Wishlist Saved Items"
      >
        <div>
          <div className="flex items-center justify-between pb-5 border-b border-[#713C4C]/15">
            <div>
              <span className="text-[10px] uppercase font-mono tracking-widest text-[#C7797B] font-semibold">
                Saved Keepsakes
              </span>
              <h2 className="font-display text-3xl text-[#30231F]">
                Your Wishlist ({items.length})
              </h2>
            </div>
            <button
              onClick={onClose}
              aria-label="Close wishlist"
              className="w-10 h-10 rounded-full bg-white/70 hover:bg-white text-[#713C4C] flex items-center justify-center transition-colors shadow-sm"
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
          </div>
        </div>

        {/* List of items */}
        <div className="flex-1 overflow-y-auto py-4 space-y-4 pr-1">
          {items.length === 0 ? (
            <div className="py-20 text-center flex flex-col items-center">
              <span className="font-display text-6xl text-[#E9BFC0]">✧</span>
              <h3 className="font-display text-2xl text-[#30231F] mt-3">No saved items yet.</h3>
              <p className="text-sm text-[#705246] max-w-xs mt-2">
                Click the heart on any product concept to build your curated inspiration list.
              </p>
              <button
                onClick={() => {
                  onClose();
                  onNavigateToShop();
                }}
                className="mt-6 px-6 py-3 rounded-full bg-[#713C4C] text-[#FFFDFC] text-xs font-semibold uppercase tracking-wider hover:bg-[#30231F] transition-colors"
              >
                Browse Catalog ↗
              </button>
            </div>
          ) : (
            items.map((product) => (
              <div
                key={product.id}
                className="p-4 rounded-2xl bg-white border border-[#E9BFC0]/40 shadow-sm flex gap-4 items-center"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-20 h-20 object-cover rounded-xl bg-[#E9BFC0]/20 shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <h4 className="font-display text-lg text-[#30231F] truncate leading-tight">
                    {product.name}
                  </h4>
                  <p className="text-xs text-[#C7797B] font-medium mt-0.5">
                    {product.priceEstimate}
                  </p>
                  <p className="text-[11px] text-[#705246] truncate mt-0.5">{product.category}</p>

                  <div className="flex flex-wrap items-center gap-2.5 mt-2.5">
                    {onMoveToBag ? (
                      <button
                        onClick={() => onMoveToBag(product)}
                        className="px-2.5 py-1 rounded-md bg-[#713C4C] hover:bg-[#30231F] text-white text-[11px] font-medium transition-colors"
                      >
                        Add to Bag +
                      </button>
                    ) : null}
                    <button
                      onClick={() => {
                        onClose();
                        onQuickView(product);
                      }}
                      className="text-xs text-[#713C4C] font-semibold underline hover:text-[#30231F]"
                    >
                      Personalize ↗
                    </button>
                    <button
                      onClick={() => onRemoveItem(product)}
                      className="text-xs text-[#C7797B] hover:text-[#713C4C] underline ml-auto"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="pt-4 border-t border-[#713C4C]/15">
            <button
              onClick={() => {
                onClose();
                onNavigateToShop();
              }}
              className="w-full py-3 rounded-full bg-[#713C4C] hover:bg-[#30231F] text-[#FFFDFC] text-center text-xs font-semibold uppercase tracking-wider transition-colors"
            >
              Continue Exploring Collections
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
