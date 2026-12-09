import { createContext, useContext, useEffect, useState, useCallback } from "react";
import type { Session, User } from "@supabase/supabase-js";
import { supabase, isSupabaseConfigured } from "../lib/supabase";
import type { CustomerProfile } from "../types";

interface AuthContextValue {
  isSupabaseConfigured: boolean;
  session: Session | null;
  user: User | null;
  profile: CustomerProfile | null;
  loading: boolean;
  passwordRecoveryMode: boolean;
  clearPasswordRecoveryMode: () => void;
  refreshProfile: () => Promise<void>;
  signIn: (email: string, password: string) => Promise<{ error: string | null }>;
  signUp: (params: {
    fullName: string;
    email: string;
    password: string;
  }) => Promise<{ error: string | null; needsVerification: boolean }>;
  signOut: () => Promise<void>;
  signOutOtherSessions: () => Promise<{ error: string | null }>;
  sendPasswordReset: (email: string) => Promise<{ error: string | null }>;
  updatePassword: (newPassword: string) => Promise<{ error: string | null }>;
  updateEmail: (newEmail: string) => Promise<{ error: string | null }>;
  resendVerification: (email: string) => Promise<{ error: string | null }>;
  updateProfile: (updates: {
    first_name: string;
    last_name: string;
    phone: string;
    birthday: string | null;
  }) => Promise<{ error: string | null }>;
  requestAccountDeletion: () => Promise<{ error: string | null }>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<CustomerProfile | null>(null);
  const [loading, setLoading] = useState(isSupabaseConfigured);
  const [passwordRecoveryMode, setPasswordRecoveryMode] = useState(false);

  const loadOrCreateProfile = useCallback(async (authUser: User | null) => {
    if (!supabase || !authUser) {
      setProfile(null);
      return;
    }

    const { data, error } = await supabase
      .from("customer_profiles")
      .select("*")
      .eq("id", authUser.id)
      .maybeSingle();

    if (!error && data) {
      setProfile(data as CustomerProfile);
      return;
    }

    // Create initial profile row if missing
    const metaName = (authUser.user_metadata?.full_name as string | undefined) || "";
    const parts = metaName.trim().split(/\s+/);
    const firstName = parts[0] || "";
    const lastName = parts.slice(1).join(" ") || "";

    const { data: created } = await supabase
      .from("customer_profiles")
      .upsert({
        id: authUser.id,
        first_name: firstName,
        last_name: lastName,
      })
      .select("*")
      .maybeSingle();

    if (created) {
      setProfile(created as CustomerProfile);
    }
  }, []);

  useEffect(() => {
    if (!supabase) {
      setLoading(false);
      return;
    }

    let mounted = true;
    supabase.auth.getSession().then(({ data }) => {
      if (!mounted) return;
      setSession(data.session);
      setUser(data.session?.user ?? null);
      loadOrCreateProfile(data.session?.user ?? null).finally(() => {
        if (mounted) setLoading(false);
      });
    });

    const { data: listener } = supabase.auth.onAuthStateChange((event, nextSession) => {
      setSession(nextSession);
      setUser(nextSession?.user ?? null);
      if (event === "PASSWORD_RECOVERY") {
        setPasswordRecoveryMode(true);
      }
      loadOrCreateProfile(nextSession?.user ?? null);
    });

    return () => {
      mounted = false;
      listener.subscription.unsubscribe();
    };
  }, [loadOrCreateProfile]);

  const signIn = async (email: string, password: string) => {
    if (!supabase) {
      return {
        error:
          "Supabase authentication is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to .env.local.",
      };
    }
    const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
    return { error: error ? error.message : null };
  };

  const signUp = async ({
    fullName,
    email,
    password,
  }: {
    fullName: string;
    email: string;
    password: string;
  }) => {
    if (!supabase) {
      return {
        error:
          "Supabase authentication is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to .env.local.",
        needsVerification: false,
      };
    }
    const { data, error } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: {
        data: { full_name: fullName.trim() },
        emailRedirectTo: `${window.location.origin}/account`,
      },
    });
    if (error) return { error: error.message, needsVerification: false };
    return { error: null, needsVerification: !data.session };
  };

  const signOut = async () => {
    if (!supabase) return;
    await supabase.auth.signOut();
    setProfile(null);
  };

  const signOutOtherSessions = async () => {
    if (!supabase) return { error: "Supabase is not configured." };
    const { error } = await supabase.auth.signOut({ scope: "others" });
    return { error: error ? error.message : null };
  };

  const sendPasswordReset = async (email: string) => {
    if (!supabase) return { error: "Supabase is not configured." };
    const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
      redirectTo: `${window.location.origin}/account`,
    });
    return { error: error ? error.message : null };
  };

  const updatePassword = async (newPassword: string) => {
    if (!supabase) return { error: "Supabase is not configured." };
    const { error } = await supabase.auth.updateUser({ password: newPassword });
    if (!error) setPasswordRecoveryMode(false);
    return { error: error ? error.message : null };
  };

  const updateEmail = async (newEmail: string) => {
    if (!supabase) return { error: "Supabase is not configured." };
    const { error } = await supabase.auth.updateUser({ email: newEmail.trim() });
    return { error: error ? error.message : null };
  };

  const resendVerification = async (email: string) => {
    if (!supabase) return { error: "Supabase is not configured." };
    const { error } = await supabase.auth.resend({
      type: "signup",
      email: email.trim(),
      options: { emailRedirectTo: `${window.location.origin}/account` },
    });
    return { error: error ? error.message : null };
  };

  const updateProfile = async (updates: {
    first_name: string;
    last_name: string;
    phone: string;
    birthday: string | null;
  }) => {
    if (!supabase || !user) return { error: "Not signed in." };
    const { data, error } = await supabase
      .from("customer_profiles")
      .upsert({
        id: user.id,
        first_name: updates.first_name.trim(),
        last_name: updates.last_name.trim(),
        phone: updates.phone.trim(),
        birthday: updates.birthday || null,
        updated_at: new Date().toISOString(),
      })
      .select("*")
      .single();

    if (!error && data) {
      setProfile(data as CustomerProfile);
    }
    return { error: error ? error.message : null };
  };

  const requestAccountDeletion = async () => {
    if (!supabase || !user) return { error: "Not signed in." };
    const { error } = await supabase
      .from("customer_profiles")
      .update({
        deletion_requested_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      })
      .eq("id", user.id);

    if (!error) {
      await loadOrCreateProfile(user);
    }
    return { error: error ? error.message : null };
  };

  return (
    <AuthContext.Provider
      value={{
        isSupabaseConfigured,
        session,
        user,
        profile,
        loading,
        passwordRecoveryMode,
        clearPasswordRecoveryMode: () => setPasswordRecoveryMode(false),
        refreshProfile: () => loadOrCreateProfile(user),
        signIn,
        signUp,
        signOut,
        signOutOtherSessions,
        sendPasswordReset,
        updatePassword,
        updateEmail,
        resendVerification,
        updateProfile,
        requestAccountDeletion,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
