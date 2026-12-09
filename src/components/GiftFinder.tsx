import { useState } from "react";
import confetti from "canvas-confetti";
import { GIFT_FINDER_QUESTIONS, PRODUCTS_DATA } from "../data/mockData";
import type { Product } from "../types";

interface GiftFinderProps {
  onQuickView: (product: Product) => void;
  onExploreCategory: (category: string) => void;
}

export function GiftFinder({ onQuickView, onExploreCategory }: GiftFinderProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [isCompleted, setIsCompleted] = useState(false);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);

  const questions = GIFT_FINDER_QUESTIONS;
  const currentQ = questions[currentStep];

  const handleSelect = (optionLabel: string) => {
    setSelectedOption(optionLabel);

    setTimeout(() => {
      const updated = { ...answers, [currentQ.id]: optionLabel };
      setAnswers(updated);
      setSelectedOption(null);

      if (currentStep < questions.length - 1) {
        setCurrentStep(currentStep + 1);
      } else {
        setIsCompleted(true);
        try {
          confetti({
            particleCount: 85,
            spread: 75,
            origin: { y: 0.6 },
            colors: ["#E9BFC0", "#C7797B", "#713C4C", "#E9D7A8"],
          });
        } catch {
          // Safe fallback
        }
      }
    }, 280);
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
      setSelectedOption(null);
    }
  };

  const handleRestart = () => {
    setAnswers({});
    setCurrentStep(0);
    setIsCompleted(false);
    setSelectedOption(null);
  };

  // Find recommendations based on selections or aesthetic
  const aesthetic = answers.aesthetic || "";
  const recommendedProducts = PRODUCTS_DATA.filter((p) => {
    if (aesthetic.includes("Glassware")) return p.category === "Engraved Glassware & Drinkware";
    if (aesthetic.includes("Botanicals")) return p.category === "Hand-Painted Collection";
    if (aesthetic.includes("Mirrors")) return p.category === "Mirrors & Accessories";
    if (aesthetic.includes("Hamper")) return p.category === "Gift Sets & Hampers";
    return true;
  }).slice(0, 3);

  const finalRecommendations =
    recommendedProducts.length > 0 ? recommendedProducts : PRODUCTS_DATA.slice(0, 3);

  return (
    <section className="py-14 md:py-20 px-4 md:px-8 bg-[#E9BFC0]/35 relative overflow-hidden border-y border-[#713C4C]/15">
      {/* Background radial atmosphere */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-[#FFFDFC]/60 rounded-full blur-3xl -z-10 pointer-events-none" />

      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto mb-9">
          <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#713C4C] font-semibold block mb-2">
            Chapter 04 — Interactive Matchmaker
          </span>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-[#30231F] leading-tight">
            Let’s find something <span className="italic text-[#713C4C]">they’ll love.</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#705246] leading-relaxed font-sans">
            Their personality. Your thoughtfulness. A few little questions to find a lovely place to
            start.
          </p>
        </div>

        {/* Interactive Box */}
        <div className="bg-[#FFFDFC] rounded-3xl p-6 sm:p-10 shadow-2xl border border-white/90 relative">
          {!isCompleted ? (
            <div className="space-y-8 animate-in fade-in duration-300">
              {/* Progress Bar & Step Counter */}
              <div className="flex items-center justify-between gap-4 pb-5 border-b border-[#713C4C]/10">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-bold text-[#713C4C]">
                    STEP 0{currentStep + 1}
                  </span>
                  <span className="text-xs text-[#C7797B]">/</span>
                  <span className="font-mono text-xs text-[#705246]">04</span>
                </div>

                <div className="flex gap-2 flex-1 max-w-xs">
                  {questions.map((_, idx) => (
                    <div
                      key={idx}
                      className={`h-1.5 flex-1 rounded-full transition-all duration-500 ${
                        idx <= currentStep ? "bg-[#713C4C]" : "bg-[#E9BFC0]/50"
                      }`}
                    />
                  ))}
                </div>

                {currentStep > 0 && (
                  <button
                    onClick={handleBack}
                    className="text-xs text-[#705246] hover:text-[#30231F] underline flex items-center gap-1 font-medium transition-colors"
                  >
                    ← Back
                  </button>
                )}
              </div>

              {/* Question Headline */}
              <div>
                <h3 className="font-display text-3xl sm:text-4xl text-[#30231F] leading-tight">
                  {currentQ.question}
                </h3>
                <p className="text-xs sm:text-sm text-[#705246] mt-1.5 italic font-serif">
                  {currentQ.hint}
                </p>
              </div>

              {/* Options Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {currentQ.options.map((opt) => {
                  const isPicked =
                    selectedOption === opt.label || answers[currentQ.id] === opt.label;

                  return (
                    <button
                      key={opt.label}
                      onClick={() => handleSelect(opt.label)}
                      className={`group text-left p-4 sm:p-5 rounded-2xl border transition-all duration-300 flex items-start gap-3.5 shadow-sm hover:shadow-md hover:-translate-y-0.5 ${
                        isPicked
                          ? "border-[#713C4C] bg-[#713C4C] text-[#FFFDFC]"
                          : "border-[#713C4C]/15 bg-[#F7F1E9]/40 hover:bg-[#713C4C] hover:border-[#713C4C] hover:text-white"
                      }`}
                    >
                      <span
                        className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg sm:text-xl shrink-0 transition-colors ${
                          isPicked
                            ? "bg-white/20 text-white"
                            : "bg-white group-hover:bg-white/20 group-hover:text-white text-[#713C4C]"
                        }`}
                      >
                        {opt.icon}
                      </span>
                      <div className="flex-1 min-w-0">
                        <div
                          className={`font-display text-lg sm:text-xl leading-snug transition-colors ${
                            isPicked ? "text-white" : "text-[#30231F] group-hover:text-white"
                          }`}
                        >
                          {opt.label}
                        </div>
                        <p
                          className={`text-xs mt-0.5 font-sans leading-normal transition-colors ${
                            isPicked ? "text-white/80" : "text-[#705246] group-hover:text-white/80"
                          }`}
                        >
                          {opt.subtitle}
                        </p>
                      </div>
                      <span
                        className={`text-sm pr-1 transition-opacity ${
                          isPicked
                            ? "text-white opacity-100"
                            : "text-[#C7797B] opacity-0 group-hover:opacity-100 group-hover:text-white"
                        }`}
                      >
                        ↗
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            /* Results Screen */
            <div className="space-y-8 animate-in zoom-in-95 duration-400">
              <div className="text-center pb-5 border-b border-[#713C4C]/15">
                <span className="inline-block text-[11px] font-mono uppercase tracking-[0.2em] bg-[#E9BFC0] text-[#713C4C] px-3.5 py-1 rounded-full font-bold mb-3">
                  Match Found ✧
                </span>
                <h3 className="font-display text-3xl sm:text-5xl text-[#30231F]">
                  A lovely place to start.
                </h3>
                <p className="text-xs sm:text-sm text-[#705246] max-w-lg mx-auto mt-2 font-sans">
                  Based on shopping for <strong>{answers.recipient}</strong> for{" "}
                  <strong>{answers.occasion}</strong> with an eye toward{" "}
                  <strong>{answers.aesthetic}</strong>.
                </p>
              </div>

              {/* Recommended Product Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {finalRecommendations.map((p) => (
                  <div
                    key={p.id}
                    className="group rounded-2xl bg-[#F7F1E9] p-4 border border-[#713C4C]/15 flex flex-col justify-between"
                  >
                    <div>
                      <div className="relative rounded-xl overflow-hidden aspect-[4/3] mb-3 bg-white">
                        <img
                          src={p.image}
                          alt={p.name}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <span className="absolute top-2 left-2 text-[9px] font-mono uppercase tracking-wider bg-white/90 px-2 py-0.5 rounded text-[#713C4C] font-semibold">
                          Sample Match
                        </span>
                      </div>
                      <h4 className="font-display text-lg text-[#30231F] leading-snug">{p.name}</h4>
                      <p className="text-xs text-[#705246] mt-1 line-clamp-2">{p.tagline}</p>
                    </div>

                    <button
                      onClick={() => onQuickView(p)}
                      className="mt-4 w-full py-2.5 rounded-xl bg-[#713C4C] hover:bg-[#30231F] text-[#FFFDFC] text-xs font-semibold uppercase tracking-wider transition-colors shadow-sm"
                    >
                      Personalize Piece ↗
                    </button>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#713C4C]/10">
                <button
                  onClick={handleRestart}
                  className="text-xs text-[#705246] hover:text-[#30231F] underline font-medium transition-colors"
                >
                  ↻ Start Finder Again
                </button>

                <button
                  onClick={() => onExploreCategory("All collections")}
                  className="px-6 py-2.5 rounded-full border border-[#713C4C] text-[#713C4C] hover:bg-[#713C4C] hover:text-white text-xs font-semibold uppercase tracking-wider transition-colors"
                >
                  Explore Complete Boutique ↗
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
