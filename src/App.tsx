import { useState, useEffect, useCallback, useRef, lazy, Suspense } from "react";
import { useLenis, getLenis } from "./utils/lenis";
import type { RouteView } from "./utils/motion";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { BrandStatement } from "./components/BrandStatement";
import { CollectionDiscovery } from "./components/CollectionDiscovery";
import { GiftFinder } from "./components/GiftFinder";
import { FeaturedCollection } from "./components/FeaturedCollection";
import { PersonalTouch } from "./components/PersonalTouch";
import { EditorialGallery } from "./components/EditorialGallery";
import { ShopByOccasion } from "./components/ShopByOccasion";
import { OurStorySection } from "./components/OurStorySection";
import { CustomOrdersSection } from "./components/CustomOrdersSection";
import { SocialGallery } from "./components/SocialGallery";
import { Footer } from "./components/Footer";

// Modals, Drawers & Signature Delight Interactions
import { ProductModal } from "./components/ProductModal";
import { CartDrawer } from "./components/CartDrawer";
import { WishlistDrawer } from "./components/WishlistDrawer";
import { SearchModal } from "./components/SearchModal";
import { PolicyModal } from "./components/PolicyModal";
import { Toast } from "./components/Toast";
import { WNABloomFollower } from "./components/WNABloomFollower";
import { PageTransitionOverlay, type TransitionConfig } from "./components/PageTransitionOverlay";
import { ImageLightbox, type LightboxImage } from "./components/ImageLightbox";

// Lazy-loaded heavy modals, overlays & secondary routes for faster initial load
const CheckoutModal = lazy(() =>
  import("./components/CheckoutModal").then((m) => ({ default: m.CheckoutModal })),
);
const AtelierInkStamp = lazy(() =>
  import("./components/AtelierInkStamp").then((m) => ({ default: m.AtelierInkStamp })),
);
const WaxSealStamp = lazy(() =>
  import("./components/WaxSealStamp").then((m) => ({ default: m.WaxSealStamp })),
);
const GiftUnwrapExperience = lazy(() =>
  import("./components/GiftUnwrapExperience").then((m) => ({ default: m.GiftUnwrapExperience })),
);
const ShopPage = lazy(() => import("./components/ShopPage").then((m) => ({ default: m.ShopPage })));
const StoryPage = lazy(() =>
  import("./components/StoryPage").then((m) => ({ default: m.StoryPage })),
);
const CustomOrderPage = lazy(() =>
  import("./components/CustomOrderPage").then((m) => ({ default: m.CustomOrderPage })),
);
const ContactPage = lazy(() =>
  import("./components/ContactPage").then((m) => ({ default: m.ContactPage })),
);
const FaqPage = lazy(() => import("./components/FaqPage").then((m) => ({ default: m.FaqPage })));
const AccountPage = lazy(() =>
  import("./components/AccountPage").then((m) => ({ default: m.AccountPage })),
);
const AuthModal = lazy(() =>
  import("./components/AuthModal").then((m) => ({ default: m.AuthModal })),
);
import type { AuthMode } from "./components/AuthModal";
import { useAuth } from "./context/AuthContext";
import { supabase } from "./lib/supabase";

import type { AccountTab, Product, BagItem, CollectionName, OccasionName } from "./types";
import { PRODUCTS_DATA, COLLECTIONS_LIST } from "./data/mockData";

