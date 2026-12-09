import { useEffect, useRef, useState } from "react";
import { animateTextReveal } from "../utils/motion";

interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    id: "proofing",
    category: "Personalization",
    question: "Do I see a design proof before my gift is engraved or painted?",
    answer:
      "Yes. For bespoke personalization and custom commissions, our Oakville studio shares a digital lettering and layout proof by email so you can approve every spelling, date, and flourish before crafting begins.",
  },
  {
    id: "care",
    category: "Care",
    question: "How should I care for engraved crystal and hand-painted glassware?",
    answer:
      "Rotary-engraved crystal is permanently etched into the glass, while hand-painted botanical enamels and gold luster accents are best preserved with gentle hand-washing in warm soapy water and air-drying.",
  },
  {
    id: "custom-orders",
    category: "Bespoke",
    question: "Can I request a custom design or bulk bridesmaid / event set?",
    answer:
      "Absolutely. Visit our Custom Orders studio page to share your occasion, quantity, and vision. We craft individual keepsakes as well as coordinated wedding and celebration suites.",
  },
  {
    id: "packaging",
    category: "Unboxing",
    question: "What packaging options are included?",
    answer:
      "Pieces can be presented in our Signature Atelier Box & Silk Bow, Minimalist Linen Pouch, or Celebration Ribbon Gift Wrap, with optional handwritten enclosure notes.",
  },
  {
    id: "timing",
    category: "Orders",
    question: "How are production timelines and shipping confirmed?",
    answer:
      "Because each piece is personalized to order in Oakville, Ontario, confirmed production and delivery timing are finalized with you directly via email after you submit your preview bag or custom inquiry.",
  },
];

interface FaqPageProps {
  onStartCustom: () => void;
  onContact: () => void;
}

export function FaqPage({ onStartCustom, onContact }: FaqPageProps) {
  const headerRef = useRef<HTMLDivElement>(null);
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  useEffect(() => {
    animateTextReveal(headerRef.current);
  }, []);

  return (
    <main className="pt-8 pb-28 px-4 md:px-8 lg:px-12 max-w-4xl mx-auto min-h-screen">
      <div ref={headerRef} className="py-12 border-b border-[#713C4C]/15 mb-10">
        <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#C7797B] font-semibold block mb-2">
          Helpful Details
        </span>
        <h1 className="font-display text-4xl sm:text-6xl text-[#30231F] leading-tight">
          Frequently Asked <span className="italic font-normal text-[#713C4C]">Questions.</span>
        </h1>
        <p className="mt-4 text-base text-[#705246] max-w-2xl font-sans leading-relaxed">
          Everything you need to know about personalization proofs, glassware care, and bespoke
          gifting with WNA Creative Co.
        </p>
      </div>

      <div className="space-y-4">
        {FAQ_ITEMS.map((item) => {
          const isOpen = openId === item.id;
          const panelId = `faq-panel-${item.id}`;
          const buttonId = `faq-btn-${item.id}`;

          return (
            <div
              key={item.id}
              className="rounded-2xl bg-[#FFFDFC] border border-[#E9BFC0]/45 shadow-sm overflow-hidden transition-shadow hover:shadow-md"
            >
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenId(isOpen ? null : item.id)}
                className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#713C4C]"
              >
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-[#C7797B] block mb-1">
                    {item.category}
                  </span>
                  <span className="font-display text-xl sm:text-2xl text-[#30231F] leading-snug">
                    {item.question}
                  </span>
                </div>
                <span
                  className={`w-8 h-8 rounded-full border border-[#713C4C]/25 flex items-center justify-center text-[#713C4C] shrink-0 transition-transform duration-300 ${
                    isOpen ? "rotate-45 bg-[#713C4C] text-white" : ""
                  }`}
                  aria-hidden="true"
                >
                  +
                </span>
              </button>

              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                className="grid transition-all duration-300 ease-out"
                style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
              >
                <div className="overflow-hidden">
                  <p className="px-6 pb-6 pt-1 text-sm text-[#705246] font-sans leading-relaxed border-t border-[#713C4C]/10">
                    {item.answer}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-12 rounded-3xl bg-[#F7F1E9] border border-[#713C4C]/15 p-7 sm:p-9 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <h2 className="font-display text-2xl sm:text-3xl text-[#30231F]">
            Still have a question in mind?
          </h2>
          <p className="text-xs sm:text-sm text-[#705246] font-sans mt-1">
            Our Oakville studio is happy to help with custom concepts or special requests.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 shrink-0">
          <button
            type="button"
            onClick={onContact}
            className="px-6 py-3 rounded-full bg-[#713C4C] text-[#FFFDFC] text-xs font-semibold uppercase tracking-wider hover:bg-[#30231F] transition-colors"
          >
            Contact Studio
          </button>
          <button
            type="button"
            onClick={onStartCustom}
            className="px-6 py-3 rounded-full border border-[#713C4C] text-[#713C4C] text-xs font-semibold uppercase tracking-wider hover:bg-[#713C4C] hover:text-white transition-colors"
          >
            Custom Orders ↗
          </button>
        </div>
      </div>
    </main>
  );
}
