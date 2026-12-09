import { useEffect, useRef, useState } from "react";
import type { CustomOrderForm } from "../types";
import { animateTextReveal } from "../utils/motion";

export function CustomOrderPage() {
  const headerRef = useRef<HTMLDivElement>(null);
  const [formData, setFormData] = useState<CustomOrderForm>({
    name: "",
    email: "",
    occasion: "",
    giftIdea: "",
    quantity: 1,
    requiredDate: "",
    personalizationText: "",
    budgetRange: "$50–$100 CAD",
    specialInstructions: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [savedLocally, setSavedLocally] = useState(false);

  useEffect(() => {
    animateTextReveal(headerRef.current);
  }, []);

  const completedSteps = [
    Boolean(formData.name.trim() && formData.email.trim()),
    Boolean(formData.occasion.trim() && formData.giftIdea.trim()),
    Boolean(formData.personalizationText.trim() || formData.requiredDate.trim()),
  ].filter(Boolean).length;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      localStorage.setItem(
        "wna-custom-inquiry",
        JSON.stringify({ ...formData, timestamp: new Date().toISOString() }),
      );
      setSavedLocally(true);
    } catch {
      // safe fallback
    }
    setSubmitted(true);
  };

  const emailSubject = encodeURIComponent(
    `Bespoke Gift Commission — ${formData.name || "Inquiry"}`,
  );
  const emailBody = encodeURIComponent(
    `Hello WNA Creative Co. Atelier,\n\nI would like to request a bespoke custom gifting quote:\n\n` +
      `- Client Name: ${formData.name}\n` +
      `- Occasion: ${formData.occasion}\n` +
      `- Idea / Concept: ${formData.giftIdea}\n` +
      `- Desired Quantity: ${formData.quantity}\n` +
      `- Required Date: ${formData.requiredDate}\n` +
      `- Personalization Notes: ${formData.personalizationText}\n` +
      `- Budget Range: ${formData.budgetRange}\n` +
      `- Additional Instructions: ${formData.specialInstructions || "None"}\n\n` +
      `Looking forward to hearing from your Oakville atelier regarding design proofs and confirmed CAD pricing.`,
  );

  return (
    <main className="pt-8 pb-28 px-4 md:px-8 lg:px-12 max-w-5xl mx-auto min-h-screen">
      {/* Header */}
      <div ref={headerRef} className="py-12 border-b border-[#713C4C]/15 mb-10">
        <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#C7797B] font-semibold block mb-2">
          Oakville Bespoke Studio
        </span>
        <h1 className="font-display text-4xl sm:text-6xl md:text-7xl text-[#30231F] leading-tight">
          Dream it. Personalize it.{" "}
          <span className="italic font-normal text-[#713C4C]">Make it theirs.</span>
        </h1>
        <p className="mt-4 text-base text-[#705246] max-w-xl font-sans leading-relaxed">
          Whether you are looking for custom-etched vintage glassware, an anniversary mirror in
          calligraphy, or luxury corporate unboxing hampers, our Oakville studio brings your
          intention to life.
        </p>

        {/* Inquiry Progress Indicator */}
        {!submitted && (
          <div className="mt-6 max-w-md space-y-2">
            <div className="flex justify-between text-[10px] font-mono uppercase tracking-wider text-[#713C4C]">
              <span>Commission Brief Progress</span>
              <span>{completedSteps} / 3 sections</span>
            </div>
            <div className="h-1.5 bg-[#E9BFC0]/30 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#713C4C] transition-all duration-500 rounded-full"
                style={{ width: `${Math.max(12, (completedSteps / 3) * 100)}%` }}
              />
            </div>
          </div>
        )}
      </div>

      {submitted ? (
        <div className="bg-[#FFFDFC] rounded-3xl p-8 md:p-12 shadow-xl border border-[#E9BFC0]/50 text-center max-w-2xl mx-auto space-y-6">
          <span className="font-display text-6xl text-[#713C4C]">✧</span>
          <h2 className="font-display text-4xl text-[#30231F]">Your vision is taking shape.</h2>
          <p className="text-sm text-[#705246] font-sans leading-relaxed">
            Your custom commission inquiry has been prepared and stored locally on your device. To
            ensure our studio team receives all details directly, click below to send your request
            to WNA Creative Co.
          </p>

          <a
            href={`mailto:wnacreativeandco@gmail.com?subject=${emailSubject}&body=${emailBody}`}
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#713C4C] hover:bg-[#30231F] text-[#FFFDFC] text-xs font-semibold uppercase tracking-wider transition-all shadow-md"
          >
            <span>Email WNA Creative Co. Atelier ↗</span>
          </a>

          <div className="pt-4">
            <button
              onClick={() => setSubmitted(false)}
              className="text-xs text-[#713C4C] underline hover:text-[#30231F]"
            >
              ← Edit details or create another inquiry
            </button>
          </div>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="bg-[#FFFDFC] rounded-3xl p-6 sm:p-10 md:p-12 shadow-xl border border-[#E9BFC0]/40 space-y-8"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#713C4C] mb-2">
                Your Name *
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g., Charlotte Evans"
                className="w-full px-4 py-3 rounded-xl bg-[#F7F1E9]/40 border border-[#713C4C]/20 text-sm text-[#30231F] focus:border-[#713C4C] focus:bg-white outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#713C4C] mb-2">
                Email Address *
              </label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="e.g., charlotte@example.com"
                className="w-full px-4 py-3 rounded-xl bg-[#F7F1E9]/40 border border-[#713C4C]/20 text-sm text-[#30231F] focus:border-[#713C4C] focus:bg-white outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#713C4C] mb-2">
                Occasion *
              </label>
              <input
                type="text"
                required
                value={formData.occasion}
                onChange={(e) => setFormData({ ...formData, occasion: e.target.value })}
                placeholder="e.g., Wedding Toast, Milestone Birthday, Bridesmaid Proposal"
                className="w-full px-4 py-3 rounded-xl bg-[#F7F1E9]/40 border border-[#713C4C]/20 text-sm text-[#30231F] focus:border-[#713C4C] focus:bg-white outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#713C4C] mb-2">
                Required Delivery Date *
              </label>
              <input
                type="date"
                required
                value={formData.requiredDate}
                onChange={(e) => setFormData({ ...formData, requiredDate: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-[#F7F1E9]/40 border border-[#713C4C]/20 text-sm text-[#30231F] focus:border-[#713C4C] focus:bg-white outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#713C4C] mb-2">
                Desired Quantity
              </label>
              <input
                type="number"
                min={1}
                max={200}
                value={formData.quantity}
                onChange={(e) =>
                  setFormData({ ...formData, quantity: parseInt(e.target.value) || 1 })
                }
                className="w-full px-4 py-3 rounded-xl bg-[#F7F1E9]/40 border border-[#713C4C]/20 text-sm text-[#30231F] focus:border-[#713C4C] focus:bg-white outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#713C4C] mb-2">
                Estimated Budget Range
              </label>
              <select
                value={formData.budgetRange}
                onChange={(e) => setFormData({ ...formData, budgetRange: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-[#F7F1E9]/40 border border-[#713C4C]/20 text-sm text-[#30231F] focus:border-[#713C4C] focus:bg-white outline-none"
              >
                <option value="Under $50 CAD">Under $50 CAD</option>
                <option value="$50–$100 CAD">$50–$100 CAD</option>
                <option value="$100–$250 CAD">$100–$250 CAD</option>
                <option value="$250–$500 CAD">$250–$500 CAD</option>
                <option value="$500+ CAD (Event/Bridal Suite)">
                  $500+ CAD (Event/Bridal Suite)
                </option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#713C4C] mb-2">
              Gift Idea & Vision Description *
            </label>
            <textarea
              required
              rows={3}
              value={formData.giftIdea}
              onChange={(e) => setFormData({ ...formData, giftIdea: e.target.value })}
              placeholder="Tell us what you have in mind: e.g., Set of 4 flutes with monogram 'M', hand-painted olive branches, or an etched keepsake mirror with personalized vows..."
              className="w-full px-4 py-3 rounded-xl bg-[#F7F1E9]/40 border border-[#713C4C]/20 text-sm text-[#30231F] focus:border-[#713C4C] focus:bg-white outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#713C4C] mb-2">
              Specific Names, Initials, or Dates to Inscribe
            </label>
            <textarea
              rows={2}
              value={formData.personalizationText}
              onChange={(e) => setFormData({ ...formData, personalizationText: e.target.value })}
              placeholder="e.g., 'Marcus & Chloe · 09.20.26' in cursive script"
              className="w-full px-4 py-3 rounded-xl bg-[#F7F1E9]/40 border border-[#713C4C]/20 text-sm text-[#30231F] focus:border-[#713C4C] focus:bg-white outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#713C4C] mb-2">
              Additional Notes or Preferred Aesthetics
            </label>
            <textarea
              rows={2}
              value={formData.specialInstructions}
              onChange={(e) => setFormData({ ...formData, specialInstructions: e.target.value })}
              placeholder="Ribbon color preferences (blush, raw silk, berry velvet), packaging requests, or font ideas..."
              className="w-full px-4 py-3 rounded-xl bg-[#F7F1E9]/40 border border-[#713C4C]/20 text-sm text-[#30231F] focus:border-[#713C4C] focus:bg-white outline-none"
            />
          </div>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-[#713C4C]/15">
            <p className="text-xs text-[#705246] font-mono">
              Oakville, Ontario Atelier · Proofs provided prior to crafting
            </p>
            <button
              type="submit"
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#713C4C] hover:bg-[#30231F] text-[#FFFDFC] text-xs font-semibold uppercase tracking-wider transition-all shadow-md hover:shadow-xl"
            >
              Submit Custom Inquiry ↗
            </button>
          </div>
        </form>
      )}
    </main>
  );
}
