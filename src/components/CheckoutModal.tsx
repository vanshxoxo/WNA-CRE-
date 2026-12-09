import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { supabase } from "../lib/supabase";
import type { BagItem } from "../types";

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: BagItem[];
  onOrderCompleted: () => void;
  onCreateAccountFromGuest?: (email: string) => void;
}

export function CheckoutModal({
  isOpen,
  onClose,
  items,
  onOrderCompleted,
  onCreateAccountFromGuest,
}: CheckoutModalProps) {
  const { user, profile } = useAuth();
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "Oakville",
    province: "Ontario",
    postalCode: "",
    requiredDate: "",
    specialInstructions: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderRef, setOrderRef] = useState<string | null>(null);
  const [copiedRef, setCopiedRef] = useState(false);

  // Pre-fill customer info and default shipping address when signed in
  useEffect(() => {
    if (!isOpen || !user) return;
    const fullName = [profile?.first_name, profile?.last_name].filter(Boolean).join(" ");
    setFormData((prev) => ({
      ...prev,
      fullName: prev.fullName || fullName,
      email: prev.email || user.email || "",
      phone: prev.phone || profile?.phone || "",
    }));

    if (supabase) {
      supabase
        .from("customer_addresses")
        .select("*")
        .eq("user_id", user.id)
        .eq("is_default_shipping", true)
        .maybeSingle()
        .then(({ data }) => {
          if (data) {
            setFormData((prev) => ({
              ...prev,
              fullName: prev.fullName || data.full_name || "",
              phone: prev.phone || data.phone || "",
              address: prev.address || data.address_line_1 || "",
              city: data.city || prev.city,
              province: data.province || prev.province,
              postalCode: prev.postalCode || data.postal_code || "",
            }));
          }
        });
    }
  }, [isOpen, user, profile]);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  // Parse estimated total price
  const calculateEstimatedTotal = () => {
    let total = 0;
    for (const item of items) {
      const match = item.product.priceEstimate.match(/\$?(\d+)/);
      const val = match ? parseInt(match[1], 10) : 45;
      total += val * item.quantity;
    }
    return total;
  };

  const estimatedTotal = calculateEstimatedTotal();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const refNumber = `WNA-2026-${Math.floor(1000 + Math.random() * 9000)}`;

    if (supabase) {
      const { data: orderRow, error: orderError } = await supabase
        .from("orders")
        .insert({
          order_number: refNumber,
          user_id: user ? user.id : null,
          guest_email: user ? null : formData.email.trim(),
          customer_name: formData.fullName.trim(),
          customer_phone: formData.phone.trim(),
          shipping_address: {
            address: formData.address.trim(),
            city: formData.city.trim(),
            province: formData.province.trim(),
            postalCode: formData.postalCode.trim(),
            country: "Canada",
          },
          subtotal_cad: estimatedTotal,
          status: "Pending",
          payment_status: "Awaiting Invoice",
          needed_by_date: formData.requiredDate || null,
          special_instructions: formData.specialInstructions.trim(),
        })
        .select("id")
        .single();

      if (!orderError && orderRow) {
        await supabase.from("order_items").insert(
          items.map((item) => ({
            order_id: orderRow.id,
            product_id: item.product.id,
            product_name: item.product.name,
            product_image: item.product.image,
            price_estimate: item.product.priceEstimate,
            quantity: item.quantity,
            personalization: item.personalization,
            font_preference: item.fontPreference,
            packaging_note: item.packagingNote,
          })),
        );
      }
    }

    setIsSubmitting(false);
    setOrderRef(refNumber);
    onOrderCompleted();
  };

  const handleCopyRef = () => {
    if (!orderRef) return;
    navigator.clipboard?.writeText(orderRef);
    setCopiedRef(true);
    setTimeout(() => setCopiedRef(false), 2000);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#30231F]/65 backdrop-blur-md animate-in fade-in duration-300 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl my-auto bg-[#F7F1E9] rounded-3xl shadow-2xl border border-white/60 p-5 sm:p-8 md:p-10 text-[#30231F] animate-in zoom-in-95 duration-300 max-h-[94vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Atelier Checkout & Order Review"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Close checkout review"
          className="absolute top-5 right-5 z-20 w-10 h-10 rounded-full bg-white/80 hover:bg-white text-[#713C4C] flex items-center justify-center transition-colors shadow-sm"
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

        {orderRef ? (
          /* Confirmation Screen */
          <div className="text-center py-6 sm:py-8 space-y-6">
            <div className="w-16 h-16 rounded-full bg-[#E9BFC0]/40 text-[#713C4C] mx-auto flex items-center justify-center text-3xl font-serif shadow-inner">
              ✧
            </div>

            <div>
              <span className="text-xs uppercase font-mono tracking-widest text-[#C7797B] font-semibold">
                Order Request Received
              </span>
              <h2 className="font-display text-3xl sm:text-4xl text-[#30231F] mt-1">
                Thank you, {formData.fullName || "Friend of WNA"}
              </h2>
              <p className="text-sm text-[#705246] mt-2 max-w-md mx-auto">
                Your bespoke gift selections have been reserved in our Oakville atelier queue.
              </p>
            </div>

            {/* Reference Badge */}
            <div className="p-4 rounded-2xl bg-white border border-[#E9BFC0]/50 shadow-sm max-w-md mx-auto flex items-center justify-between">
              <div className="text-left">
                <span className="text-[10px] uppercase font-mono tracking-wider text-[#705246] block">
                  Studio Reference Number
                </span>
                <span className="font-mono text-lg font-bold text-[#713C4C]">{orderRef}</span>
              </div>
              <button
                type="button"
                onClick={handleCopyRef}
                className="px-3 py-1.5 rounded-lg bg-[#F7F1E9] hover:bg-[#E9BFC0]/30 text-xs font-mono text-[#713C4C] font-semibold transition-colors"
              >
                {copiedRef ? "Copied! ✓" : "Copy Ref"}
              </button>
            </div>

            {!user && onCreateAccountFromGuest && formData.email && (
              <div className="p-4 rounded-2xl bg-[#E9D7A8]/45 border border-[#713C4C]/15 max-w-md mx-auto text-left space-y-2">
                <p className="text-xs font-semibold text-[#30231F]">
                  Track this order & save your details
                </p>
                <p className="text-[11px] text-[#705246]">
                  Create an account with <span className="font-medium">{formData.email}</span> and
                  verify your email to link this order to My Orders.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onCreateAccountFromGuest(formData.email);
                  }}
                  className="min-h-[40px] px-5 py-2 rounded-full bg-[#713C4C] text-white text-xs font-semibold uppercase tracking-wider"
                >
                  Create Account ↗
                </button>
              </div>
            )}

            {/* Next Steps Timeline */}
            <div className="max-w-lg mx-auto bg-[#FFFDFC]/80 p-5 rounded-2xl border border-[#713C4C]/10 text-left space-y-3">
              <h4 className="text-xs uppercase font-mono font-semibold tracking-wider text-[#713C4C]">
                Next Steps for Your Bespoke Order:
              </h4>
              <div className="space-y-2.5 text-xs text-[#705246]">
                <div className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-[#E9D7A8] text-[#713C4C] flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">
                    1
                  </span>
                  <div>
                    <span className="font-semibold text-[#30231F]">Artwork Proof Confirmation</span>
                    <p>
                      Our studio artist will review your text ("{items[0]?.personalization}") and
                      font choice, sending a digital proof to {formData.email || "your email"}.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-[#E9D7A8] text-[#713C4C] flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">
                    2
                  </span>
                  <div>
                    <span className="font-semibold text-[#30231F]">Official CAD Invoice</span>
                    <p>
                      Once proof is approved, an official CAD invoice is issued for secure checkout
                      before engraving or hand-painting starts.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-[#E9D7A8] text-[#713C4C] flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">
                    3
                  </span>
                  <div>
                    <span className="font-semibold text-[#30231F]">Atelier Crafting & Gifting</span>
                    <p>
                      Packaged in our signature atelier presentation with silk ribbon and sent to
                      your Ontario or Canada-wide address.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4 flex flex-col sm:flex-row gap-3 justify-center max-w-md mx-auto">
              <button
                onClick={onClose}
                className="w-full sm:w-auto px-6 py-3 rounded-full bg-[#713C4C] hover:bg-[#30231F] text-white text-xs font-semibold uppercase tracking-wider transition-colors shadow-md"
              >
                Return to Boutique ↗
              </button>
              <a
                href={`mailto:wnacreativeandco@gmail.com?subject=Inquiry regarding ${orderRef}&body=Hello WNA Creative Co., I recently submitted request ${orderRef} for my order.`}
                className="w-full sm:w-auto px-6 py-3 rounded-full bg-white hover:bg-[#F7F1E9] text-[#713C4C] border border-[#713C4C]/20 text-xs font-semibold uppercase tracking-wider transition-colors text-center"
              >
                Email Atelier ✉
              </a>
            </div>
          </div>
        ) : (
          /* Checkout Review Form */
          <div>
            <div className="pb-5 border-b border-[#713C4C]/15">
              <span className="text-[10px] uppercase font-mono tracking-widest text-[#C7797B] font-semibold">
                Oakville Atelier Service
              </span>
              <h2 className="font-display text-3xl sm:text-4xl text-[#30231F]">
                Review Your Bespoke Order
              </h2>
              <p className="text-xs text-[#705246] mt-1">
                Confirm your personalizations and delivery details before submitting your studio
                reservation.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mt-6">
              {/* Left Column: Line Items & Totals */}
              <div className="md:col-span-5 space-y-4">
                <h3 className="text-xs uppercase font-mono font-semibold tracking-wider text-[#713C4C]">
                  Curated Selections ({items.length})
                </h3>

                <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
                  {items.map((item) => (
                    <div
                      key={item.id}
                      className="p-3 bg-white rounded-xl border border-[#E9BFC0]/40 flex gap-3 text-xs"
                    >
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-14 h-16 object-cover rounded-lg bg-[#E9BFC0]/20 shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-1">
                          <h4 className="font-display text-sm text-[#30231F] font-medium truncate">
                            {item.product.name}
                          </h4>
                          <span className="font-mono text-[11px] text-[#713C4C] font-semibold shrink-0">
                            {item.product.priceEstimate}
                          </span>
                        </div>
                        <p className="text-[11px] text-[#705246] mt-0.5">Qty: {item.quantity}</p>
                        <div className="mt-1 p-1.5 rounded bg-[#F7F1E9] text-[10px] text-[#705246]">
                          <span className="font-medium text-[#713C4C]">Text:</span> "
                          {item.personalization}"
                          <span className="block text-[9px] text-[#C7797B]">
                            Style: {item.fontPreference}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Subtotal Calculation */}
                <div className="p-4 rounded-xl bg-[#FFFDFC] border border-[#713C4C]/15 space-y-2 text-xs">
                  <div className="flex justify-between text-[#705246]">
                    <span>Estimated Items Subtotal:</span>
                    <span className="font-mono font-medium text-[#30231F]">
                      ${estimatedTotal} CAD
                    </span>
                  </div>
                  <div className="flex justify-between text-[#705246]">
                    <span>Atelier Gift Presentation:</span>
                    <span className="text-[#C7797B] font-medium">Included (Complimentary)</span>
                  </div>
                  <div className="flex justify-between text-[#705246]">
                    <span>Artwork Proof & Review:</span>
                    <span className="text-[#C7797B] font-medium">Included</span>
                  </div>
                  <div className="pt-2 border-t border-[#713C4C]/10 flex justify-between font-semibold text-sm text-[#713C4C]">
                    <span>Estimated Total:</span>
                    <span className="font-mono text-base font-bold">${estimatedTotal} CAD</span>
                  </div>
                  <p className="text-[10px] text-[#705246] italic pt-1">
                    * Confirmed CAD pricing & sales tax finalized directly with WNA upon proof
                    approval.
                  </p>
                </div>
              </div>

              {/* Right Column: Customer & Delivery Details Form */}
              <form onSubmit={handleSubmit} className="md:col-span-7 space-y-4">
                <h3 className="text-xs uppercase font-mono font-semibold tracking-wider text-[#713C4C]">
                  Delivery & Contact Information
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-semibold text-[#713C4C] uppercase mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      autoComplete="name"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      placeholder="e.g. Evelyn Vance"
                      className="w-full min-h-[44px] px-3 py-2.5 rounded-lg bg-white border border-[#713C4C]/25 text-sm sm:text-xs text-[#30231F] focus:border-[#713C4C] outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-[#713C4C] uppercase mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="proofs@example.com"
                      className="w-full min-h-[44px] px-3 py-2.5 rounded-lg bg-white border border-[#713C4C]/25 text-sm sm:text-xs text-[#30231F] focus:border-[#713C4C] outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-semibold text-[#713C4C] uppercase mb-1">
                      Phone Number (optional)
                    </label>
                    <input
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="(905) 555-0199"
                      className="w-full min-h-[44px] px-3 py-2.5 rounded-lg bg-white border border-[#713C4C]/25 text-sm sm:text-xs text-[#30231F] focus:border-[#713C4C] outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-[#713C4C] uppercase mb-1">
                      Needed By Date
                    </label>
                    <input
                      type="date"
                      value={formData.requiredDate}
                      onChange={(e) => setFormData({ ...formData, requiredDate: e.target.value })}
                      className="w-full min-h-[44px] px-3 py-2.5 rounded-lg bg-white border border-[#713C4C]/25 text-sm sm:text-xs text-[#30231F] focus:border-[#713C4C] outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-[#713C4C] uppercase mb-1">
                    Street Address & Suite
                  </label>
                  <input
                    type="text"
                    required
                    autoComplete="street-address"
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    placeholder="124 Lakeshore Rd E, Unit 4"
                    className="w-full min-h-[44px] px-3 py-2.5 rounded-lg bg-white border border-[#713C4C]/25 text-sm sm:text-xs text-[#30231F] focus:border-[#713C4C] outline-none"
                  />
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <label className="block text-[10px] font-semibold text-[#713C4C] uppercase mb-1">
                      City
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg bg-white border border-[#713C4C]/25 text-xs text-[#30231F] focus:border-[#713C4C] outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-semibold text-[#713C4C] uppercase mb-1">
                      Province
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.province}
                      onChange={(e) => setFormData({ ...formData, province: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg bg-white border border-[#713C4C]/25 text-xs text-[#30231F] focus:border-[#713C4C] outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-semibold text-[#713C4C] uppercase mb-1">
                      Postal Code
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.postalCode}
                      onChange={(e) => setFormData({ ...formData, postalCode: e.target.value })}
                      placeholder="L6J 1H8"
                      className="w-full px-3 py-2 rounded-lg bg-white border border-[#713C4C]/25 text-xs text-[#30231F] focus:border-[#713C4C] outline-none uppercase font-mono"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-[#713C4C] uppercase mb-1">
                    Special Gifting Instructions / Card Note
                  </label>
                  <textarea
                    rows={2}
                    value={formData.specialInstructions}
                    onChange={(e) =>
                      setFormData({ ...formData, specialInstructions: e.target.value })
                    }
                    placeholder="e.g. Please include handwritten card: 'To my darling bride, forever and always. Love, Liam'"
                    className="w-full px-3 py-2 rounded-lg bg-white border border-[#713C4C]/25 text-xs text-[#30231F] focus:border-[#713C4C] outline-none resize-none"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting || items.length === 0}
                    className="w-full py-3.5 px-6 rounded-xl bg-[#713C4C] hover:bg-[#30231F] disabled:opacity-50 text-white font-medium text-xs uppercase tracking-wider shadow-lg flex items-center justify-center gap-2 transition-all hover:-translate-y-0.5"
                  >
                    {isSubmitting ? (
                      <>
                        <span className="animate-spin text-base">✧</span>
                        <span>Reserving Studio Slot...</span>
                      </>
                    ) : (
                      <>
                        <span>Submit Bespoke Order Request</span>
                        <span className="text-sm">✧</span>
                      </>
                    )}
                  </button>
                  <p className="text-[10px] text-center text-[#705246] mt-2">
                    No payment charged today. Digital proof & confirmed invoice provided prior to
                    crafting.
                  </p>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
