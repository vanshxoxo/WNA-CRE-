import { useEffect, useState, useCallback } from "react";
import { useAuth } from "../context/AuthContext";
import { supabase } from "../lib/supabase";
import { PRODUCTS_DATA } from "../data/mockData";
import type { AccountTab, CustomerAddress, CustomerOrder, OrderStatus, Product } from "../types";

const CANADIAN_PROVINCES = [
  "Alberta",
  "British Columbia",
  "Manitoba",
  "New Brunswick",
  "Newfoundland and Labrador",
  "Northwest Territories",
  "Nova Scotia",
  "Nunavut",
  "Ontario",
  "Prince Edward Island",
  "Quebec",
  "Saskatchewan",
  "Yukon",
];

const STATUS_BADGE: Record<OrderStatus, string> = {
  Pending: "bg-[#E9D7A8]/60 text-[#713C4C]",
  Confirmed: "bg-[#E9BFC0]/50 text-[#713C4C]",
  Processing: "bg-[#E9BFC0]/70 text-[#30231F]",
  Shipped: "bg-[#713C4C]/15 text-[#713C4C]",
  Delivered: "bg-[#713C4C] text-[#FFFDFC]",
  Cancelled: "bg-[#30231F]/10 text-[#705246]",
  Refunded: "bg-[#30231F]/10 text-[#705246]",
};

interface AccountPageProps {
  initialTab?: AccountTab;
  selectedOrderId?: string | null;
  onSelectOrder: (orderId: string | null) => void;
  onChangeTab: (tab: AccountTab) => void;
  onOpenAuth: (mode?: "signin" | "signup" | "forgot" | "reset") => void;
  wishlist: Product[];
  onToggleWishlist: (product: Product) => void;
  onMoveWishlistToBag: (product: Product) => void;
  onQuickViewProduct: (product: Product) => void;
  onNavigateShop: () => void;
  onShowToast: (msg: string) => void;
}

