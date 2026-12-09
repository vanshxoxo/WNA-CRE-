import { useState, useEffect } from "react";
import type { Product, BagItem } from "../types";
import type { LightboxImage } from "./ImageLightbox";

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToBag: (item: BagItem) => void;
  isWishlisted: boolean;
  onToggleWishlist: (product: Product) => void;
  onOpenLightbox?: (image: LightboxImage) => void;
}

export function ProductModal({
  product,
  onClose,
  onAddToBag,
  isWishlisted,
  onToggleWishlist,
  onOpenLightbox,
}: ProductModalProps) {
  const [personalization, setPersonalization] = useState("");
  const [fontPreference, setFontPreference] = useState<"script" | "serif" | "sans">("script");
  const [packagingNote, setPackagingNote] = useState("Signature Atelier Box & Silk Bow");
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState<"primary" | "secondary">("primary");
  const [addedAnimation, setAddedAnimation] = useState(false);

  // Reset form when switching products
  useEffect(() => {
    setPersonalization("");
    setFontPreference("script");
    setPackagingNote("Signature Atelier Box & Silk Bow");
    setQuantity(1);
    setActiveImage("primary");
    setAddedAnimation(false);
  }, [product?.id]);

  // Close on Escape
  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const maxChars = 60;

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const itemId = `${product.id}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    onAddToBag({
      id: itemId,
      product,
      quantity,
      personalization: personalization.trim() || "Standard Unpersonalized / Atelier Signature",
      fontPreference,
      packagingNote,
    });
    setAddedAnimation(true);
    setTimeout(() => {
      setAddedAnimation(false);
      onClose();
    }, 600);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-[#30231F]/60 backdrop-blur-md animate-in fade-in duration-300"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-[#F7F1E9] rounded-3xl shadow-2xl border border-white/60 p-6 md:p-10 animate-in zoom-in-95 duration-300"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={product.name}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Close dialog"
          className="absolute top-5 right-5 z-20 w-11 h-11 rounded-full bg-white/80 hover:bg-white text-[#713C4C] flex items-center justify-center transition-colors shadow-sm"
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

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10">
          {/* Left Column: Visual Showcase & Personalization Simulator */}
          <div className="md:col-span-6 flex flex-col gap-4">
            <div className="relative rounded-2xl overflow-hidden aspect-[4/5] bg-[#E9BFC0]/20 border border-[#713C4C]/10 shadow-inner group">
              <img
                src={activeImage === "primary" ? product.image : product.secondaryImage}
                alt={product.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />

              {/* Live Personalization Simulation Overlay */}
              {personalization && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none p-6">
                  <div className="bg-[#FFFDFC]/85 backdrop-blur-sm px-5 py-3 rounded-2xl border border-white/80 shadow-lg text-center max-w-[85%] transform -rotate-1 transition-all">
                    <span className="text-[10px] uppercase tracking-widest text-[#C7797B] block font-mono">
                      Live Engraving Simulation
                    </span>
                    <p
                      className={`text-xl md:text-2xl text-[#713C4C] mt-1 break-words ${
                        fontPreference === "script"
                          ? "font-script text-2xl md:text-3xl"
                          : fontPreference === "serif"
                            ? "font-display italic"
                            : "font-sans font-medium tracking-widest uppercase text-sm"
                      }`}
                    >
                      {personalization}
                    </p>
                  </div>
                </div>
              )}

              {/* Badge */}
              {product.badge && (
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#FFFDFC]/90 text-[10px] font-mono uppercase tracking-widest text-[#713C4C] font-semibold shadow-sm">
                  {product.badge}
                </span>
              )}

              {onOpenLightbox && (
                <button
                  type="button"
                  onClick={() =>
                    onOpenLightbox({
                      src: activeImage === "primary" ? product.image : product.secondaryImage,
                      alt: product.name,
                      eyebrow: product.category,
                      title: product.name,
                      caption: product.tagline,
                    })
                  }
                  aria-label="View full-screen product image"
                  className="absolute bottom-4 left-4 px-3 py-1.5 rounded-full bg-[#FFFDFC]/90 hover:bg-[#713C4C] text-[#713C4C] hover:text-white text-[10px] font-mono uppercase tracking-wider shadow-md transition-colors cursor-pointer"
                >
                  Zoom ⤢
                </button>
              )}

              {/* Wishlist toggle */}
              <button
                onClick={() => onToggleWishlist(product)}
                aria-label={isWishlisted ? "Remove from wishlist" : "Save to wishlist"}
                className="absolute bottom-4 right-4 w-10 h-10 rounded-full bg-white/90 text-[#713C4C] flex items-center justify-center shadow-md hover:scale-105 transition-transform"
              >
                <svg
                  className="w-5 h-5"
                  viewBox="0 0 24 24"
                  fill={isWishlisted ? "#C7797B" : "none"}
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
              </button>
            </div>

            {/* Thumbnail switcher */}
            <div className="flex gap-3">
              <button
                onClick={() => setActiveImage("primary")}
                className={`relative w-20 h-20 rounded-xl overflow-hidden border-2 transition-all ${
                  activeImage === "primary"
                    ? "border-[#713C4C] scale-95 shadow"
                    : "border-transparent opacity-70"
                }`}
              >
                <img
                  src={product.image}
                  alt="Primary angle"
                  className="w-full h-full object-cover"
                />
              </button>
              <button
                onClick={() => setActiveImage("secondary")}
                className={`relative w-20 h-20 rounded-xl overflow-hidden border-2 transition-all ${
                  activeImage === "secondary"
                    ? "border-[#713C4C] scale-95 shadow"
                    : "border-transparent opacity-70"
                }`}
              >
                <img
                  src={product.secondaryImage}
                  alt="Secondary lifestyle angle"
                  className="w-full h-full object-cover"
                />
              </button>
              <div className="flex-1 flex flex-col justify-center px-3 py-1 bg-[#FFFDFC]/60 rounded-xl border border-[#713C4C]/10 text-[11px] text-[#705246]">
                <span>Art-directed editorial reference.</span>
                <span className="text-[#C7797B] font-medium">
                  Bespoke proof provided before crafting.
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Customization & Ordering Form */}
          <div className="md:col-span-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.16em] text-[#C7797B]">
                <span>{product.category}</span>
                <span>•</span>
                <span>Oakville Atelier</span>
              </div>

              <h2 className="font-display text-3xl md:text-4xl text-[#30231F] mt-2 leading-tight">
                {product.name}
              </h2>

              <p className="font-display text-xl text-[#713C4C] italic mt-1">{product.tagline}</p>

              <div className="mt-3 flex items-baseline gap-3">
                <span className="text-base font-semibold text-[#30231F] font-sans">
                  {product.priceEstimate}
                </span>
                <span className="text-xs text-[#705246]">
                  (Final CAD price confirmed upon bespoke request)
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#705246] font-sans">
                {product.description}
              </p>

              {/* Craft Points */}
              <div className="my-5 p-4 rounded-2xl bg-[#FFFDFC]/80 border border-[#E9BFC0]/50 space-y-2">
                <span className="text-[10px] uppercase tracking-wider font-semibold text-[#713C4C] block">
                  Atelier Craftsmanship Highlights:
                </span>
                <ul className="text-xs text-[#705246] space-y-1">
                  {product.craftDetails.map((detail, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-[#C7797B] font-bold">✧</span>
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Customization Form */}
              <form onSubmit={handleAdd} className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="text-xs font-semibold text-[#713C4C] uppercase tracking-wider">
                      Your Personalization Text
                    </label>
                    <span
                      className={`text-[10px] font-mono ${
                        personalization.length >= maxChars - 10
                          ? "text-[#C7797B] font-semibold"
                          : "text-[#705246]"
                      }`}
                    >
                      {personalization.length}/{maxChars}
                    </span>
                  </div>
                  <div className="relative">
                    <input
                      type="text"
                      value={personalization}
                      onChange={(e) => setPersonalization(e.target.value.slice(0, maxChars))}
                      placeholder={product.personalizationPlaceholder}
                      maxLength={maxChars}
                      className="w-full px-4 py-3 pr-8 rounded-xl bg-white border border-[#713C4C]/25 text-sm text-[#30231F] focus:border-[#713C4C] focus:ring-2 focus:ring-[#E9BFC0]/50 outline-none shadow-sm transition-all"
                    />
                    {personalization && (
                      <button
                        type="button"
                        onClick={() => setPersonalization("")}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[#705246] hover:text-[#713C4C] p-1"
                        aria-label="Clear personalization text"
                      >
                        ✕
                      </button>
                    )}
                  </div>
                  <p className="text-[11px] text-[#705246] mt-1">
                    Names, initials, dates, or bespoke message. See preview update above.
                  </p>
                </div>

                {/* Font Selector */}
                <div>
                  <label className="block text-xs font-semibold text-[#713C4C] uppercase tracking-wider mb-1.5">
                    Typography Style
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    <button
                      type="button"
                      onClick={() => setFontPreference("script")}
                      className={`p-2.5 rounded-xl border text-xs text-center transition-all ${
                        fontPreference === "script"
                          ? "border-[#713C4C] bg-[#713C4C] text-[#FFFDFC] shadow"
                          : "border-[#713C4C]/20 bg-white/70 text-[#713C4C] hover:bg-white"
                      }`}
                    >
                      <span className="font-script text-lg block -my-1">Cursive Script</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setFontPreference("serif")}
                      className={`p-2.5 rounded-xl border text-xs text-center transition-all ${
                        fontPreference === "serif"
                          ? "border-[#713C4C] bg-[#713C4C] text-[#FFFDFC] shadow"
                          : "border-[#713C4C]/20 bg-white/70 text-[#713C4C] hover:bg-white"
                      }`}
                    >
                      <span className="font-display italic text-sm block">Editorial Serif</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setFontPreference("sans")}
                      className={`p-2.5 rounded-xl border text-xs text-center transition-all ${
                        fontPreference === "sans"
                          ? "border-[#713C4C] bg-[#713C4C] text-[#FFFDFC] shadow"
                          : "border-[#713C4C]/20 bg-white/70 text-[#713C4C] hover:bg-white"
                      }`}
                    >
                      <span className="font-sans font-semibold tracking-wider text-[11px] block uppercase">
                        Modern Sans
                      </span>
                    </button>
                  </div>
                </div>

                {/* Packaging Option Selector */}
                <div>
                  <label className="block text-xs font-semibold text-[#713C4C] uppercase tracking-wider mb-1.5">
                    Packaging Presentation
                  </label>
                  <select
                    value={packagingNote}
                    onChange={(e) => setPackagingNote(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#713C4C]/25 text-xs text-[#30231F] focus:border-[#713C4C] outline-none shadow-sm cursor-pointer"
                  >
                    <option value="Signature Atelier Box & Silk Bow">
                      Signature Atelier Box & Silk Bow (Complimentary)
                    </option>
                    <option value="Wax-Sealed Botanical Gift Wrap">
                      Wax-Sealed Botanical Gift Wrap (+ Hand-Tied Ribbon)
                    </option>
                    <option value="Celebration Hamper Presentation">
                      Celebration Hamper Presentation (+ Letterpress Note)
                    </option>
                  </select>
                </div>

                {/* Quantity & Add Button */}
                <div className="flex items-center gap-4 pt-2">
                  <div className="flex items-center border border-[#713C4C]/30 rounded-xl bg-white overflow-hidden shadow-sm">
                    <button
                      type="button"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="px-3.5 py-2.5 text-[#713C4C] hover:bg-[#F7F1E9] transition-colors"
                      aria-label="Decrease quantity"
                    >
                      −
                    </button>
                    <span className="px-3.5 py-2 text-sm font-mono font-medium text-[#30231F]">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuantity(quantity + 1)}
                      className="px-3.5 py-2.5 text-[#713C4C] hover:bg-[#F7F1E9] transition-colors"
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>

                  <button
                    type="submit"
                    className={`flex-1 py-3 px-6 rounded-xl font-medium text-sm flex items-center justify-center gap-2.5 transition-all duration-300 shadow-md ${
                      addedAnimation
                        ? "bg-[#C7797B] text-white scale-98"
                        : "bg-[#713C4C] hover:bg-[#30231F] text-[#FFFDFC] hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0"
                    }`}
                  >
                    <span>{addedAnimation ? "Added to Preview Bag ✧" : "Add to Preview Bag"}</span>
                    <span className="text-base transform group-hover:translate-x-1 transition-transform">
                      ↗
                    </span>
                  </button>
                </div>
              </form>
            </div>

            <div className="pt-6 border-t border-[#713C4C]/10 mt-6 flex items-center justify-between text-[11px] text-[#705246]">
              <span>Complimentary handwritten note included.</span>
              <a
                href="mailto:wnacreativeandco@gmail.com"
                className="underline hover:text-[#30231F]"
              >
                Have a custom question? Email WNA ↗
              </a>
            </div>
          </div>
        </div>

        {/* Mobile Sticky Purchase Bar */}
        <div className="md:hidden sticky -bottom-6 -mx-6 mt-6 px-6 py-3.5 bg-[#FFFDFC]/95 backdrop-blur-md border-t border-[#713C4C]/15 flex items-center justify-between gap-3 z-20">
          <div className="min-w-0">
            <p className="font-display text-base text-[#30231F] truncate">{product.name}</p>
            <p className="font-mono text-[10px] text-[#713C4C] truncate">{product.priceEstimate}</p>
          </div>
          <button
            type="button"
            onClick={() => handleAdd({ preventDefault: () => {} } as React.FormEvent)}
            className="px-5 py-2.5 rounded-full bg-[#713C4C] text-[#FFFDFC] text-xs font-semibold shrink-0 shadow-sm"
          >
            {addedAnimation ? "Added ✧" : `Add (${quantity})`}
          </button>
        </div>
      </div>
    </div>
  );
}
