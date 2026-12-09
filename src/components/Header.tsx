import { useState, useEffect, useRef } from "react";
import { COLLECTIONS_DATA } from "../data/mockData";
import { useAuth } from "../context/AuthContext";
import type { AccountTab, CollectionName } from "../types";

interface HeaderProps {
  currentView: string;
  onNavigate: (view: string, category?: CollectionName | "All collections") => void;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onOpenSearch: () => void;
  onOpenAccount: (tab?: AccountTab) => void;
  onOpenAuth: (mode?: "signin" | "signup") => void;
  cartCount: number;
  wishlistCount: number;
  cartBounced?: boolean;
}

export function Header({
  currentView,
  onNavigate,
  onOpenCart,
  onOpenWishlist,
  onOpenSearch,
  onOpenAccount,
  onOpenAuth,
  cartCount,
  wishlistCount,
  cartBounced,
}: HeaderProps) {
  const { user, profile, signOut } = useAuth();
  const [scrolled, setScrolled] = useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);
  const mobileMenuBtnRef = useRef<HTMLButtonElement>(null);
  const mobileCloseBtnRef = useRef<HTMLButtonElement>(null);
  const accountMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!accountMenuOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (accountMenuRef.current && !accountMenuRef.current.contains(e.target as Node)) {
        setAccountMenuOpen(false);
      }
    };
    window.addEventListener("mousedown", handleOutside);
    return () => window.removeEventListener("mousedown", handleOutside);
  }, [accountMenuOpen]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 25);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock background scroll & handle Escape for mobile drawer
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileMenuOpen(false);
        mobileMenuBtnRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleKey);
    requestAnimationFrame(() => mobileCloseBtnRef.current?.focus());
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [mobileMenuOpen]);

  const handleLink = (view: string, category?: CollectionName | "All collections") => {
    onNavigate(view, category);
    setMegaMenuOpen(false);
    setMobileMenuOpen(false);
  };

  return (
    <>
      {/* Top Announcement Bar - Poetic, non-factual brand note */}
      <div className="bg-[#713C4C] text-[#FFFDFC] text-[11px] md:text-xs py-2 px-4 tracking-[0.14em] text-center font-sans font-medium flex items-center justify-center gap-3 border-b border-[#E9BFC0]/20 z-50 relative">
        <span className="hidden sm:inline text-[#E9D7A8]">✧</span>
        <span>Thoughtfully personalized. Handcrafted in Oakville, Ontario.</span>
        <span className="hidden sm:inline text-[#E9D7A8]">✧</span>
        <span className="text-[#E9BFC0] hidden md:inline">Gifts that tell your story.</span>
      </div>

      {/* Floating Frosted-Glass Header */}
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-500 ease-out ${
          scrolled ? "py-2 px-4 md:px-8" : "py-3.5 px-4 md:px-8"
        }`}
      >
        <div
          className={`mx-auto max-w-[1360px] rounded-full transition-all duration-500 px-5 md:px-8 ${
            scrolled ? "glass-atelier-scrolled py-2.5" : "glass-atelier py-3.5"
          }`}
        >
          <div className="flex items-center justify-between gap-4">
            {/* Logo */}
            <button
              onClick={() => handleLink("home")}
              className="group flex flex-col items-start text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#713C4C] rounded-lg p-1 transition-transform hover:-translate-y-0.5"
              aria-label="WNA Creative Co. Homepage"
            >
              <div className="flex items-baseline gap-1.5">
                <span className="font-display text-2xl md:text-[28px] font-normal tracking-[-0.03em] text-[#713C4C] group-hover:text-[#30231F] transition-colors">
                  WNA
                </span>
                <span className="text-xs text-[#C7797B] font-serif italic -translate-y-1">✳</span>
              </div>
              <span className="text-[9px] md:text-[10px] tracking-[0.24em] font-sans font-semibold text-[#705246] -mt-1 uppercase">
                Creative Co.
              </span>
            </button>

            {/* Desktop Navigation with Animated Active Pill Indicator */}
            <nav className="hidden lg:flex items-center gap-2 p-1 rounded-full bg-[#30231F]/[0.03] border border-[#713C4C]/10 text-[13px] font-medium tracking-[0.03em] text-[#713C4C]">
              <button
                onClick={() => handleLink("home")}
                className={`relative px-4 py-1.5 rounded-full transition-all duration-300 ${
                  currentView === "home"
                    ? "text-[#FFFDFC] font-semibold bg-[#713C4C] shadow-sm"
                    : "hover:text-[#30231F] hover:bg-white/50"
                }`}
              >
                Home
              </button>

              <div
                className="relative group py-0.5"
                onMouseEnter={() => setMegaMenuOpen(true)}
                onMouseLeave={() => setMegaMenuOpen(false)}
              >
                <button
                  onClick={() => handleLink("shop")}
                  className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full transition-all duration-300 ${
                    currentView === "shop"
                      ? "text-[#FFFDFC] font-semibold bg-[#713C4C] shadow-sm"
                      : "hover:text-[#30231F] hover:bg-white/50"
                  }`}
                  aria-expanded={megaMenuOpen}
                >
                  <span>Collections</span>
                  <svg
                    className={`w-3 h-3 transition-transform duration-300 ${
                      megaMenuOpen ? "rotate-180" : ""
                    }`}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </button>

                {/* Desktop Mega Menu Dropdown */}
                {megaMenuOpen && (
                  <div className="absolute top-full -left-20 w-[640px] pt-3 transition-all duration-300 animate-in fade-in slide-in-from-top-2">
                    <div className="glass-mega rounded-3xl p-6 grid grid-cols-12 gap-6">
                      <div className="col-span-7 space-y-1">
                        <div className="text-[10px] uppercase tracking-[0.2em] text-[#C7797B] font-semibold px-3 py-1">
                          Curated Disciplines
                        </div>
                        {COLLECTIONS_DATA.map((col) => (
                          <button
                            key={col.id}
                            onClick={() => handleLink("shop", col.title)}
                            className="w-full text-left px-3 py-2 rounded-xl text-sm font-sans text-[#713C4C] hover:bg-white/80 hover:text-[#30231F] transition-all flex items-center justify-between group/item"
                          >
                            <span className="font-display text-base font-normal">{col.title}</span>
                            <span className="text-xs text-[#C7797B] opacity-0 group-hover/item:opacity-100 group-hover/item:translate-x-1 transition-all">
                              ↗
                            </span>
                          </button>
                        ))}
                        <div className="pt-2 border-t border-[#713C4C]/10 mt-2">
                          <button
                            onClick={() => handleLink("shop")}
                            className="w-full text-left px-3 py-1.5 text-xs font-semibold text-[#713C4C] underline hover:text-[#30231F]"
                          >
                            Explore All Collections ↗
                          </button>
                        </div>
                      </div>

                      <div className="col-span-5 bg-[#F7F1E9]/80 rounded-2xl p-4 flex flex-col justify-between border border-[#E9BFC0]/30 relative overflow-hidden group/card">
                        <div className="relative z-10">
                          <span className="inline-block text-[9px] uppercase tracking-[0.16em] bg-[#E9BFC0] text-[#713C4C] px-2.5 py-0.5 rounded-full font-semibold">
                            Editorial Focus
                          </span>
                          <h4 className="font-display text-lg text-[#30231F] mt-2 leading-snug">
                            The Hand-Engraved Coupe Collection
                          </h4>
                          <p className="text-[11px] text-[#705246] mt-1 line-clamp-2 font-sans">
                            Personalized with initials and celebration dates in our studio.
                          </p>
                        </div>
                        <img
                          src="/images/atelier-still-life.png"
                          alt="Atelier Coupe"
                          className="w-full h-24 object-cover rounded-xl mt-3 border border-white/60 transition-transform duration-500 group-hover/card:scale-105"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <button
                onClick={() => handleLink("story")}
                className={`px-4 py-1.5 rounded-full transition-all duration-300 ${
                  currentView === "story"
                    ? "text-[#FFFDFC] font-semibold bg-[#713C4C] shadow-sm"
                    : "hover:text-[#30231F] hover:bg-white/50"
                }`}
              >
                Our Story
              </button>

              <button
                onClick={() => handleLink("custom")}
                className={`px-4 py-1.5 rounded-full transition-all duration-300 ${
                  currentView === "custom"
                    ? "text-[#FFFDFC] font-semibold bg-[#713C4C] shadow-sm"
                    : "hover:text-[#30231F] hover:bg-white/50"
                }`}
              >
                Custom Orders
              </button>
            </nav>

            {/* Action Buttons */}
            <div className="flex items-center gap-2 md:gap-2.5">
              {/* Search Button */}
              <button
                onClick={onOpenSearch}
                aria-label="Search catalog"
                className="w-11 h-11 md:w-10 md:h-10 rounded-full flex items-center justify-center text-[#713C4C] hover:bg-white/70 transition-all hover:scale-105"
              >
                <svg
                  className="w-4 h-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <circle cx="11" cy="11" r="7" />
                  <path d="M21 21l-4.35-4.35" />
                </svg>
              </button>

              {/* Wishlist Button */}
              <button
                onClick={onOpenWishlist}
                aria-label={`Wishlist, ${wishlistCount} items`}
                className="w-11 h-11 md:w-10 md:h-10 rounded-full flex items-center justify-center text-[#713C4C] hover:bg-white/70 transition-all hover:scale-105 relative"
              >
                <svg
                  className="w-4 h-4 transition-transform group-hover:scale-110"
                  viewBox="0 0 24 24"
                  fill={wishlistCount > 0 ? "#E9BFC0" : "none"}
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
                {wishlistCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-[#C7797B] text-white text-[9px] font-mono flex items-center justify-center font-bold">
                    {wishlistCount}
                  </span>
                )}
              </button>

              {/* Account / Profile Dropdown */}
              <div ref={accountMenuRef} className="relative hidden sm:block">
                <button
                  type="button"
                  onClick={() => setAccountMenuOpen((o) => !o)}
                  aria-label={user ? "Open customer account menu" : "Sign in or create account"}
                  aria-expanded={accountMenuOpen}
                  className={`w-11 h-11 md:w-10 md:h-10 rounded-full flex items-center justify-center transition-all hover:scale-105 relative ${
                    currentView === "account" || user
                      ? "bg-[#E9BFC0]/45 text-[#713C4C]"
                      : "text-[#713C4C] hover:bg-white/70"
                  }`}
                >
                  <svg
                    className="w-4 h-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  >
                    <circle cx="12" cy="8" r="4" />
                    <path d="M4 20c0-3.8 3.6-6 8-6s8 2.2 8 6" />
                  </svg>
                  {user && (
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#713C4C]" />
                  )}
                </button>

                {accountMenuOpen && (
                  <div className="absolute right-0 top-full mt-2 w-56 glass-mega rounded-2xl p-2 shadow-xl border border-[#E9BFC0]/50 z-50 text-xs">
                    {user ? (
                      <>
                        <div className="px-3 py-2 border-b border-[#713C4C]/10 mb-1">
                          <span className="font-mono text-[9px] uppercase tracking-wider text-[#C7797B] block">
                            Signed in
                          </span>
                          <p className="font-medium text-[#30231F] truncate">
                            {profile?.first_name || user.email}
                          </p>
                        </div>
                        {[
                          { tab: "overview" as AccountTab, label: "Customer Profile" },
                          { tab: "orders" as AccountTab, label: "My Orders" },
                          { tab: "addresses" as AccountTab, label: "Saved Addresses" },
                          { tab: "wishlist" as AccountTab, label: "Wishlist" },
                          { tab: "security" as AccountTab, label: "Account Settings" },
                        ].map((item) => (
                          <button
                            key={item.tab}
                            type="button"
                            onClick={() => {
                              setAccountMenuOpen(false);
                              onOpenAccount(item.tab);
                            }}
                            className="w-full text-left px-3 py-2 rounded-xl text-[#713C4C] hover:bg-white/80 hover:text-[#30231F] transition-colors"
                          >
                            {item.label}
                          </button>
                        ))}
                        <button
                          type="button"
                          onClick={() => {
                            setAccountMenuOpen(false);
                            signOut();
                          }}
                          className="w-full text-left px-3 py-2 mt-1 border-t border-[#713C4C]/10 rounded-xl text-[#C7797B] hover:bg-white/80 font-medium"
                        >
                          Sign Out
                        </button>
                      </>
                    ) : (
                      <div className="space-y-1 p-1">
                        <button
                          type="button"
                          onClick={() => {
                            setAccountMenuOpen(false);
                            onOpenAuth("signin");
                          }}
                          className="w-full text-left px-3 py-2.5 rounded-xl bg-[#713C4C] text-white font-semibold hover:bg-[#30231F] transition-colors"
                        >
                          Sign In
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setAccountMenuOpen(false);
                            onOpenAuth("signup");
                          }}
                          className="w-full text-left px-3 py-2.5 rounded-xl text-[#713C4C] hover:bg-white/80 font-medium transition-colors"
                        >
                          Create Account
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Shopping Bag Button */}
              <button
                onClick={onOpenCart}
                aria-label={`Shopping bag with ${cartCount} items`}
                className={`h-11 md:h-10 px-3.5 rounded-full bg-[#713C4C] text-[#FFFDFC] hover:bg-[#30231F] transition-all duration-300 flex items-center gap-2 text-xs font-medium shadow-sm hover:shadow hover:-translate-y-0.5 ${
                  cartBounced ? "animate-cart-bounce ring-4 ring-[#E9BFC0]" : ""
                }`}
              >
                <svg
                  className="w-3.5 h-3.5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4H6zM3 6h18M16 10a4 4 0 01-8 0" />
                </svg>
                <span className="hidden sm:inline">Bag</span>
                <span className="w-4 h-4 rounded-full bg-[#E9BFC0] text-[#713C4C] text-[10px] font-mono flex items-center justify-center font-bold">
                  {cartCount}
                </span>
              </button>

              {/* Mobile Menu Toggle */}
              <button
                ref={mobileMenuBtnRef}
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileMenuOpen}
                className="w-11 h-11 rounded-full flex lg:hidden items-center justify-center text-[#713C4C] hover:bg-white/70 transition-colors"
              >
                <svg
                  className="w-5 h-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  {mobileMenuOpen ? (
                    <path d="M18 6L6 18M6 6l12 12" />
                  ) : (
                    <path d="M4 7h16M4 12h16M4 17h16" />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Full-Height Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div
            className="lg:hidden fixed inset-0 z-[120] bg-[#30231F]/55 backdrop-blur-sm flex justify-end animate-in fade-in duration-200"
            onClick={() => {
              setMobileMenuOpen(false);
              mobileMenuBtnRef.current?.focus();
            }}
          >
            <nav
              aria-label="Mobile Navigation"
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-sm h-full bg-[#F7F1E9] border-l border-[#E9BFC0]/40 shadow-2xl p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] overflow-y-auto flex flex-col justify-between animate-in slide-in-from-right duration-300"
            >
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between pb-4 border-b border-[#713C4C]/15">
                  <div>
                    <span className="font-display text-2xl text-[#713C4C]">WNA</span>
                    <span className="ml-2 text-[10px] font-mono uppercase tracking-[0.2em] text-[#C7797B]">
                      Menu
                    </span>
                  </div>
                  <button
                    ref={mobileCloseBtnRef}
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      mobileMenuBtnRef.current?.focus();
                    }}
                    aria-label="Close navigation menu"
                    className="w-11 h-11 rounded-full bg-white text-[#713C4C] border border-[#713C4C]/15 flex items-center justify-center shadow-sm"
                  >
                    ✕
                  </button>
                </div>

                {[
                  { id: "home", label: "Home", num: "01" },
                  { id: "shop", label: "All Collections", num: "02" },
                  { id: "story", label: "Our Story", num: "03" },
                  { id: "custom", label: "Custom Orders", num: "04" },
                  { id: "faq", label: "FAQs & Care", num: "05" },
                  { id: "contact", label: "Contact Studio", num: "06" },
                ].map((item) => {
                  const isActive = currentView === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleLink(item.id)}
                      className={`text-left font-display text-2xl py-2.5 px-3 rounded-xl flex items-center justify-between transition-colors ${
                        isActive
                          ? "bg-[#713C4C] text-[#FFFDFC]"
                          : "text-[#713C4C] hover:bg-white/70 border-b border-[#713C4C]/10"
                      }`}
                    >
                      <span>{item.label}</span>
                      <span
                        className={`text-xs font-mono ${isActive ? "text-[#E9D7A8]" : "text-[#705246]"}`}
                      >
                        {item.num}
                      </span>
                    </button>
                  );
                })}

                <div className="mt-1 py-3 px-3.5 space-y-1.5 bg-[#FFFDFC] rounded-2xl border border-[#E9BFC0]/35">
                  <span className="text-[10px] tracking-wider uppercase text-[#C7797B] block mb-1 font-mono font-semibold">
                    Browse by Discipline
                  </span>
                  {COLLECTIONS_DATA.map((col) => (
                    <button
                      key={col.id}
                      type="button"
                      onClick={() => handleLink("shop", col.title)}
                      className="block w-full text-left text-sm text-[#713C4C] py-2 px-2 rounded-lg hover:bg-[#F7F1E9] hover:text-[#30231F] transition-colors"
                    >
                      • {col.title}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-6 flex flex-col gap-2">
                {user ? (
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onOpenAccount("overview");
                    }}
                    className="w-full min-h-[44px] py-3 rounded-full bg-[#E9D7A8] text-[#30231F] text-center text-xs font-semibold uppercase tracking-wider"
                  >
                    My Account ({profile?.first_name || "Profile"})
                  </button>
                ) : (
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setMobileMenuOpen(false);
                        onOpenAuth("signin");
                      }}
                      className="min-h-[44px] py-3 rounded-full bg-[#FFFDFC] border border-[#713C4C]/30 text-[#713C4C] text-xs font-semibold uppercase tracking-wider"
                    >
                      Sign In
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setMobileMenuOpen(false);
                        onOpenAuth("signup");
                      }}
                      className="min-h-[44px] py-3 rounded-full bg-[#E9BFC0]/50 text-[#30231F] text-xs font-semibold uppercase tracking-wider"
                    >
                      Join
                    </button>
                  </div>
                )}
                <a
                  href="mailto:wnacreativeandco@gmail.com"
                  className="w-full py-3.5 rounded-full bg-[#713C4C] text-[#FFFDFC] text-center text-xs font-semibold uppercase tracking-wider hover:bg-[#30231F] transition-colors"
                >
                  Email Oakville Studio ↗
                </a>
                <p className="text-center text-[11px] text-[#705246] mt-1 font-mono">
                  Oakville, Ontario · Handcrafted Keepsakes
                </p>
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
