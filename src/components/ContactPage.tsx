import { useEffect, useRef, useState } from "react";
import { animateTextReveal } from "../utils/motion";

export function ContactPage() {
  const headerRef = useRef<HTMLDivElement>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  useEffect(() => {
    animateTextReveal(headerRef.current);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  const mailtoHref = `mailto:wnacreativeandco@gmail.com?subject=${encodeURIComponent(
    `Studio Inquiry from ${name || "Guest"}`,
  )}&body=${encodeURIComponent(`${message}\n\nReply to: ${email}`)}`;

  return (
    <main className="pt-8 pb-28 px-4 md:px-8 lg:px-12 max-w-5xl mx-auto min-h-screen">
      <div ref={headerRef} className="py-12 border-b border-[#713C4C]/15 mb-12">
        <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#C7797B] font-semibold block mb-2">
          Oakville Studio Correspondence
        </span>
        <h1 className="font-display text-4xl sm:text-6xl md:text-7xl text-[#30231F] leading-tight">
          Let’s make something{" "}
          <span className="italic font-normal text-[#713C4C]">meaningful together.</span>
        </h1>
        <p className="mt-4 text-base text-[#705246] max-w-2xl font-sans leading-relaxed">
          Have a question about an engraving proof, event timeline, or bespoke gift set? Reach our
          Oakville studio directly by email or Instagram.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 space-y-5">
          <div className="rounded-3xl bg-[#FFFDFC] border border-[#E9BFC0]/40 p-7 shadow-sm space-y-5">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#C7797B] font-bold block mb-1">
                Direct Email
              </span>
              <a
                href="mailto:wnacreativeandco@gmail.com"
                className="font-display text-2xl text-[#713C4C] hover:text-[#30231F] underline break-all transition-colors"
              >
                wnacreativeandco@gmail.com
              </a>
            </div>

            <div className="pt-4 border-t border-[#713C4C]/10">
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#C7797B] font-bold block mb-1">
                Instagram Atelier
              </span>
              <a
                href="https://www.instagram.com/wnacreative_co/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 font-sans text-sm font-semibold text-[#713C4C] hover:text-[#30231F] transition-colors"
              >
                <span>@wnacreative_co</span>
                <span>↗</span>
              </a>
            </div>

            <div className="pt-4 border-t border-[#713C4C]/10">
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#C7797B] font-bold block mb-1">
                Location
              </span>
              <p className="text-sm text-[#705246] font-sans">Oakville, Ontario, Canada</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          {sent ? (
            <div className="rounded-3xl bg-[#FFFDFC] border border-[#E9BFC0]/50 p-8 sm:p-10 shadow-md space-y-5 text-center">
              <span className="font-display text-5xl text-[#713C4C]">✧</span>
              <h2 className="font-display text-3xl text-[#30231F]">Your note is ready to send.</h2>
              <p className="text-sm text-[#705246] font-sans leading-relaxed">
                Click below to open your email client with your message pre-filled for{" "}
                <span className="font-medium text-[#30231F]">wnacreativeandco@gmail.com</span>.
              </p>
              <div className="flex flex-wrap justify-center gap-3 pt-2">
                <a
                  href={mailtoHref}
                  className="px-7 py-3.5 rounded-full bg-[#713C4C] hover:bg-[#30231F] text-[#FFFDFC] text-xs font-semibold uppercase tracking-wider transition-colors"
                >
                  Open Email Draft ↗
                </a>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="px-6 py-3.5 rounded-full border border-[#713C4C]/30 text-xs font-semibold text-[#713C4C] hover:bg-[#F7F1E9] transition-colors"
                >
                  Edit Message
                </button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl bg-[#FFFDFC] border border-[#E9BFC0]/40 p-7 sm:p-10 shadow-md space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#713C4C] mb-2">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g.,Maya Lin"
                    className="w-full px-4 py-3 rounded-xl bg-[#F7F1E9]/45 border border-[#713C4C]/20 text-sm text-[#30231F] focus:border-[#713C4C] focus:bg-white outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#713C4C] mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 rounded-xl bg-[#F7F1E9]/45 border border-[#713C4C]/20 text-sm text-[#30231F] focus:border-[#713C4C] focus:bg-white outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#713C4C] mb-2">
                  How can we help? *
                </label>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us about your gift idea, event date, or question..."
                  className="w-full px-4 py-3 rounded-xl bg-[#F7F1E9]/45 border border-[#713C4C]/20 text-sm text-[#30231F] focus:border-[#713C4C] focus:bg-white outline-none resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-[#713C4C] hover:bg-[#30231F] text-[#FFFDFC] text-xs font-semibold uppercase tracking-wider transition-colors shadow-sm"
              >
                Prepare Email Note ↗
              </button>
            </form>
          )}
        </div>
      </div>
    </main>
  );
}
