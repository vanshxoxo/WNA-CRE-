interface OurStorySectionProps {
  onReadFullStory: () => void;
  onExploreShop: () => void;
}

export function OurStorySection({ onReadFullStory, onExploreShop }: OurStorySectionProps) {
  return (
    <section className="py-14 md:py-20 px-4 md:px-8 lg:px-12 max-w-[1380px] mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
        {/* Left Column: Editorial Multi-Image Arrangement */}
        <div className="lg:col-span-6 relative">
          <div className="relative rounded-[36px] overflow-hidden aspect-[4/5] bg-[#E9BFC0]/20 atelier-shadow-lg border-2 border-white/80 group">
            <img
              src="https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&w=1200&q=85"
              alt="Hands arranging dried florals and personalized ribbon gift in atelier"
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-102"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#30231F]/35 via-transparent to-transparent pointer-events-none" />

            {/* Inset Label */}
            <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl glass-pill flex items-center justify-between">
              <div>
                <span className="text-[10px] uppercase font-mono tracking-widest text-[#C7797B] font-semibold">
                  Oakville Atelier Notes
                </span>
                <p className="font-display text-lg text-[#30231F]">
                  Personalized by intention. Gifted with love.
                </p>
              </div>
              <span className="font-serif italic text-xl text-[#713C4C]">✳</span>
            </div>
          </div>

          {/* Floating Monogram Stamp */}
          <div className="hidden sm:flex absolute -top-5 -right-5 w-28 h-28 rounded-full bg-[#E9D7A8] border border-[#713C4C]/30 items-center justify-center p-3 shadow-xl transform rotate-6 animate-seal hover:scale-105 transition-transform duration-300">
            <div className="w-full h-full rounded-full border border-dashed border-[#713C4C]/40 flex flex-col items-center justify-center text-center text-[#713C4C]">
              <span className="font-mono text-[9px] uppercase tracking-widest font-bold">
                WNA ATELIER
              </span>
              <span className="font-serif italic text-base">Oakville</span>
            </div>
          </div>
        </div>

        {/* Right Column: Editorial Copy */}
        <div className="lg:col-span-6 space-y-6">
          <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#C7797B] font-semibold block">
            Chapter 09 — Our Philosophy
          </span>

          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-[#30231F] leading-[1.04]">
            The best gifts feel like they were{" "}
            <span className="italic font-normal text-[#713C4C]">always meant for you.</span>
          </h2>

          <p className="text-base sm:text-lg text-[#705246] leading-relaxed font-sans">
            WNA Creative Co. was founded in Oakville, Ontario out of a reverence for meaningful
            keepsakes. In a culture often filled with generic novelties, we wanted to build a
            sanctuary for slow, artful gifting—where fine glassware meets hand-engraving, where
            gifts are painted like miniature canvases, and where every unboxing feels like a
            personal letter.
          </p>

          <p className="text-sm sm:text-base text-[#705246] leading-relaxed font-sans">
            We believe in typography tailored with care, hand-pressed wax seals, raw silk ribbons,
            and collaborating closely with our clients to celebrate the people they hold dearest.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-4">
            <button
              onClick={onReadFullStory}
              className="px-8 py-3.5 rounded-full bg-[#713C4C] hover:bg-[#30231F] text-[#FFFDFC] text-xs font-semibold uppercase tracking-wider transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5"
            >
              Read Our Full Story ↗
            </button>
            <button
              onClick={onExploreShop}
              className="px-6 py-3.5 text-xs text-[#713C4C] font-semibold uppercase tracking-wider underline hover:text-[#30231F] transition-colors"
            >
              Explore The Collection
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