function slugifyCollection(name: string): string {
  return name
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function parseRouteFromLocation(): {
  view: RouteView;
  category: CollectionName | "All collections";
  accountTab?: AccountTab;
  orderId?: string | null;
} {
  if (typeof window === "undefined") return { view: "home", category: "All collections" };
  const path = window.location.pathname.toLowerCase().replace(/\/+$/, "") || "/";
  if (path === "/shop") return { view: "shop", category: "All collections" };
  if (path.startsWith("/collection/")) {
    const slug = path.replace("/collection/", "");
    const match = COLLECTIONS_LIST.find((c) => slugifyCollection(c) === slug);
    return { view: "shop", category: match || "All collections" };
  }
  if (path === "/story" || path === "/about") return { view: "story", category: "All collections" };
  if (path === "/custom" || path === "/custom-orders")
    return { view: "custom", category: "All collections" };
  if (path === "/contact") return { view: "contact", category: "All collections" };
  if (path === "/faq" || path === "/faqs") return { view: "faq", category: "All collections" };
  if (path === "/account")
    return { view: "account", category: "All collections", accountTab: "overview", orderId: null };
  if (path === "/account/orders")
    return { view: "account", category: "All collections", accountTab: "orders", orderId: null };
  if (path.startsWith("/account/orders/")) {
    const id = window.location.pathname.split("/account/orders/")[1]?.replace(/\/+$/, "") || null;
    return { view: "account", category: "All collections", accountTab: "orders", orderId: id };
  }
  return { view: "home", category: "All collections" };
}

function buildPathForRoute(
  view: RouteView,
  category: CollectionName | "All collections",
  accountTab?: AccountTab,
  orderId?: string | null,
): string {
  if (view === "shop") {
    return category !== "All collections" ? `/collection/${slugifyCollection(category)}` : "/shop";
  }
  if (view === "story") return "/story";
  if (view === "custom") return "/custom";
  if (view === "contact") return "/contact";
  if (view === "faq") return "/faq";
  if (view === "account") {
    if (accountTab === "orders") {
      return orderId ? `/account/orders/${orderId}` : "/account/orders";
    }
    return "/account";
  }
  return "/";
}

export default function App() {
  // Initialize smooth scroll with GSAP integration
  useLenis();
  const { user, passwordRecoveryMode, clearPasswordRecoveryMode } = useAuth();

  // Navigation state initialized from URL for direct route loading
  const initialRoute = parseRouteFromLocation();
  const [currentView, setCurrentView] = useState<RouteView>(initialRoute.view);
  const [activeCategory, setActiveCategory] = useState<CollectionName | "All collections">(
    initialRoute.category,
  );
  const [accountTab, setAccountTab] = useState<AccountTab>(initialRoute.accountTab || "overview");
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(
    initialRoute.orderId || null,
  );
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<AuthMode>("signin");
  const [authPrefillEmail, setAuthPrefillEmail] = useState("");
  const [transitionConfig, setTransitionConfig] = useState<TransitionConfig | null>(null);
  const pendingRouteRef = useRef<{
    view: RouteView;
    category: CollectionName | "All collections";
  } | null>(null);

  // Modals, Drawers & Lightbox state
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [lightboxImage, setLightboxImage] = useState<LightboxImage | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [activePolicy, setActivePolicy] = useState<string | null>(null);

  // Signature WNA Bloom Follower state (independent botanical trigger)
  const [isBloomActive, setIsBloomActive] = useState(false);
  const [bloomOrigin, setBloomOrigin] = useState<{ x: number; y: number } | null>(null);

  // Stamp A: Full-screen Atelier Ink Impression state
  const [isInkStampActive, setIsInkStampActive] = useState(false);
  const [inkStampOrigin, setInkStampOrigin] = useState<{ x: number; y: number } | null>(null);

  // Stamp B: Tactile Gold Wax Seal state
  const [isWaxSealActive, setIsWaxSealActive] = useState(false);
  const [waxSealOrigin, setWaxSealOrigin] = useState<{ x: number; y: number } | null>(null);

  // Signature Gift Unwrapping Experience state
  const [isGiftUnwrapActive, setIsGiftUnwrapActive] = useState(false);
  const [giftUnwrapOrigin, setGiftUnwrapOrigin] = useState<{ x: number; y: number } | null>(null);
  const giftTriggerRef = useRef<HTMLButtonElement | null>(null);

  // Bag bounce pulse state
  const [cartBounced, setCartBounced] = useState(false);

  // Toast notification state
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [toastAction, setToastAction] = useState<{ label: string; onClick: () => void } | null>(
    null,
  );

  const showToast = (msg: string, action?: { label: string; onClick: () => void }) => {
    setToastMessage(msg);
    setToastAction(action || null);
    setTimeout(() => {
      setToastMessage(null);
      setToastAction(null);
    }, 3800);
  };

  // Persistent Shopping Bag
  const [bag, setBag] = useState<BagItem[]>(() => {
    try {
      const saved = localStorage.getItem("wna-bag");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("wna-bag", JSON.stringify(bag));
    } catch {
      // safe fallback
    }
  }, [bag]);

  // Persistent Wishlist
  const [wishlist, setWishlist] = useState<Product[]>(() => {
    try {
      const saved = localStorage.getItem("wna-wishlist");
      if (saved) {
        const ids: number[] = JSON.parse(saved);
        return PRODUCTS_DATA.filter((p) => ids.includes(p.id));
      }
      return [PRODUCTS_DATA[0]]; // default 1 sample
    } catch {
      return [PRODUCTS_DATA[0]];
    }
  });

  useEffect(() => {
    try {
      const ids = wishlist.map((p) => p.id);
      localStorage.setItem("wna-wishlist", JSON.stringify(ids));
    } catch {
      // safe fallback
    }
  }, [wishlist]);

  // Open password reset modal automatically when returning from recovery link
  useEffect(() => {
    if (passwordRecoveryMode) {
      setAuthModalMode("reset");
      setIsAuthModalOpen(true);
    }
  }, [passwordRecoveryMode]);

  // Sync & merge wishlist with Supabase when authenticated
  useEffect(() => {
    if (!supabase || !user) return;
    const sb = supabase;
    let active = true;

    (async () => {
      const { data } = await sb
        .from("customer_wishlist_items")
        .select("product_id")
        .eq("user_id", user.id);

      if (!active || !data) return;
      const remoteIds = data.map((r: { product_id: number }) => r.product_id);
      const localIds = wishlist.map((p) => p.id);
      const mergedIds = Array.from(new Set([...remoteIds, ...localIds]));

      const toInsert = localIds.filter((id) => !remoteIds.includes(id));
      if (toInsert.length > 0) {
        await sb.from("customer_wishlist_items").upsert(
          toInsert.map((product_id) => ({ user_id: user.id, product_id })),
          { onConflict: "user_id,product_id" },
        );
      }
      setWishlist(PRODUCTS_DATA.filter((p) => mergedIds.includes(p.id)));
    })();

    return () => {
      active = false;
    };
  }, [user?.id]);

  // Sync browser back/forward navigation
  useEffect(() => {
    const handlePopState = () => {
      const next = parseRouteFromLocation();
      setCurrentView(next.view);
      setActiveCategory(next.category);
      if (next.accountTab) setAccountTab(next.accountTab);
      setSelectedOrderId(next.orderId || null);
      window.scrollTo({ top: 0, behavior: "auto" });
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  // Navigation handlers with editorial page transitions & history push
  const handleNavigate = useCallback(
    (view: string, category: CollectionName | "All collections" = "All collections") => {
      const nextView = (view as RouteView) || "home";
      const nextUrl = buildPathForRoute(nextView, category);
      if (window.location.pathname !== nextUrl) {
        window.history.pushState({ view: nextView, category }, "", nextUrl);
      }

      if (nextView === currentView && category === activeCategory) {
        getLenis()?.scrollTo(0, { immediate: false }) ??
          window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      pendingRouteRef.current = { view: nextView, category };
      setTransitionConfig({
        id: Date.now(),
        view: nextView,
        categoryLabel: category !== "All collections" ? category : undefined,
      });
    },
    [currentView, activeCategory],
  );

  const handleTransitionMidpoint = useCallback(() => {
    if (pendingRouteRef.current) {
      setCurrentView(pendingRouteRef.current.view);
      setActiveCategory(pendingRouteRef.current.category);
      pendingRouteRef.current = null;
    }
    getLenis()?.scrollTo(0, { immediate: true });
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  const triggerCartBounce = () => {
    setCartBounced(true);
    setTimeout(() => setCartBounced(false), 700);
  };

  // Bag handlers with line-item separation for distinct personalizations
  const handleAddToBag = (newItem: BagItem) => {
    setBag((prev) => {
      // Match item only if same product ID AND exact same personalization AND same font AND same packaging
      const existingIndex = prev.findIndex(
        (item) =>
          item.product.id === newItem.product.id &&
          item.personalization.trim().toLowerCase() ===
            newItem.personalization.trim().toLowerCase() &&
          item.fontPreference === newItem.fontPreference &&
          item.packagingNote === newItem.packagingNote,
      );

      if (existingIndex > -1) {
        // Increment quantity for identical customization
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + newItem.quantity,
        };
        return updated;
      } else {
        // Distinct personalization creates its own unique line item!
        const id =
          newItem.id ||
          `${newItem.product.id}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
        return [...prev, { ...newItem, id }];
      }
    });

    triggerCartBounce();
    showToast(`Added "${newItem.product.name}" to your preview bag ✧`, {
      label: "View Bag ↗",
      onClick: () => setIsCartOpen(true),
    });
  };

  const handleUpdateBagQuantity = (index: number, quantity: number) => {
    setBag((prev) => prev.map((item, idx) => (idx === index ? { ...item, quantity } : item)));
  };

  const handleRemoveFromBag = (index: number) => {
    setBag((prev) => prev.filter((_, idx) => idx !== index));
    showToast("Removed item from your preview bag.");
  };

  // Wishlist handlers (persisted locally + synced to Supabase when signed in)
  const handleToggleWishlist = (product: Product) => {
    const exists = wishlist.some((p) => p.id === product.id);
    if (exists) {
      setWishlist((prev) => prev.filter((p) => p.id !== product.id));
      if (supabase && user) {
        supabase
          .from("customer_wishlist_items")
          .delete()
          .eq("user_id", user.id)
          .eq("product_id", product.id);
      }
      showToast(`Removed "${product.name}" from your wishlist.`);
    } else {
      setWishlist((prev) => [...prev, product]);
      if (supabase && user) {
        supabase
          .from("customer_wishlist_items")
          .upsert(
            { user_id: user.id, product_id: product.id },
            { onConflict: "user_id,product_id" },
          );
      }
      showToast(`Saved "${product.name}" to your wishlist ♡`);
    }
  };

  const handleMoveWishlistToBag = (product: Product) => {
    const defaultItem: BagItem = {
      id: `${product.id}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      product,
      quantity: 1,
      personalization: "Atelier Signature Presentation",
      fontPreference: "script",
      packagingNote: "Signature Atelier Box & Silk Bow",
    };
    handleAddToBag(defaultItem);
  };

  const handleScrollToFinder = () => {
    if (currentView !== "home") {
      setCurrentView("home");
      setTimeout(() => {
        const el = document.getElementById("gift-finder");
        el?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } else {
      const el = document.getElementById("gift-finder");
      el?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const cartCount = bag.reduce((sum, item) => sum + item.quantity, 0);
  const wishlistIds = wishlist.map((p) => p.id);

  return (
    <div className="min-h-screen bg-[#F7F1E9] text-[#713C4C] font-sans selection:bg-[#E9BFC0] selection:text-[#30231F] flex flex-col justify-between overflow-x-hidden">
      {/* Floating Signature Header */}
      <Header
        currentView={currentView}
        onNavigate={handleNavigate}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenWishlist={() => setIsWishlistOpen(true)}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenAccount={(tab = "overview") => {
          setAccountTab(tab);
          setSelectedOrderId(null);
          const nextUrl = buildPathForRoute("account", "All collections", tab, null);
          window.history.pushState({ view: "account", tab }, "", nextUrl);
          handleNavigate("account");
        }}
        onOpenAuth={(mode = "signin") => {
          setAuthModalMode(mode);
          setAuthPrefillEmail("");
          setIsAuthModalOpen(true);
        }}
        cartCount={cartCount}
        wishlistCount={wishlist.length}
        cartBounced={cartBounced}
      />

      {/* Main Views */}
      <div className="flex-1">
        {currentView === "home" ? (
          <main>
            {/* Chapter 01: The Hero with Stamp A (Ink) & Stamp B (Wax Seal) */}
            <Hero
              onExplore={() => handleNavigate("shop")}
              onFindGift={handleScrollToFinder}
              onInkStamp={(coords) => {
                setInkStampOrigin(coords);
                setIsInkStampActive(true);
              }}
              isInkStampActive={isInkStampActive}
              onWaxSeal={(coords) => {
                setWaxSealOrigin(coords);
                setIsWaxSealActive(true);
              }}
              isWaxSealActive={isWaxSealActive}
              onGiftUnwrap={(coords, triggerEl) => {
                giftTriggerRef.current = triggerEl;
                setGiftUnwrapOrigin(coords);
                setIsGiftUnwrapActive(true);
              }}
            />

            {/* Chapter 02: Brand Statement & Ribbon Marquee */}
            <BrandStatement />

            {/* Chapter 03: Collection Discovery */}
            <CollectionDiscovery
              onSelectCollection={(name) => handleNavigate("shop", name)}
              onExploreAll={() => handleNavigate("shop")}
            />

            {/* Chapter 04: Interactive Gift Finder */}
            <div id="gift-finder">
              <GiftFinder
                onQuickView={(p) => setActiveProduct(p)}
                onExploreCategory={(cat) => handleNavigate("shop", cat as any)}
              />
            </div>

            {/* Chapter 05: Featured Collection Edit */}
            <FeaturedCollection
              onQuickView={(p) => setActiveProduct(p)}
              onExploreAll={() => handleNavigate("shop")}
              wishlistIds={wishlistIds}
              onToggleWishlist={handleToggleWishlist}
            />

            {/* Chapter 06: The Personal Touch */}
            <PersonalTouch onLearnMore={() => handleNavigate("story")} />

            {/* Chapter 07: Editorial Gallery */}
            <EditorialGallery onOpenLightbox={(img) => setLightboxImage(img)} />

            {/* Chapter 08: Shop by Occasion */}
            <ShopByOccasion
              onQuickView={(p) => setActiveProduct(p)}
              onExploreOccasion={(_occ: OccasionName) => handleNavigate("shop")}
            />

            {/* Chapter 09: Our Story */}
            <OurStorySection
              onReadFullStory={() => handleNavigate("story")}
              onExploreShop={() => handleNavigate("shop")}
            />

            {/* Chapter 10: Custom Orders */}
            <CustomOrdersSection onStartCustom={() => handleNavigate("custom")} />

            {/* Chapter 11: Community Social Gallery */}
            <SocialGallery />
          </main>
        ) : (
          <Suspense
            fallback={
              <div className="min-h-[60vh] flex items-center justify-center font-mono text-xs uppercase tracking-widest text-[#713C4C]">
                Loading...
              </div>
            }
          >
            {currentView === "shop" ? (
              <ShopPage
                initialCategory={activeCategory}
                onQuickView={(p) => setActiveProduct(p)}
                wishlistIds={wishlistIds}
                onToggleWishlist={handleToggleWishlist}
                onNavigateToCustom={() => handleNavigate("custom")}
              />
            ) : currentView === "story" ? (
              <StoryPage
                onExploreShop={() => handleNavigate("shop")}
                onStartCustom={() => handleNavigate("custom")}
              />
            ) : currentView === "custom" ? (
              <CustomOrderPage />
            ) : currentView === "contact" ? (
              <ContactPage />
            ) : currentView === "faq" ? (
              <FaqPage
                onStartCustom={() => handleNavigate("custom")}
                onContact={() => handleNavigate("contact")}
              />
            ) : (
              <AccountPage
                initialTab={accountTab}
                selectedOrderId={selectedOrderId}
                onSelectOrder={(orderId) => {
                  setSelectedOrderId(orderId);
                  const nextUrl = buildPathForRoute(
                    "account",
                    "All collections",
                    "orders",
                    orderId,
                  );
                  window.history.pushState(
                    { view: "account", tab: "orders", orderId },
                    "",
                    nextUrl,
                  );
                }}
                onChangeTab={(tab) => {
                  setAccountTab(tab);
                  const nextUrl = buildPathForRoute("account", "All collections", tab, null);
                  window.history.pushState({ view: "account", tab }, "", nextUrl);
                }}
                onOpenAuth={(mode = "signin") => {
                  setAuthModalMode(mode);
                  setAuthPrefillEmail("");
                  setIsAuthModalOpen(true);
                }}
                wishlist={wishlist}
                onToggleWishlist={handleToggleWishlist}
                onMoveWishlistToBag={handleMoveWishlistToBag}
                onQuickViewProduct={(p) => setActiveProduct(p)}
                onNavigateShop={() => handleNavigate("shop")}
                onShowToast={(msg) => showToast(msg)}
              />
            )}
          </Suspense>
        )}
      </div>

      {/* Branded Footer */}
      <Footer onNavigate={handleNavigate} onOpenPolicy={(title) => setActivePolicy(title)} />

      {/* Global Interactive Modals & Drawers */}
      <ProductModal
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
        onAddToBag={handleAddToBag}
        isWishlisted={activeProduct ? wishlistIds.includes(activeProduct.id) : false}
        onToggleWishlist={handleToggleWishlist}
        onOpenLightbox={(img) => setLightboxImage(img)}
      />

      <ImageLightbox image={lightboxImage} onClose={() => setLightboxImage(null)} />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={bag}
        onUpdateQuantity={handleUpdateBagQuantity}
        onRemoveItem={handleRemoveFromBag}
        onNavigateToShop={() => {
          setIsCartOpen(false);
          handleNavigate("shop");
        }}
        onProceedToCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
      />

      <Suspense fallback={null}>
        <CheckoutModal
          isOpen={isCheckoutOpen}
          onClose={() => setIsCheckoutOpen(false)}
          items={bag}
          onOrderCompleted={() => {
            setBag([]);
            showToast("Your bespoke order reservation was submitted successfully ✧");
          }}
          onCreateAccountFromGuest={(email) => {
            setAuthPrefillEmail(email);
            setAuthModalMode("signup");
            setIsAuthModalOpen(true);
          }}
        />

        <AuthModal
          isOpen={isAuthModalOpen}
          initialMode={authModalMode}
          prefillEmail={authPrefillEmail}
          onClose={() => {
            setIsAuthModalOpen(false);
            clearPasswordRecoveryMode();
          }}
          onOpenPolicy={(title) => setActivePolicy(title)}
        />
      </Suspense>

      <WishlistDrawer
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        items={wishlist}
        onRemoveItem={handleToggleWishlist}
        onQuickView={(p) => {
          setIsWishlistOpen(false);
          setActiveProduct(p);
        }}
        onNavigateToShop={() => {
          setIsWishlistOpen(false);
          handleNavigate("shop");
        }}
        onMoveToBag={handleMoveWishlistToBag}
      />

      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectProduct={(p) => {
          setIsSearchOpen(false);
          setActiveProduct(p);
        }}
        onSelectCategory={(cat) => {
          setIsSearchOpen(false);
          handleNavigate("shop", cat);
        }}
      />

      <PolicyModal title={activePolicy} onClose={() => setActivePolicy(null)} />

      <Toast
        message={toastMessage || ""}
        isVisible={!!toastMessage}
        actionLabel={toastAction?.label}
        onAction={toastAction?.onClick}
        onDismiss={() => setToastMessage(null)}
      />

      {/* Independent Botanical Bloom Trigger (Touch-friendly bottom-right, clear of Hero metadata) */}
      <button
        type="button"
        onClick={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          setBloomOrigin({
            x: rect.left + rect.width / 2,
            y: rect.top + rect.height / 2,
          });
          setIsBloomActive((prev) => !prev);
        }}
        aria-label={isBloomActive ? "Dismiss WNA botanical flower" : "Summon WNA botanical flower"}
        title={isBloomActive ? "Fold flower away ✿" : "Summon the WNA Bloom ✿"}
        className={`flex fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 items-center justify-center gap-2 w-11 h-11 sm:w-auto sm:h-auto sm:px-3.5 sm:py-2.5 rounded-full border transition-all duration-300 shadow-lg backdrop-blur-md cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#713C4C] ${
          isBloomActive
            ? "bg-[#713C4C] text-[#FFFDFC] border-[#E9BFC0] scale-105 shadow-[0_8px_24px_rgba(113,60,76,0.35)]"
            : "bg-[#FFFDFC]/90 text-[#713C4C] border-[#E9BFC0]/70 hover:bg-[#F7F1E9] hover:scale-105"
        }`}
      >
        <span
          className={`text-base leading-none transition-transform duration-500 ${
            isBloomActive ? "rotate-90 text-[#E9D7A8]" : "text-[#C7797B]"
          }`}
        >
          ✿
        </span>
        <span className="hidden sm:inline font-mono text-[10px] uppercase tracking-[0.18em] font-medium">
          {isBloomActive ? "Bloom Active" : "WNA Bloom"}
        </span>
      </button>

      <Suspense fallback={null}>
        {/* Stamp A: Full-screen Atelier Ink Impression */}
        <AtelierInkStamp
          isActive={isInkStampActive}
          originPos={inkStampOrigin}
          onComplete={() => setIsInkStampActive(false)}
        />

        {/* Stamp B: Tactile Gold Wax Seal */}
        <WaxSealStamp
          isActive={isWaxSealActive}
          originPos={waxSealOrigin}
          onDismiss={() => setIsWaxSealActive(false)}
        />

        {/* Signature Gift Unwrapping Experience */}
        <GiftUnwrapExperience
          isActive={isGiftUnwrapActive}
          originPos={giftUnwrapOrigin}
          triggerRef={giftTriggerRef}
          onClose={() => setIsGiftUnwrapActive(false)}
          onExploreCollection={() => {
            setIsGiftUnwrapActive(false);
            handleNavigate("shop");
          }}
        />
      </Suspense>

      {/* Signature Delight: The WNA Botanical Bloom Cursor Companion */}
      <WNABloomFollower
        isActive={isBloomActive}
        originPos={bloomOrigin}
        onClose={() => setIsBloomActive(false)}
      />

      {/* Editorial Route Transition Overlay */}
      <PageTransitionOverlay
        transition={transitionConfig}
        onMidpoint={handleTransitionMidpoint}
        onComplete={() => setTransitionConfig(null)}
      />
    </div>
  );
}
