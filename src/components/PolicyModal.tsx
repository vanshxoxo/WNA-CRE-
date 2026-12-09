interface PolicyModalProps {
  title: string | null;
  onClose: () => void;
}

export function PolicyModal({ title, onClose }: PolicyModalProps) {
  if (!title) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-[#30231F]/60 backdrop-blur-sm animate-in fade-in duration-300"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-[#F7F1E9] rounded-3xl shadow-2xl border border-white/80 p-6 md:p-8 space-y-6 animate-in zoom-in-95 duration-300 max-h-[85vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={title}
      >
        <div className="flex items-center justify-between pb-4 border-b border-[#713C4C]/15">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#C7797B] font-bold">
              Atelier Information
            </span>
            <h3 className="font-display text-2xl sm:text-3xl text-[#30231F] mt-1">{title}</h3>
          </div>
          <button
            onClick={onClose}
            aria-label="Close modal"
            className="w-10 h-10 rounded-full bg-white/70 hover:bg-white text-[#713C4C] flex items-center justify-center shadow-sm"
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

        <div className="text-sm text-[#705246] space-y-4 font-sans leading-relaxed">
          {title === "Delivery & Production Timing" && (
            <>
              <p>
                Each bespoke piece from WNA Creative Co. is made to order in our Oakville, Ontario
                studio. Because personalization involves custom vector layout, diamond rotary
                engraving, or hand-painted enamel curing, typical production times range from{" "}
                <strong>5 to 10 business days</strong>.
              </p>
              <p>
                Rush orders for upcoming wedding dates or anniversary milestones can often be
                accommodated upon direct consultation with our studio team.
              </p>
              <div className="p-4 rounded-2xl bg-[#E9BFC0]/30 border border-[#713C4C]/10 text-xs text-[#713C4C]">
                <strong>Shipping across Canada & US:</strong> We pack every glassware piece with
                impact-resistant recyclable cushioning and insured courier delivery.
              </div>
            </>
          )}

          {title === "Personalization & Proofing Guide" && (
            <>
              <p>
                Before we engrave or hand-paint your piece, you will receive a digital design proof
                showing your names, dates, or monograms in the chosen calligraphy style.
              </p>
              <p>
                We do not begin crafting until you have given your explicit approval of the digital
                mock-up, ensuring perfect spelling, spacing, and alignment.
              </p>
              <ul className="text-xs list-disc list-inside space-y-1">
                <li>Double-check all dates and initials before submitting.</li>
                <li>Custom botanical illustrations available upon request.</li>
                <li>Monograms can be designed with traditional or modern monogram rules.</li>
              </ul>
            </>
          )}

          {title === "Care for Engraved Crystal & Paint" && (
            <>
              <p>
                <strong>Engraved Glassware:</strong> Our rotary diamond engravings are permanently
                cut into the crystal. While top-rack gentle dishwasher cycles are safe, hand-washing
                with lukewarm water and a microfiber polishing cloth is recommended to preserve
                crystal luster.
              </p>
              <p>
                <strong>Hand-Painted Pieces:</strong> Each painted botanical creation is heat-cured.
                Hand-wash only with a soft sponge; avoid abrasive scrubbers or soaking in hot water.
              </p>
            </>
          )}

          {title === "Preview Terms & Policies" && (
            <>
              <p>
                This website is an interactive concept preview for WNA Creative Co., showcasing our
                artistic direction, collection categories, and personalization capabilities.
              </p>
              <p>
                Product pricing shown is representative of custom sample concepts. Final CAD
                pricing, production scheduling, and payment arrangements are confirmed directly via
                our Oakville atelier email at{" "}
                <a href="mailto:wnacreativeandco@gmail.com" className="underline text-[#713C4C]">
                  wnacreativeandco@gmail.com
                </a>
                .
              </p>
            </>
          )}
        </div>

        <div className="pt-4 border-t border-[#713C4C]/15 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-full bg-[#713C4C] text-[#FFFDFC] text-xs font-semibold uppercase tracking-wider hover:bg-[#30231F] transition-colors"
          >
            Close ✕
          </button>
        </div>
      </div>
    </div>
  );
}
