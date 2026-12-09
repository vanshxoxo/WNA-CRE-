interface CustomOrdersSectionProps {
  onStartCustom: () => void;
}

export function CustomOrdersSection({ onStartCustom }: CustomOrdersSectionProps) {
  return (
    <section className="bg-[#713C4C] text-[#FFFDFC] py-14 md:py-20 px-4 md:px-8 lg:px-12 relative overflow-hidden">
      {/* Decorative background typography watermark */}
      <div className="absolute -bottom-8 right-0 font-display text-[140px] md:text-[220px] text-white/5 select-none pointer-events-none leading-none">
        Bespoke
      </div>

      <div className="max-w-[1360px] mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <div className="lg:col-span-7 space-y-6">
            <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#E9BFC0] font-semibold block">
              Chapter 10 — Bespoke Commissions
            </span>

            <h2 className="font-display text-4xl sm:text-6xl md:text-7xl leading-[1.02]">
              Have something special in mind?
              <br />
              <span className="italic font-normal text-[#E9BFC0]">Let’s make it personal.</span>
            </h2>

            <p className="text-base sm:text-lg text-[#F7F1E9]/85 max-w-xl font-sans leading-relaxed">
              From bridal party glassware suites to one-of-a-kind hand-painted botanical carafes
              marking an anniversary milestone, we collaborate directly with you to turn personal
              memories into heirloom keepsakes.
            </p>

            {/* 4 Steps Commission Flow with Interactive Hover Highlights */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 pt-4 border-t border-white/15">
              <div className="p-3 rounded-2xl bg-white/[0.04] hover:bg-white/[0.09] transition-colors border border-white/10 space-y-1">
                <span className="font-mono text-xs text-[#E9D7A8] block">01 / Inquire</span>
                <p className="text-xs text-[#F7F1E9]/90 font-medium">Share your occasion & ideas</p>
              </div>
              <div className="p-3 rounded-2xl bg-white/[0.04] hover:bg-white/[0.09] transition-colors border border-white/10 space-y-1">
                <span className="font-mono text-xs text-[#E9D7A8] block">02 / Design Proof</span>
                <p className="text-xs text-[#F7F1E9]/90 font-medium">
                  Digital mockup & font approval
                </p>
              </div>
              <div className="p-3 rounded-2xl bg-white/[0.04] hover:bg-white/[0.09] transition-colors border border-white/10 space-y-1">
                <span className="font-mono text-xs text-[#E9D7A8] block">03 / Crafting</span>
                <p className="text-xs text-[#F7F1E9]/90 font-medium">Hand-engraved or painted</p>
              </div>
              <div className="p-3 rounded-2xl bg-white/[0.04] hover:bg-white/[0.09] transition-colors border border-white/10 space-y-1">
                <span className="font-mono text-xs text-[#E9D7A8] block">04 / Presentation</span>
                <p className="text-xs text-[#F7F1E9]/90 font-medium">Wax-sealed luxury unboxing</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col items-start lg:items-end justify-center">
            <div className="bg-[#30231F]/80 backdrop-blur-md p-7 sm:p-9 rounded-3xl border border-[#E9BFC0]/30 shadow-2xl w-full max-w-md space-y-5">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#E9BFC0]">
                <span>✧</span>
                <span>Bespoke Atelier Request</span>
              </div>
              <h3 className="font-display text-2xl md:text-3xl text-white">
                Start your custom commission
              </h3>
              <p className="text-xs text-[#F7F1E9]/80 leading-relaxed font-sans">
                Tell us about your recipient, timeline, and vision. We will review details and
                provide confirmed CAD pricing and proof concepts.
              </p>
              <button
                onClick={onStartCustom}
                className="w-full py-4 rounded-full bg-[#E9BFC0] hover:bg-white text-[#713C4C] text-xs font-semibold uppercase tracking-wider transition-all duration-300 shadow-md hover:shadow-xl flex items-center justify-center gap-3 hover:-translate-y-0.5"
              >
                <span>Open Custom Request Studio</span>
                <span>↗</span>
              </button>
              <p className="text-[10px] text-center text-[#F7F1E9]/60 font-mono">
                Oakville studio email: wnacreativeandco@gmail.com
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