export function AccountPage({
  initialTab = "overview",
  selectedOrderId = null,
  onSelectOrder,
  onChangeTab,
  onOpenAuth,
  wishlist,
  onToggleWishlist,
  onMoveWishlistToBag,
  onQuickViewProduct,
  onNavigateShop,
  onShowToast,
}: AccountPageProps) {
  const {
    isSupabaseConfigured,
    user,
    profile,
    loading,
    signOut,
    signOutOtherSessions,
    updateProfile,
    updateEmail,
    updatePassword,
    resendVerification,
    requestAccountDeletion,
  } = useAuth();

  const [activeTab, setActiveTab] = useState<AccountTab>(initialTab);
  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  // Addresses state
  const [addresses, setAddresses] = useState<CustomerAddress[]>([]);
  const [addrLoading, setAddrLoading] = useState(false);
  const [editingAddrId, setEditingAddrId] = useState<string | null>(null);
  const [showAddrForm, setShowAddrForm] = useState(false);
  const [addrForm, setAddrForm] = useState({
    full_name: "",
    phone: "",
    address_line_1: "",
    address_line_2: "",
    city: "",
    province: "Ontario",
    postal_code: "",
    country: "Canada",
    is_default_shipping: false,
    is_default_billing: false,
  });

  // Orders state
  const [orders, setOrders] = useState<CustomerOrder[]>([]);
  const [ordersLoading, setOrdersLoading] = useState(false);
  const [ordersError, setOrdersError] = useState<string | null>(null);

  // Profile form state
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [birthday, setBirthday] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const [savingProfile, setSavingProfile] = useState(false);

  // Security form state
  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");
  const [confirmDelete, setConfirmDelete] = useState(false);

  useEffect(() => {
    if (profile) {
      setFirstName(profile.first_name || "");
      setLastName(profile.last_name || "");
      setPhone(profile.phone || "");
      setBirthday(profile.birthday || "");
    }
    if (user?.email) {
      setNewEmail(user.email);
    }
  }, [profile, user?.email]);

  const fetchAddresses = useCallback(async () => {
    if (!supabase || !user) return;
    setAddrLoading(true);
    const { data } = await supabase
      .from("customer_addresses")
      .select("*")
      .eq("user_id", user.id)
      .order("is_default_shipping", { ascending: false });
    setAddresses((data as CustomerAddress[]) || []);
    setAddrLoading(false);
  }, [user]);

  const fetchOrders = useCallback(async () => {
    if (!supabase || !user) return;
    setOrdersLoading(true);
    setOrdersError(null);
    const { data, error } = await supabase
      .from("orders")
      .select("*, order_items(*)")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false });
    if (error) {
      setOrdersError(error.message);
    } else {
      setOrders((data as CustomerOrder[]) || []);
    }
    setOrdersLoading(false);
  }, [user]);

  useEffect(() => {
    if (user) {
      fetchAddresses();
      fetchOrders();
    }
  }, [user, fetchAddresses, fetchOrders]);

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingProfile(true);
    const { error } = await updateProfile({
      first_name: firstName,
      last_name: lastName,
      phone,
      birthday: birthday || null,
    });
    if (error) {
      onShowToast(error);
    } else {
      onShowToast("Personal information saved ✧");
    }
    if (newEmail.trim() && user?.email && newEmail.trim() !== user.email) {
      const { error: emailErr } = await updateEmail(newEmail);
      onShowToast(
        emailErr
          ? emailErr
          : `Confirmation link sent to ${newEmail.trim()} to complete email change.`,
      );
    }
    setSavingProfile(false);
  };

  const handleSaveAddress = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase || !user) return;
    if (!addrForm.full_name.trim() || !addrForm.address_line_1.trim() || !addrForm.city.trim()) {
      onShowToast("Please complete all required address fields.");
      return;
    }

    if (addrForm.is_default_shipping) {
      await supabase
        .from("customer_addresses")
        .update({ is_default_shipping: false })
        .eq("user_id", user.id);
    }
    if (addrForm.is_default_billing) {
      await supabase
        .from("customer_addresses")
        .update({ is_default_billing: false })
        .eq("user_id", user.id);
    }

    if (editingAddrId) {
      await supabase
        .from("customer_addresses")
        .update({ ...addrForm, updated_at: new Date().toISOString() })
        .eq("id", editingAddrId)
        .eq("user_id", user.id);
      onShowToast("Address updated.");
    } else {
      await supabase.from("customer_addresses").insert({ ...addrForm, user_id: user.id });
      onShowToast("Address saved to your atelier profile ✧");
    }

    setShowAddrForm(false);
    setEditingAddrId(null);
    fetchAddresses();
  };

  const handleDeleteAddress = async (id: string) => {
    if (!supabase || !user) return;
    await supabase.from("customer_addresses").delete().eq("id", id).eq("user_id", user.id);
    onShowToast("Address removed.");
    fetchAddresses();
  };

  const handleSetDefaultAddress = async (id: string, type: "shipping" | "billing") => {
    if (!supabase || !user) return;
    const field = type === "shipping" ? "is_default_shipping" : "is_default_billing";
    await supabase
      .from("customer_addresses")
      .update({ [field]: false })
      .eq("user_id", user.id);
    await supabase
      .from("customer_addresses")
      .update({ [field]: true })
      .eq("id", id)
      .eq("user_id", user.id);
    onShowToast(`Default ${type} address updated.`);
    fetchAddresses();
  };

  const handleClaimGuestOrders = async () => {
    if (!supabase || !user) return;
    const { data, error } = await supabase.rpc("claim_guest_orders");
    if (error) {
      onShowToast(error.message);
    } else {
      onShowToast(
        data && data > 0
          ? `Linked ${data} previous guest order(s) to your account ✧`
          : "No unlinked guest orders matched your verified email.",
      );
      fetchOrders();
    }
  };

  if (loading) {
    return (
      <main className="py-20 px-4 max-w-5xl mx-auto min-h-[60vh] flex items-center justify-center">
        <p className="font-mono text-xs uppercase tracking-widest text-[#713C4C]">
          Loading your atelier account...
        </p>
      </main>
    );
  }

  // Signed-out or unconfigured view
  if (!user) {
    return (
      <main className="py-12 md:py-20 px-4 md:px-8 max-w-3xl mx-auto min-h-[70vh]">
        <div className="rounded-3xl bg-[#FFFDFC] border border-[#E9BFC0]/50 shadow-xl p-7 sm:p-12 text-center space-y-6">
          <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#C7797B] font-semibold block">
            WNA Customer Account
          </span>
          <h1 className="font-display text-4xl sm:text-5xl text-[#30231F]">
            Your personal corner of <span className="italic text-[#713C4C]">the atelier.</span>
          </h1>
          <p className="text-sm text-[#705246] max-w-md mx-auto leading-relaxed">
            Sign in or create an account to save Canadian delivery addresses, track bespoke orders,
            and sync your wishlist across devices.
          </p>

          {!isSupabaseConfigured && (
            <div className="p-4 rounded-2xl bg-[#E9D7A8]/50 border border-[#713C4C]/20 text-xs text-left text-[#30231F] max-w-lg mx-auto">
              <strong className="block font-mono text-[10px] uppercase tracking-wider text-[#713C4C] mb-1">
                Supabase Configuration Needed
              </strong>
              Live sign-in requires <code>VITE_SUPABASE_URL</code> and{" "}
              <code>VITE_SUPABASE_ANON_KEY</code> in <code>.env.local</code>, plus running{" "}
              <code>supabase/migrations/001_customer_accounts.sql</code>.
            </div>
          )}

          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => onOpenAuth("signin")}
              className="min-h-[44px] px-8 py-3 rounded-full bg-[#713C4C] hover:bg-[#30231F] text-[#FFFDFC] text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer"
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => onOpenAuth("signup")}
              className="min-h-[44px] px-8 py-3 rounded-full border border-[#713C4C] text-[#713C4C] hover:bg-[#713C4C] hover:text-white text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer"
            >
              Create Account
            </button>
          </div>
        </div>
      </main>
    );
  }

  const displayFirstName =
    profile?.first_name ||
    (user.user_metadata?.full_name as string | undefined)?.split(" ")[0] ||
    "Friend";
  const isVerified = Boolean(user.email_confirmed_at);
  const selectedOrder = selectedOrderId
    ? orders.find((o) => o.id === selectedOrderId || o.order_number === selectedOrderId) || null
    : null;

  const tabs: { id: AccountTab; label: string }[] = [
    { id: "overview", label: "Overview" },
    { id: "orders", label: `My Orders (${orders.length})` },
    { id: "profile", label: "Personal Info" },
    { id: "addresses", label: `Addresses (${addresses.length})` },
    { id: "wishlist", label: `Wishlist (${wishlist.length})` },
    { id: "security", label: "Security" },
  ];

  return (
    <main className="py-8 md:py-14 px-4 md:px-8 lg:px-12 max-w-[1320px] mx-auto min-h-screen">
      {/* Header */}
      <div className="pb-6 mb-8 border-b border-[#713C4C]/15 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#C7797B] font-semibold block mb-1">
            Customer Account
          </span>
          <h1 className="font-display text-4xl sm:text-5xl text-[#30231F]">
            Welcome, <span className="italic text-[#713C4C]">{displayFirstName}.</span>
          </h1>
        </div>
        <div className="flex items-center gap-3">
          <span
            className={`px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider ${
              isVerified ? "bg-[#E9D7A8]/70 text-[#713C4C]" : "bg-[#E9BFC0]/50 text-[#30231F]"
            }`}
          >
            {isVerified ? "✓ Email Verified" : "Verification Pending"}
          </span>
          <button
            type="button"
            onClick={signOut}
            className="min-h-[40px] px-4 py-1.5 rounded-full border border-[#713C4C]/25 text-xs font-medium text-[#713C4C] hover:bg-[#713C4C] hover:text-white transition-colors"
          >
            Sign Out
          </button>
        </div>
      </div>

      {/* Mobile Horizontal Tabs */}
      <div className="lg:hidden flex gap-2 overflow-x-auto pb-4 mb-6 scrollbar-none">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => {
              onSelectOrder(null);
              onChangeTab(t.id);
            }}
            className={`shrink-0 min-h-[42px] px-4 py-2 rounded-full text-xs font-medium transition-colors ${
              activeTab === t.id
                ? "bg-[#713C4C] text-[#FFFDFC]"
                : "bg-[#FFFDFC] text-[#713C4C] border border-[#713C4C]/15"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block lg:col-span-3 rounded-3xl bg-[#FFFDFC] border border-[#E9BFC0]/45 p-4 shadow-sm space-y-1.5 sticky top-24">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                onSelectOrder(null);
                onChangeTab(t.id);
              }}
              className={`w-full text-left px-4 py-3 rounded-2xl text-sm font-medium transition-colors ${
                activeTab === t.id
                  ? "bg-[#713C4C] text-[#FFFDFC]"
                  : "text-[#713C4C] hover:bg-[#F7F1E9]"
              }`}
            >
              {t.label}
            </button>
          ))}
        </aside>

        {/* Main Content Panel */}
        <section className="lg:col-span-9 space-y-6">
          {/* OVERVIEW */}
          {activeTab === "overview" && (
            <div className="space-y-6">
              {!isVerified && user.email && (
                <div className="p-4 rounded-2xl bg-[#E9D7A8]/55 border border-[#713C4C]/20 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                  <span>Please verify {user.email} to unlock guest order linking.</span>
                  <button
                    type="button"
                    onClick={async () => {
                      const { error } = await resendVerification(user.email!);
                      onShowToast(error || "Verification email sent.");
                    }}
                    className="px-4 py-2 rounded-full bg-[#713C4C] text-white font-semibold shrink-0"
                  >
                    Resend Verification
                  </button>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="rounded-2xl bg-[#FFFDFC] border border-[#E9BFC0]/40 p-5 space-y-1">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#C7797B]">
                    Orders Placed
                  </span>
                  <p className="font-display text-3xl text-[#30231F]">{orders.length}</p>
                  <button
                    type="button"
                    onClick={() => onChangeTab("orders")}
                    className="text-xs text-[#713C4C] underline pt-1"
                  >
                    View My Orders ↗
                  </button>
                </div>
                <div className="rounded-2xl bg-[#FFFDFC] border border-[#E9BFC0]/40 p-5 space-y-1">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#C7797B]">
                    Saved Addresses
                  </span>
                  <p className="font-display text-3xl text-[#30231F]">{addresses.length}</p>
                  <button
                    type="button"
                    onClick={() => onChangeTab("addresses")}
                    className="text-xs text-[#713C4C] underline pt-1"
                  >
                    Manage Addresses ↗
                  </button>
                </div>
                <div className="rounded-2xl bg-[#FFFDFC] border border-[#E9BFC0]/40 p-5 space-y-1">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#C7797B]">
                    Member Since
                  </span>
                  <p className="font-display text-2xl text-[#30231F]">
                    {new Date(user.created_at).toLocaleDateString("en-CA", {
                      month: "short",
                      year: "numeric",
                    })}
                  </p>
                  <button
                    type="button"
                    onClick={() => onChangeTab("profile")}
                    className="text-xs text-[#713C4C] underline pt-1"
                  >
                    Edit Profile ↗
                  </button>
                </div>
              </div>

              <div className="rounded-3xl bg-[#FFFDFC] border border-[#E9BFC0]/40 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="font-display text-2xl text-[#30231F]">
                    Ordered earlier as a guest?
                  </h3>
                  <p className="text-xs text-[#705246] mt-1">
                    Once your email is verified, link any past guest orders matching{" "}
                    <span className="font-medium text-[#30231F]">{user.email}</span>.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleClaimGuestOrders}
                  className="min-h-[44px] px-6 py-2.5 rounded-full bg-[#713C4C] text-[#FFFDFC] text-xs font-semibold uppercase tracking-wider shrink-0"
                >
                  Link Guest Orders
                </button>
              </div>
            </div>
          )}

          {/* PERSONAL INFORMATION */}
          {activeTab === "profile" && (
            <form
              onSubmit={handleSaveProfile}
              className="rounded-3xl bg-[#FFFDFC] border border-[#E9BFC0]/40 p-6 sm:p-8 space-y-5 shadow-sm"
            >
              <h2 className="font-display text-3xl text-[#30231F]">Personal Information</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-semibold uppercase text-[#713C4C] mb-1">
                    First Name
                  </label>
                  <input
                    type="text"
                    autoComplete="given-name"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-[#F7F1E9]/40 border border-[#713C4C]/20 text-sm text-[#30231F] outline-none focus:border-[#713C4C]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold uppercase text-[#713C4C] mb-1">
                    Last Name
                  </label>
                  <input
                    type="text"
                    autoComplete="family-name"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-[#F7F1E9]/40 border border-[#713C4C]/20 text-sm text-[#30231F] outline-none focus:border-[#713C4C]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold uppercase text-[#713C4C] mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    value={newEmail}
                    onChange={(e) => setNewEmail(e.target.value)}
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-[#F7F1E9]/40 border border-[#713C4C]/20 text-sm text-[#30231F] outline-none focus:border-[#713C4C]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold uppercase text-[#713C4C] mb-1">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="(905) 555-0199"
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-[#F7F1E9]/40 border border-[#713C4C]/20 text-sm text-[#30231F] outline-none focus:border-[#713C4C]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold uppercase text-[#713C4C] mb-1">
                    Birthday (Optional)
                  </label>
                  <input
                    type="date"
                    autoComplete="bday"
                    value={birthday}
                    onChange={(e) => setBirthday(e.target.value)}
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-[#F7F1E9]/40 border border-[#713C4C]/20 text-sm text-[#30231F] outline-none focus:border-[#713C4C]"
                  />
                </div>
              </div>
              <button
                type="submit"
                disabled={savingProfile}
                className="min-h-[44px] px-8 py-3 rounded-full bg-[#713C4C] hover:bg-[#30231F] text-[#FFFDFC] text-xs font-semibold uppercase tracking-wider transition-colors"
              >
                {savingProfile ? "Saving..." : "Save Profile Changes"}
              </button>
            </form>
          )}

          {/* SAVED ADDRESSES */}
          {activeTab === "addresses" && (
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-3xl text-[#30231F]">Saved Addresses</h2>
                <button
                  type="button"
                  onClick={() => {
                    setEditingAddrId(null);
                    setAddrForm({
                      full_name: `${firstName} ${lastName}`.trim(),
                      phone,
                      address_line_1: "",
                      address_line_2: "",
                      city: "",
                      province: "Ontario",
                      postal_code: "",
                      country: "Canada",
                      is_default_shipping: addresses.length === 0,
                      is_default_billing: addresses.length === 0,
                    });
                    setShowAddrForm(true);
                  }}
                  className="min-h-[44px] px-5 py-2.5 rounded-full bg-[#713C4C] text-[#FFFDFC] text-xs font-semibold uppercase tracking-wider"
                >
                  + Add Address
                </button>
              </div>

              {showAddrForm && (
                <form
                  onSubmit={handleSaveAddress}
                  className="rounded-3xl bg-[#FFFDFC] border border-[#E9BFC0]/50 p-6 space-y-4 shadow-md"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-semibold uppercase text-[#713C4C] mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        autoComplete="name"
                        value={addrForm.full_name}
                        onChange={(e) => setAddrForm({ ...addrForm, full_name: e.target.value })}
                        className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-[#F7F1E9]/40 border border-[#713C4C]/20 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold uppercase text-[#713C4C] mb-1">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        value={addrForm.phone}
                        onChange={(e) => setAddrForm({ ...addrForm, phone: e.target.value })}
                        className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-[#F7F1E9]/40 border border-[#713C4C]/20 text-sm"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-[11px] font-semibold uppercase text-[#713C4C] mb-1">
                        Address Line 1 *
                      </label>
                      <input
                        type="text"
                        required
                        autoComplete="address-line1"
                        value={addrForm.address_line_1}
                        onChange={(e) =>
                          setAddrForm({ ...addrForm, address_line_1: e.target.value })
                        }
                        className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-[#F7F1E9]/40 border border-[#713C4C]/20 text-sm"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-[11px] font-semibold uppercase text-[#713C4C] mb-1">
                        Address Line 2 (Optional)
                      </label>
                      <input
                        type="text"
                        autoComplete="address-line2"
                        value={addrForm.address_line_2}
                        onChange={(e) =>
                          setAddrForm({ ...addrForm, address_line_2: e.target.value })
                        }
                        className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-[#F7F1E9]/40 border border-[#713C4C]/20 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold uppercase text-[#713C4C] mb-1">
                        City *
                      </label>
                      <input
                        type="text"
                        required
                        autoComplete="address-level2"
                        value={addrForm.city}
                        onChange={(e) => setAddrForm({ ...addrForm, city: e.target.value })}
                        className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-[#F7F1E9]/40 border border-[#713C4C]/20 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold uppercase text-[#713C4C] mb-1">
                        Province *
                      </label>
                      <select
                        value={addrForm.province}
                        onChange={(e) => setAddrForm({ ...addrForm, province: e.target.value })}
                        className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-[#F7F1E9]/40 border border-[#713C4C]/20 text-sm"
                      >
                        {CANADIAN_PROVINCES.map((p) => (
                          <option key={p} value={p}>
                            {p}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold uppercase text-[#713C4C] mb-1">
                        Postal Code *
                      </label>
                      <input
                        type="text"
                        required
                        autoComplete="postal-code"
                        value={addrForm.postal_code}
                        onChange={(e) =>
                          setAddrForm({ ...addrForm, postal_code: e.target.value.toUpperCase() })
                        }
                        placeholder="L6J 1H4"
                        className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-[#F7F1E9]/40 border border-[#713C4C]/20 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold uppercase text-[#713C4C] mb-1">
                        Country
                      </label>
                      <input
                        type="text"
                        autoComplete="country-name"
                        value={addrForm.country}
                        onChange={(e) => setAddrForm({ ...addrForm, country: e.target.value })}
                        className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-[#F7F1E9]/40 border border-[#713C4C]/20 text-sm"
                      />
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-5 pt-1 text-xs text-[#30231F]">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={addrForm.is_default_shipping}
                        onChange={(e) =>
                          setAddrForm({ ...addrForm, is_default_shipping: e.target.checked })
                        }
                        className="w-4 h-4 accent-[#713C4C]"
                      />
                      Default shipping address
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={addrForm.is_default_billing}
                        onChange={(e) =>
                          setAddrForm({ ...addrForm, is_default_billing: e.target.checked })
                        }
                        className="w-4 h-4 accent-[#713C4C]"
                      />
                      Default billing address
                    </label>
                  </div>
                  <div className="flex gap-3 pt-2">
                    <button
                      type="submit"
                      className="min-h-[44px] px-6 py-2.5 rounded-full bg-[#713C4C] text-[#FFFDFC] text-xs font-semibold uppercase"
                    >
                      Save Address
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowAddrForm(false)}
                      className="min-h-[44px] px-6 py-2.5 rounded-full border border-[#713C4C]/25 text-xs text-[#713C4C]"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}

              {addrLoading ? (
                <p className="text-xs text-[#705246]">Loading addresses...</p>
              ) : addresses.length === 0 ? (
                <div className="rounded-3xl bg-[#FFFDFC] border border-[#E9BFC0]/40 p-10 text-center text-sm text-[#705246]">
                  No saved addresses yet. Add one for faster bespoke checkout.
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {addresses.map((addr) => (
                    <div
                      key={addr.id}
                      className="rounded-2xl bg-[#FFFDFC] border border-[#E9BFC0]/45 p-5 flex flex-col justify-between gap-4"
                    >
                      <div className="space-y-1 text-xs text-[#705246]">
                        <div className="flex flex-wrap gap-1.5 mb-2">
                          {addr.is_default_shipping && (
                            <span className="px-2.5 py-0.5 rounded-full bg-[#713C4C] text-white text-[9px] font-mono uppercase">
                              Default Shipping
                            </span>
                          )}
                          {addr.is_default_billing && (
                            <span className="px-2.5 py-0.5 rounded-full bg-[#E9D7A8] text-[#30231F] text-[9px] font-mono uppercase">
                              Default Billing
                            </span>
                          )}
                        </div>
                        <p className="font-display text-xl text-[#30231F]">{addr.full_name}</p>
                        <p>{addr.address_line_1}</p>
                        {addr.address_line_2 && <p>{addr.address_line_2}</p>}
                        <p>
                          {addr.city}, {addr.province} {addr.postal_code}
                        </p>
                        <p>{addr.country}</p>
                        {addr.phone && <p className="pt-1 font-mono">{addr.phone}</p>}
                      </div>
                      <div className="flex flex-wrap gap-3 pt-3 border-t border-[#713C4C]/10 text-xs">
                        <button
                          type="button"
                          onClick={() => {
                            setEditingAddrId(addr.id);
                            setAddrForm({
                              full_name: addr.full_name,
                              phone: addr.phone || "",
                              address_line_1: addr.address_line_1,
                              address_line_2: addr.address_line_2 || "",
                              city: addr.city,
                              province: addr.province,
                              postal_code: addr.postal_code,
                              country: addr.country,
                              is_default_shipping: addr.is_default_shipping,
                              is_default_billing: addr.is_default_billing,
                            });
                            setShowAddrForm(true);
                          }}
                          className="text-[#713C4C] underline font-medium"
                        >
                          Edit
                        </button>
                        {!addr.is_default_shipping && (
                          <button
                            type="button"
                            onClick={() => handleSetDefaultAddress(addr.id, "shipping")}
                            className="text-[#705246] hover:text-[#713C4C] underline"
                          >
                            Set Shipping
                          </button>
                        )}
                        {!addr.is_default_billing && (
                          <button
                            type="button"
                            onClick={() => handleSetDefaultAddress(addr.id, "billing")}
                            className="text-[#705246] hover:text-[#713C4C] underline"
                          >
                            Set Billing
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => handleDeleteAddress(addr.id)}
                          className="text-[#C7797B] underline ml-auto"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* MY ORDERS & ORDER DETAIL */}
          {activeTab === "orders" && (
            <div className="space-y-5">
              {selectedOrder ? (
                <div className="rounded-3xl bg-[#FFFDFC] border border-[#E9BFC0]/45 p-6 sm:p-8 space-y-6">
                  <button
                    type="button"
                    onClick={() => onSelectOrder(null)}
                    className="text-xs font-mono uppercase tracking-wider text-[#713C4C] underline"
                  >
                    ← Back to My Orders
                  </button>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#713C4C]/10">
                    <div>
                      <span className="font-mono text-xs text-[#C7797B]">
                        {selectedOrder.order_number}
                      </span>
                      <h2 className="font-display text-3xl text-[#30231F]">Order Details</h2>
                      <p className="text-xs text-[#705246]">
                        Placed {new Date(selectedOrder.created_at).toLocaleDateString("en-CA")}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${STATUS_BADGE[selectedOrder.status]}`}
                      >
                        {selectedOrder.status}
                      </span>
                      <span className="px-3 py-1 rounded-full bg-[#F7F1E9] text-[#713C4C] text-xs font-mono">
                        Payment: {selectedOrder.payment_status}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {(selectedOrder.order_items || []).map((item) => (
                      <div
                        key={item.id}
                        className="p-4 rounded-2xl bg-[#F7F1E9]/60 border border-[#713C4C]/10 flex gap-4 items-center"
                      >
                        <img
                          src={item.product_image}
                          alt={item.product_name}
                          className="w-16 h-20 object-cover rounded-xl shrink-0"
                        />
                        <div className="flex-1 min-w-0 text-xs">
                          <h4 className="font-display text-lg text-[#30231F]">
                            {item.product_name}
                          </h4>
                          <p className="text-[#705246]">
                            Qty: {item.quantity} · {item.price_estimate}
                          </p>
                          {item.personalization && (
                            <p className="italic text-[#713C4C] mt-1">
                              "{item.personalization}" ({item.font_preference})
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#713C4C]/10 text-xs text-[#705246]">
                    <div>
                      <span className="font-mono uppercase text-[10px] text-[#C7797B] block mb-1">
                        Shipping Destination
                      </span>
                      <p className="font-medium text-[#30231F]">{selectedOrder.customer_name}</p>
                      <p>{selectedOrder.shipping_address?.address}</p>
                      <p>
                        {selectedOrder.shipping_address?.city},{" "}
                        {selectedOrder.shipping_address?.province}{" "}
                        {selectedOrder.shipping_address?.postalCode}
                      </p>
                    </div>
                    <div className="sm:text-right space-y-1">
                      <span className="font-mono uppercase text-[10px] text-[#C7797B] block mb-1">
                        Order Summary
                      </span>
                      <p className="font-display text-2xl text-[#30231F]">
                        ${Number(selectedOrder.subtotal_cad).toFixed(2)} CAD
                      </p>
                      {selectedOrder.tracking_url && (
                        <a
                          href={selectedOrder.tracking_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-block text-[#713C4C] underline font-semibold pt-1"
                        >
                          Track Shipment ↗
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ) : (
                <>
                  <h2 className="font-display text-3xl text-[#30231F]">My Orders</h2>
                  {ordersLoading ? (
                    <p className="text-xs text-[#705246]">Loading your orders...</p>
                  ) : ordersError ? (
                    <div className="p-4 rounded-2xl bg-[#713C4C]/10 text-xs text-[#713C4C]">
                      {ordersError}
                    </div>
                  ) : orders.length === 0 ? (
                    <div className="rounded-3xl bg-[#FFFDFC] border border-[#E9BFC0]/40 p-10 text-center space-y-4">
                      <p className="font-display text-2xl text-[#30231F]">No orders yet.</p>
                      <p className="text-xs text-[#705246]">
                        When you submit an order while signed in, it will appear right here.
                      </p>
                      <button
                        type="button"
                        onClick={onNavigateShop}
                        className="min-h-[44px] px-7 py-3 rounded-full bg-[#713C4C] text-[#FFFDFC] text-xs font-semibold uppercase tracking-wider"
                      >
                        Explore Collections ↗
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {orders.map((ord) => (
                        <div
                          key={ord.id}
                          className="rounded-2xl bg-[#FFFDFC] border border-[#E9BFC0]/45 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                        >
                          <div className="space-y-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="font-mono text-xs font-bold text-[#713C4C]">
                                {ord.order_number}
                              </span>
                              <span
                                className={`px-2.5 py-0.5 rounded-full text-[10px] font-medium ${STATUS_BADGE[ord.status]}`}
                              >
                                {ord.status}
                              </span>
                            </div>
                            <p className="text-xs text-[#705246]">
                              {new Date(ord.created_at).toLocaleDateString("en-CA")} ·{" "}
                              {ord.shipping_address?.city || "Canada"} · $
                              {Number(ord.subtotal_cad).toFixed(2)} CAD
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => onSelectOrder(ord.id)}
                            className="min-h-[42px] px-5 py-2 rounded-full border border-[#713C4C]/30 text-xs font-semibold text-[#713C4C] hover:bg-[#713C4C] hover:text-white transition-colors self-start sm:self-center"
                          >
                            View Details ↗
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </>
              )}
            </div>
          )}

          {/* WISHLIST */}
          {activeTab === "wishlist" && (
            <div className="space-y-5">
              <h2 className="font-display text-3xl text-[#30231F]">Saved Wishlist</h2>
              {wishlist.length === 0 ? (
                <div className="rounded-3xl bg-[#FFFDFC] border border-[#E9BFC0]/40 p-10 text-center space-y-4">
                  <p className="font-display text-2xl text-[#30231F]">Your wishlist is empty.</p>
                  <button
                    type="button"
                    onClick={onNavigateShop}
                    className="min-h-[44px] px-7 py-3 rounded-full bg-[#713C4C] text-[#FFFDFC] text-xs font-semibold uppercase"
                  >
                    Browse Gifts ↗
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  {wishlist.map((p) => {
                    const matched = PRODUCTS_DATA.find((item) => item.id === p.id) || p;
                    return (
                      <div
                        key={matched.id}
                        className="rounded-2xl bg-[#FFFDFC] border border-[#E9BFC0]/40 p-4 flex flex-col justify-between gap-3"
                      >
                        <div
                          onClick={() => onQuickViewProduct(matched)}
                          className="cursor-pointer space-y-2"
                        >
                          <img
                            src={matched.image}
                            alt={matched.name}
                            className="w-full aspect-[4/5] object-cover rounded-xl"
                          />
                          <h4 className="font-display text-lg text-[#30231F] leading-snug">
                            {matched.name}
                          </h4>
                          <p className="text-xs text-[#C7797B]">{matched.priceEstimate}</p>
                        </div>
                        <div className="flex gap-2 pt-2 border-t border-[#713C4C]/10">
                          <button
                            type="button"
                            onClick={() => onMoveWishlistToBag(matched)}
                            className="flex-1 min-h-[40px] rounded-full bg-[#713C4C] text-white text-xs font-semibold"
                          >
                            Add to Bag
                          </button>
                          <button
                            type="button"
                            onClick={() => onToggleWishlist(matched)}
                            className="min-h-[40px] px-3 rounded-full border border-[#713C4C]/25 text-xs text-[#713C4C]"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* ACCOUNT SECURITY */}
          {activeTab === "security" && (
            <div className="space-y-6">
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  if (newPassword.length < 8) {
                    onShowToast("Password must be at least 8 characters.");
                    return;
                  }
                  if (newPassword !== confirmNewPassword) {
                    onShowToast("Passwords do not match.");
                    return;
                  }
                  const { error } = await updatePassword(newPassword);
                  if (error) onShowToast(error);
                  else {
                    setNewPassword("");
                    setConfirmNewPassword("");
                    onShowToast("Password updated successfully ✧");
                  }
                }}
                className="rounded-3xl bg-[#FFFDFC] border border-[#E9BFC0]/40 p-6 sm:p-8 space-y-4"
              >
                <h2 className="font-display text-3xl text-[#30231F]">Change Password</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="password"
                    autoComplete="new-password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="New password (min 8 chars)"
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-[#F7F1E9]/40 border border-[#713C4C]/20 text-sm"
                  />
                  <input
                    type="password"
                    autoComplete="new-password"
                    value={confirmNewPassword}
                    onChange={(e) => setConfirmNewPassword(e.target.value)}
                    placeholder="Confirm new password"
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-[#F7F1E9]/40 border border-[#713C4C]/20 text-sm"
                  />
                </div>
                <button
                  type="submit"
                  className="min-h-[44px] px-7 py-2.5 rounded-full bg-[#713C4C] text-[#FFFDFC] text-xs font-semibold uppercase tracking-wider"
                >
                  Update Password
                </button>
              </form>

              <div className="rounded-3xl bg-[#FFFDFC] border border-[#E9BFC0]/40 p-6 sm:p-8 space-y-4">
                <h3 className="font-display text-2xl text-[#30231F]">
                  Sessions & Account Deletion
                </h3>
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={async () => {
                      const { error } = await signOutOtherSessions();
                      onShowToast(error || "Signed out of all other devices.");
                    }}
                    className="min-h-[44px] px-5 py-2.5 rounded-full border border-[#713C4C]/30 text-xs font-semibold text-[#713C4C]"
                  >
                    Sign Out Other Devices
                  </button>
                  <button
                    type="button"
                    onClick={signOut}
                    className="min-h-[44px] px-5 py-2.5 rounded-full border border-[#713C4C]/30 text-xs font-semibold text-[#713C4C]"
                  >
                    Sign Out Here
                  </button>
                </div>

                <div className="pt-4 border-t border-[#713C4C]/10 space-y-3">
                  {profile?.deletion_requested_at ? (
                    <p className="text-xs text-[#713C4C] font-medium">
                      Account deletion requested on{" "}
                      {new Date(profile.deletion_requested_at).toLocaleDateString("en-CA")}.
                    </p>
                  ) : confirmDelete ? (
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="text-xs text-[#705246]">
                        Confirm permanent account deletion request?
                      </span>
                      <button
                        type="button"
                        onClick={async () => {
                          const { error } = await requestAccountDeletion();
                          onShowToast(
                            error || "Deletion request recorded. Signing out is recommended.",
                          );
                          setConfirmDelete(false);
                        }}
                        className="min-h-[40px] px-4 py-2 rounded-full bg-[#713C4C] text-white text-xs font-semibold"
                      >
                        Yes, Request Deletion
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDelete(false)}
                        className="text-xs text-[#705246] underline"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmDelete(true)}
                      className="text-xs text-[#C7797B] underline"
                    >
                      Request Account Deletion
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
