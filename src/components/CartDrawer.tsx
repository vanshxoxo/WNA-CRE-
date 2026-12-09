import { useEffect } from "react";
import type { BagItem } from "../types";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: BagItem[];
  onUpdateQuantity: (index: number, quantity: number) => void;
  onRemoveItem: (index: number) => void;
  onNavigateToShop: () => void;
  onProceedToCheckout?: () => void;
}

export function CartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onNavigateToShop,
  onProceedToCheckout,
}: CartDrawerProps) {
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

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  // Calculate estimated total
  const estimatedSubtotal = items.reduce((sum, item) => {
    const match = item.product.priceEstimate.match(/\$?(\d+)/);
    const val = match ? parseInt(match[1], 10) : 45;
    return sum + val * item.quantity;
  }, 0);

  // Generate mailto link with formatted cart details
  const emailSubject = encodeURIComponent(
    "WNA Creative Co. — Bespoke Gift Inquiry & Preview Order",
  );
  const emailBody = encodeURIComponent(
    `Hello WNA Creative Co.,\n\nI have explored your boutique collection and would love to request confirmed CAD pricing and availability for the following personalized gift selections:\n\n` +
      items
        .map(
          (item, idx) =>
            `${idx + 1}. ${item.product.name} (Qty: ${item.quantity})\n   - Category: ${
              item.product.category
            }\n   - Personalization: "${item.personalization}"\n   - Font Style: ${
              item.fontPreference
            }\n   - Packaging: ${item.packagingNote}\n`,
        )
        .join("\n") +
      `\nPlease let me know your production timeline and next steps for finalizing this order.\n\nThank you!`,
  );

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#30231F]/50 backdrop-blur-sm animate-in fade-in duration-300"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-[#F7F1E9] h-full shadow-2xl border-l border-white/60 p-6 md:p-8 flex flex-col justify-between overflow-hidden animate-in slide-in-from-right duration-400"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Shopping Bag Preview"
      >
        {/* Drawer Header */}
        <div>
          <div className="flex items-center justify-between pb-5 border-b border-[#713C4C]/15">
            <div>
              <span className="text-[10px] uppercase font-mono tracking-widest text-[#C7797B] font-semibold">
                Atelier Selections
              </span>
              <h2 className="font-display text-3xl text-[#30231F]">
                Your Shopping Bag ({totalItems})
              </h2>
            </div>
            <button
              onClick={onClose}
              aria-label="Close bag"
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

          <div className="my-3 py-2 px-3 bg-[#E9D7A8]/50 rounded-xl text-xs text-[#705246] border border-[#713C4C]/10 flex items-center gap-2">
            <span className="text-[#713C4C]">✧</span>
            <span>Oakville Atelier. Complimentary hand-tied packaging on all bespoke orders.</span>
          </div>
        </div>

        {/* Items List */}
        <div className="flex-1 overflow-y-auto py-4 space-y-4 pr-1">
          {items.length === 0 ? (
            <div className="py-20 text-center flex flex-col items-center">
              <span className="font-display text-6xl text-[#E9BFC0]">♡</span>
              <h3 className="font-display text-2xl text-[#30231F] mt-3">
                Your bag is waiting for something personal.
              </h3>
              <p className="text-sm text-[#705246] max-w-xs mt-2">
                Explore our engraved glassware, hand-painted trays, and curated gift hampers.
              </p>
              <button
                onClick={() => {
                  onClose();
                  onNavigateToShop();
                }}
                className="mt-6 px-6 py-3 rounded-full bg-[#713C4C] text-[#FFFDFC] text-xs font-semibold uppercase tracking-wider hover:bg-[#30231F] transition-colors"
              >
                Explore Collections ↗
              </button>
            </div>
          ) : (
            items.map((item, index) => (
              <div
                key={item.id || index}
                className="p-4 rounded-2xl bg-white border border-[#E9BFC0]/40 shadow-sm flex gap-4"
              >
                <img
                  src={item.product.image}
                  alt={item.product.name}
                  className="w-20 h-24 object-cover rounded-xl bg-[#E9BFC0]/20 shrink-0"
                />
                <div className="flex-1 flex flex-col justify-between min-w-0">
                  <div>
                    <h4 className="font-display text-lg text-[#30231F] leading-snug truncate">
                      {item.product.name}
                    </h4>
                    <p className="text-xs text-[#C7797B] font-medium mt-0.5">
                      {item.product.priceEstimate}
                    </p>
                    <div className="mt-1.5 p-2 rounded-lg bg-[#F7F1E9] text-[11px] text-[#705246] border border-[#713C4C]/10">
                      <span className="font-semibold block text-[#713C4C]">Personalization:</span>
                      <p className="italic truncate font-serif">"{item.personalization}"</p>
                      <div className="flex items-center justify-between text-[10px] text-[#C7797B] mt-0.5">
                        <span>Style: {item.fontPreference}</span>
                        <span className="truncate max-w-[120px]">{item.packagingNote}</span>
                      </div>
                    </div>
                  </div>

                  {/* Quantity & Remove */}
                  <div className="flex items-center justify-between mt-3 pt-2 border-t border-[#713C4C]/10">
                    <div className="flex items-center border border-[#713C4C]/20 rounded-xl overflow-hidden bg-white text-xs">
                      <button
                        type="button"
                        onClick={() => onUpdateQuantity(index, Math.max(1, item.quantity - 1))}
                        className="min-w-[38px] min-h-[38px] flex items-center justify-center text-[#713C4C] hover:bg-[#F7F1E9]"
                        aria-label="Decrease quantity"
                      >
                        −
                      </button>
                      <span className="px-2.5 font-mono">{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => onUpdateQuantity(index, item.quantity + 1)}
                        className="min-w-[38px] min-h-[38px] flex items-center justify-center text-[#713C4C] hover:bg-[#F7F1E9]"
                        aria-label="Increase quantity"
                      >
                        +
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => onRemoveItem(index)}
                      className="min-h-[38px] px-2 text-xs text-[#C7797B] hover:text-[#713C4C] underline font-medium"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Drawer Footer */}
        {items.length > 0 && (
          <div className="pt-4 border-t border-[#713C4C]/15 space-y-3">
            <div className="flex justify-between items-baseline text-sm">
              <span className="font-medium text-[#705246]">Estimated Subtotal:</span>
              <span className="font-display text-xl text-[#30231F] font-bold">
                ${estimatedSubtotal} CAD
              </span>
            </div>
            <p className="text-[11px] text-[#705246] leading-normal">
              Each gift is personalized with hand-engraving or painting. Final pricing & artwork
              proof confirmed by our Oakville studio before payment.
            </p>

            {onProceedToCheckout ? (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onProceedToCheckout();
                }}
                className="w-full py-3.5 px-6 rounded-full bg-[#713C4C] hover:bg-[#30231F] text-[#FFFDFC] text-center text-xs font-semibold uppercase tracking-wider block transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5"
              >
                Proceed to Review Order ✧
              </button>
            ) : null}

            <a
              href={`mailto:wnacreativeandco@gmail.com?subject=${emailSubject}&body=${emailBody}`}
              className="w-full py-2.5 px-4 rounded-full bg-white hover:bg-[#F7F1E9] text-[#713C4C] border border-[#713C4C]/20 text-center text-xs font-semibold uppercase tracking-wider block transition-colors"
            >
              Email Bag Directly to Studio ✉
            </a>

            <button
              onClick={() => {
                onClose();
                onNavigateToShop();
              }}
              className="w-full py-1 text-xs text-[#713C4C] hover:text-[#30231F] underline text-center"
            >
              Continue Browsing Collections
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
