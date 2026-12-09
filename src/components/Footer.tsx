import { useState } from "react";
import type { CollectionName } from "../types";

interface FooterProps {
  onNavigate: (view: string, category?: CollectionName | "All collections") => void;
  onOpenPolicy: (title: string) => void;
}

export function Footer({ onNavigate, onOpenPolicy }: FooterProps) {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(() => {
    try {
      return !!localStorage.getItem("wna-newsletter-email");
    } catch {
      return false;
    }
  });
  const [emailError, setEmailError] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setEmailError("Please enter a valid email address.");
      return;
    }
    setEmailError("");
    try {
      localStorage.setItem("wna-newsletter-email", trimmed);
    } catch {
      // ignore storage errors
    }
    setSubscribed(true);
    setEmail("");
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#30231F] text-[#F7F1E9] pt-20 pb-20 sm:pb-24 px-4 md:px-8 lg:px-12 border-t border-[#713C4C]/30 relative overflow-hidden">
      <div className="max-w-[1360px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-16 border-b border-white/15">
          {/* Col 1: Brand & Atelier coordinates (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-baseline gap-2">
              <span className="font-display text-4xl sm:text-5xl tracking-tight text-white">
                WNA
              </span>
              <span className="text-base text-[#E9BFC0] font-serif italic">✳</span>
            </div>
            <p className="text-xs font-mono tracking-[0.24em] text-[#E9BFC0] uppercase">
              Creative Co. — Oakville
            </p>
            <p className="font-display text-xl text-[#E9D7A8] italic max-w-sm pt-1">
              Gifts that tell your story.
            </p>
            <p className="text-xs text-[#F7F1E9]/70 leading-relaxed font-sans max-w-sm">
              Artisan personalized gifting boutique specializing in engraved drinkware, hand-painted
              botanical keepsakes, and bespoke unboxing sets.
            </p>
          </div>

          {/* Col 2: Navigation Links (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#E9BFC0] block font-bold">
              A Little Exploring
            </span>
            <ul className="space-y-2 text-xs font-sans text-[#F7F1E9]/80">
              <li>
                <button
                  onClick={() => onNavigate("home")}
                  className="hover:text-white transition-colors py-0.5"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate("shop")}
                  className="hover:text-white transition-colors py-0.5"
                >
                  All Collections
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate("story")}
                  className="hover:text-white transition-colors py-0.5"
                >
                  Our Story
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate("custom")}
                  className="hover:text-white transition-colors py-0.5"
                >
                  Custom Orders
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate("faq")}
                  className="hover:text-white transition-colors py-0.5"
                >
                  FAQs & Care
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate("contact")}
                  className="hover:text-white transition-colors py-0.5"
                >
                  Contact Studio
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Helpful Details (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#E9BFC0] block font-bold">
              The Helpful Details
            </span>
            <ul className="space-y-2 text-xs font-sans text-[#F7F1E9]/80">
              <li>
                <button
                  onClick={() => onOpenPolicy("Delivery & Production Timing")}
                  className="hover:text-white transition-colors text-left py-0.5"
                >
                  Delivery & Production Timing
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenPolicy("Personalization & Proofing Guide")}
                  className="hover:text-white transition-colors text-left py-0.5"
                >
                  Personalization & Proofing Guide
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenPolicy("Care for Engraved Crystal & Paint")}
                  className="hover:text-white transition-colors text-left py-0.5"
                >
                  Care for Glassware & Paint
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenPolicy("Preview Terms & Policies")}
                  className="hover:text-white transition-colors text-left py-0.5"
                >
                  Preview Terms & Policies
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Newsletter & Contact (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#E9BFC0] block font-bold">
              Let's Make Something Lovely
            </span>
            <p className="text-xs text-[#F7F1E9]/80 leading-relaxed font-sans">
              Join our private list for seasonal collection drops, holiday engraving dates, and
              gifting inspiration.
            </p>

            {subscribed ? (
              <div className="p-3 rounded-xl bg-[#713C4C] text-[#FFFDFC] text-xs font-medium animate-in fade-in">
                ✧ Thank you for joining our circle!
              </div>
            ) : (
              <div className="space-y-1.5">
                <form onSubmit={handleSubscribe} className="flex gap-2" noValidate>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (emailError) setEmailError("");
                    }}
                    placeholder="your@email.com"
                    className="flex-1 min-w-0 px-3.5 py-2 rounded-full bg-white/10 border border-white/20 text-xs text-white placeholder:text-white/50 focus:outline-none focus:border-[#E9BFC0]"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-full bg-[#E9BFC0] text-[#30231F] text-xs font-semibold hover:bg-white transition-colors shrink-0"
                  >
                    Join
                  </button>
                </form>
                {emailError && <p className="text-[11px] text-[#E9BFC0]">{emailError}</p>}
              </div>
            )}

            <div className="pt-1 text-xs space-y-1 font-sans text-[#F7F1E9]/70">
              <p>
                Email:{" "}
                <a href="mailto:wnacreativeandco@gmail.com" className="underline hover:text-white">
                  wnacreativeandco@gmail.com
                </a>
              </p>
              <p>Oakville, Ontario, Canada</p>
              <a
                href="https://www.instagram.com/wnacreative_co/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit WNA Creative Co. on Instagram"
                className="inline-flex items-center gap-1.5 text-[#E9D7A8] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E9BFC0] rounded-sm"
              >
                <svg
                  className="w-3.5 h-3.5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  aria-hidden="true"
                >
                  <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="0.9" fill="currentColor" stroke="none" />
                </svg>
                <span>Instagram: @wnacreative_co ↗</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright, Currency & Back-to-Top Button */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#F7F1E9]/60">
          <div>
            © {new Date().getFullYear()} WNA Creative Co. · Handcrafted in Oakville, Ontario.
          </div>

          <div className="flex items-center gap-5">
            <a
              href="https://www.instagram.com/wnacreative_co/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit WNA Creative Co. on Instagram"
              className="p-2 rounded-full border border-white/15 text-[#E9BFC0] hover:text-white hover:border-[#E9BFC0] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E9BFC0]"
            >
              <svg
                className="w-4 h-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                aria-hidden="true"
              >
                <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="0.9" fill="currentColor" stroke="none" />
              </svg>
            </a>
            <span>CAD $ CURRENCY · SAMPLE CONCEPT PREVIEW</span>
            <button
              onClick={scrollToTop}
              className="text-[#E9D7A8] hover:text-white flex items-center gap-1 transition-colors"
              aria-label="Back to top"
            >
              <span>Back to top</span>
              <span>↑</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
