import { useEffect, useRef } from "react";
import { animateImageMaskReveal, animateTextReveal } from "../utils/motion";

interface StoryPageProps {
  onExploreShop: () => void;
  onStartCustom: () => void;
}

export function StoryPage({ onExploreShop, onStartCustom }: StoryPageProps) {
  const heroTextRef = useRef<HTMLDivElement>(null);
  const studioImgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    animateTextReveal(heroTextRef.current);
    animateImageMaskReveal(studioImgRef.current, { delay: 0.15 });
  }, []);

  return (
    <main className="pt-8 pb-28 px-4 md:px-8 lg:px-12 max-w-[1380px] mx-auto min-h-screen">
      {/* Editorial Title Banner */}
      <div
        ref={heroTextRef}
        className="py-12 md:py-16 border-b border-[#713C4C]/15 mb-14 text-center max-w-4xl mx-auto"
      >
        <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#C7797B] font-semibold block mb-3">
          Atelier Heritage & Philosophy
        </span>
        <h1 className="font-display text-4xl sm:text-6xl md:text-7xl text-[#30231F] leading-[1.04]">
          The best gifts feel like they were{" "}
          <span className="italic font-normal text-[#713C4C]">always meant for you.</span>
        </h1>
        <p className="mt-6 text-base sm:text-lg text-[#705246] font-sans leading-relaxed max-w-2xl mx-auto">
          From an intimate studio in Oakville, Ontario, WNA Creative Co. creates bespoke
          personalized glassware, hand-painted botanical art, and heirloom celebration sets.
        </p>
      </div>

      {/* Chapter 1: The Studio & Origin */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-24">
        <div
          ref={studioImgRef}
          className="lg:col-span-6 rounded-3xl overflow-hidden aspect-[4/3] sm:aspect-[5/4] atelier-shadow-lg border border-white/80"
        >
          <img
            src="https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1200&q=85"
            alt="Atelier workspace with glassware, ribbons and paper samples"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="lg:col-span-6 space-y-6">
          <span className="text-xs font-mono uppercase tracking-widest text-[#C7797B] font-bold">
            01 / Slow Craftsmanship
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-[#30231F] leading-tight">
            Crafting in an era of hurry
          </h2>
          <p className="text-sm sm:text-base text-[#705246] leading-relaxed font-sans">
            We started WNA with a simple realization: the gifts people treasure for decades are
            never the most generic ones. They are the items etched with a bride’s maiden monogram,
            the coupe glass filled for a 30th birthday toast, the pocket mirror inscribed with a
            mother’s handwriting.
          </p>
          <p className="text-sm sm:text-base text-[#705246] leading-relaxed font-sans">
            Every piece that leaves our Oakville studio is inspected by hand, etched with
            micron-level vector precision, and nestled into archival presentation boxing with silk
            ribbons.
          </p>
        </div>
      </div>

      {/* Chapter 2: The Three Pillars */}
      <div className="my-24 py-16 bg-[#FFFDFC] rounded-3xl p-8 sm:p-12 border border-[#E9BFC0]/40 shadow-xl">
        <div className="text-center max-w-xl mx-auto mb-12">
          <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#C7797B] font-bold block mb-2">
            Our Commitments
          </span>
          <h3 className="font-display text-3xl sm:text-4xl text-[#30231F]">
            The Pillars of WNA Gifting
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-6 rounded-2xl bg-[#F7F1E9]/60 border border-[#713C4C]/10 space-y-3">
            <span className="font-display text-3xl text-[#713C4C]">01</span>
            <h4 className="font-display text-xl text-[#30231F]">Artisanal Glass Etching</h4>
            <p className="text-xs text-[#705246] leading-relaxed font-sans">
              We exclusively use lead-free European crystal and fine-edge glassware, rotary diamond
              engraved so that each letter catches the light with timeless clarity.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#F7F1E9]/60 border border-[#713C4C]/10 space-y-3">
            <span className="font-display text-3xl text-[#713C4C]">02</span>
            <h4 className="font-display text-xl text-[#30231F]">Hand-Painted Botanical Enamels</h4>
            <p className="text-xs text-[#705246] leading-relaxed font-sans">
              Each hand-painted piece features original freehand brushwork cured with
              high-temperature glass enamels and accented with liquid gold leaf luster.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#F7F1E9]/60 border border-[#713C4C]/10 space-y-3">
            <span className="font-display text-3xl text-[#713C4C]">03</span>
            <h4 className="font-display text-xl text-[#30231F]">The Complete Unboxing Ritual</h4>
            <p className="text-xs text-[#705246] leading-relaxed font-sans">
              A gift begins before the box is opened. French deckle paper, hand-pressed wax seals,
              raw silk velvet ribbons, and personalized handwritten cards complete every gift.
            </p>
          </div>
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="text-center py-12 space-y-6">
        <h3 className="font-display text-3xl sm:text-4xl text-[#30231F]">
          Let’s create your next meaningful moment.
        </h3>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <button
            onClick={onExploreShop}
            className="px-8 py-3.5 rounded-full bg-[#713C4C] hover:bg-[#30231F] text-[#FFFDFC] text-xs font-semibold uppercase tracking-wider transition-colors shadow-md"
          >
            Explore All Collections ↗
          </button>
          <button
            onClick={onStartCustom}
            className="px-8 py-3.5 rounded-full border border-[#713C4C] text-[#713C4C] hover:bg-[#713C4C] hover:text-white text-xs font-semibold uppercase tracking-wider transition-colors"
          >
            Request a Bespoke Piece
          </button>
        </div>
      </div>
    </main>
  );
}
