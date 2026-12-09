import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";

export type AuthMode = "signin" | "signup" | "forgot" | "reset";

interface AuthModalProps {
  isOpen: boolean;
  initialMode?: AuthMode;
  prefillEmail?: string;
  onClose: () => void;
  onSuccess?: () => void;
  onOpenPolicy?: (title: string) => void;
}

export function AuthModal({
  isOpen,
  initialMode = "signin",
  prefillEmail = "",
  onClose,
  onSuccess,
  onOpenPolicy,
}: AuthModalProps) {
  const {
    isSupabaseConfigured,
    signIn,
    signUp,
    sendPasswordReset,
    updatePassword,
    resendVerification,
  } = useAuth();

  const [mode, setMode] = useState<AuthMode>(initialMode);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState(prefillEmail);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [infoMsg, setInfoMsg] = useState<string | null>(null);
  const [needsVerificationEmail, setNeedsVerificationEmail] = useState<string | null>(null);

  useEffect(() => {
    setMode(initialMode);
    if (prefillEmail) setEmail(prefillEmail);
    setErrorMsg(null);
    setInfoMsg(null);
  }, [initialMode, prefillEmail, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", handleKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setInfoMsg(null);

    if (!isSupabaseConfigured) {
      setErrorMsg(
        "Supabase Auth is not configured yet. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to .env.local to enable customer accounts.",
      );
      return;
    }

    if (mode === "signin") {
      if (!email.trim() || !password) {
        setErrorMsg("Please enter your email and password.");
        return;
      }
      setSubmitting(true);
      const { error } = await signIn(email, password);
      setSubmitting(false);
      if (error) {
        setErrorMsg(error);
      } else {
        onSuccess?.();
        onClose();
      }
      return;
    }

    if (mode === "signup") {
      if (!fullName.trim()) {
        setErrorMsg("Please enter your full name.");
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
        setErrorMsg("Please enter a valid email address.");
        return;
      }
      if (password.length < 8) {
        setErrorMsg("Password must be at least 8 characters long.");
        return;
      }
      if (password !== confirmPassword) {
        setErrorMsg("Passwords do not match.");
        return;
      }
      if (!acceptedTerms) {
        setErrorMsg("Please accept the Terms & Privacy Policy to create your account.");
        return;
      }
      setSubmitting(true);
      const { error, needsVerification } = await signUp({ fullName, email, password });
      setSubmitting(false);
      if (error) {
        setErrorMsg(error);
      } else if (needsVerification) {
        setNeedsVerificationEmail(email.trim());
        setInfoMsg(
          "Your account was created! Please check your inbox and verify your email address before signing in.",
        );
      } else {
        onSuccess?.();
        onClose();
      }
      return;
    }

    if (mode === "forgot") {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
        setErrorMsg("Please enter a valid email address.");
        return;
      }
      setSubmitting(true);
      const { error } = await sendPasswordReset(email);
      setSubmitting(false);
      if (error) {
        setErrorMsg(error);
      } else {
        setInfoMsg("If an account matches that email, a password recovery link has been sent.");
      }
      return;
    }

    if (mode === "reset") {
      if (password.length < 8) {
        setErrorMsg("New password must be at least 8 characters long.");
        return;
      }
      if (password !== confirmPassword) {
        setErrorMsg("Passwords do not match.");
        return;
      }
      setSubmitting(true);
      const { error } = await updatePassword(password);
      setSubmitting(false);
      if (error) {
        setErrorMsg(error);
      } else {
        setInfoMsg("Your password has been updated.");
        setTimeout(() => {
          onSuccess?.();
          onClose();
        }, 900);
      }
    }
  };

  return (
    <div
      className="fixed inset-0 z-[130] flex items-center justify-center p-4 bg-[#30231F]/65 backdrop-blur-md overflow-y-auto"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Customer Account Authentication"
        className="relative w-full max-w-md my-auto bg-[#F7F1E9] rounded-3xl shadow-2xl border border-white/70 p-6 sm:p-8 text-[#30231F]"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close authentication dialog"
          className="absolute top-4 right-4 w-11 h-11 rounded-full bg-white/85 hover:bg-white text-[#713C4C] flex items-center justify-center shadow-sm cursor-pointer"
        >
          ✕
        </button>

        <div className="mb-6 pr-10">
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#C7797B] font-semibold block mb-1">
            WNA Customer Atelier
          </span>
          <h2 className="font-display text-3xl text-[#30231F]">
            {mode === "signin" && "Welcome back."}
            {mode === "signup" && "Create your account."}
            {mode === "forgot" && "Recover password."}
            {mode === "reset" && "Set new password."}
          </h2>
        </div>

        {!isSupabaseConfigured && (
          <div className="mb-5 p-3.5 rounded-2xl bg-[#E9D7A8]/55 border border-[#713C4C]/20 text-xs text-[#30231F] leading-relaxed">
            <strong className="block font-mono text-[10px] uppercase tracking-wider text-[#713C4C] mb-1">
              Backend Setup Required
            </strong>
            Supabase credentials (<code>VITE_SUPABASE_URL</code>,{" "}
            <code>VITE_SUPABASE_ANON_KEY</code>) are not configured in this environment. Guest
            checkout and local wishlist continue to work normally.
          </div>
        )}

        {(mode === "signin" || mode === "signup") && (
          <div className="grid grid-cols-2 gap-2 p-1 rounded-full bg-white/70 border border-[#713C4C]/15 mb-5">
            <button
              type="button"
              onClick={() => {
                setMode("signin");
                setErrorMsg(null);
              }}
              className={`min-h-[40px] rounded-full text-xs font-semibold transition-colors ${
                mode === "signin"
                  ? "bg-[#713C4C] text-[#FFFDFC]"
                  : "text-[#713C4C] hover:bg-white/60"
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => {
                setMode("signup");
                setErrorMsg(null);
              }}
              className={`min-h-[40px] rounded-full text-xs font-semibold transition-colors ${
                mode === "signup"
                  ? "bg-[#713C4C] text-[#FFFDFC]"
                  : "text-[#713C4C] hover:bg-white/60"
              }`}
            >
              Create Account
            </button>
          </div>
        )}

        {errorMsg && (
          <div
            role="alert"
            className="mb-4 p-3 rounded-xl bg-[#713C4C]/10 border border-[#713C4C]/30 text-xs text-[#713C4C] font-medium"
          >
            {errorMsg}
          </div>
        )}

        {infoMsg && (
          <div className="mb-4 p-3.5 rounded-xl bg-[#FFFDFC] border border-[#C7797B]/40 text-xs text-[#30231F] space-y-2">
            <p>{infoMsg}</p>
            {needsVerificationEmail && (
              <button
                type="button"
                onClick={async () => {
                  const { error } = await resendVerification(needsVerificationEmail);
                  setInfoMsg(
                    error ? error : `Verification email re-sent to ${needsVerificationEmail}.`,
                  );
                }}
                className="text-[#713C4C] underline font-semibold"
              >
                Resend verification email
              </button>
            )}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === "signup" && (
            <div>
              <label className="block text-[11px] font-semibold text-[#713C4C] uppercase mb-1">
                Full Name *
              </label>
              <input
                type="text"
                autoComplete="name"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g., Clara Bennett"
                className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-white border border-[#713C4C]/25 text-sm text-[#30231F] focus:border-[#713C4C] outline-none"
              />
            </div>
          )}

          {mode !== "reset" && (
            <div>
              <label className="block text-[11px] font-semibold text-[#713C4C] uppercase mb-1">
                Email Address *
              </label>
              <input
                type="email"
                inputMode="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-white border border-[#713C4C]/25 text-sm text-[#30231F] focus:border-[#713C4C] outline-none"
              />
            </div>
          )}

          {mode !== "forgot" && (
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-[11px] font-semibold text-[#713C4C] uppercase">
                  {mode === "reset" ? "New Password *" : "Password *"}
                </label>
                {mode === "signin" && (
                  <button
                    type="button"
                    onClick={() => {
                      setMode("forgot");
                      setErrorMsg(null);
                      setInfoMsg(null);
                    }}
                    className="text-[11px] text-[#713C4C] underline hover:text-[#30231F]"
                  >
                    Forgot password?
                  </button>
                )}
              </div>
              <input
                type="password"
                autoComplete={mode === "signin" ? "current-password" : "new-password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={mode === "signin" ? "••••••••" : "Minimum 8 characters"}
                className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-white border border-[#713C4C]/25 text-sm text-[#30231F] focus:border-[#713C4C] outline-none"
              />
            </div>
          )}

          {(mode === "signup" || mode === "reset") && (
            <div>
              <label className="block text-[11px] font-semibold text-[#713C4C] uppercase mb-1">
                Confirm Password *
              </label>
              <input
                type="password"
                autoComplete="new-password"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter password"
                className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-white border border-[#713C4C]/25 text-sm text-[#30231F] focus:border-[#713C4C] outline-none"
              />
            </div>
          )}

          {mode === "signup" && (
            <label className="flex items-start gap-2.5 text-xs text-[#705246] cursor-pointer pt-1">
              <input
                type="checkbox"
                checked={acceptedTerms}
                onChange={(e) => setAcceptedTerms(e.target.checked)}
                className="mt-0.5 w-4 h-4 accent-[#713C4C]"
              />
              <span>
                I agree to the{" "}
                <button
                  type="button"
                  onClick={() => onOpenPolicy?.("Preview Terms & Policies")}
                  className="text-[#713C4C] underline font-medium"
                >
                  Terms & Privacy Policy
                </button>
                .
              </span>
            </label>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full min-h-[46px] py-3 rounded-full bg-[#713C4C] hover:bg-[#30231F] disabled:opacity-60 text-[#FFFDFC] text-xs font-semibold uppercase tracking-wider transition-colors shadow-md cursor-pointer"
          >
            {submitting
              ? "Please wait..."
              : mode === "signin"
                ? "Sign In ↗"
                : mode === "signup"
                  ? "Create Account ✧"
                  : mode === "forgot"
                    ? "Send Recovery Email ↗"
                    : "Update Password ✓"}
          </button>

          {mode === "forgot" && (
            <button
              type="button"
              onClick={() => {
                setMode("signin");
                setErrorMsg(null);
              }}
              className="w-full text-center text-xs text-[#713C4C] underline pt-1"
            >
              ← Back to Sign In
            </button>
          )}
        </form>
      </div>
    </div>
  );
}
