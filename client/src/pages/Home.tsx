import { FormEvent, useEffect, useState } from "react";
import { ArrowRight, Check, LockKeyhole, Sparkles } from "lucide-react";
import { useLocation } from "wouter";
import { startLogin } from "@/const";
import { useAuth } from "@/_core/hooks/useAuth";
import Fin404Nav from "@/components/Fin404Nav";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";

const PROFILE_KEY = "fin404-profile";

export type LocalProfile = {
  name: string;
  email: string;
  mode: "login" | "signup";
};

export function getLocalProfile(): LocalProfile | null {
  try {
    const value = sessionStorage.getItem(PROFILE_KEY);
    return value ? (JSON.parse(value) as LocalProfile) : null;
  } catch {
    return null;
  }
}

export default function Home() {
  const [, setLocation] = useLocation();
  const { user, loading: authLoading, isAuthenticated } = useAuth();
  const [mode, setMode] = useState<"login" | "signup">("signup");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const signUpMutation = trpc.auth.signUp.useMutation();
  const loginMutation = trpc.auth.login.useMutation();
  const isSubmitting = authLoading || signUpMutation.isPending || loginMutation.isPending;

  useEffect(() => {
    if (isAuthenticated && user) {
      const existing = getLocalProfile();
      const profile = existing ?? { name: user.name ?? "Founder", email: user.email ?? "", mode: "login" as const };
      sessionStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
      setLocation("/assessment");
    }
  }, [isAuthenticated, setLocation, user]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    if (!name.trim() || !email.trim() || password.length < 6) {
      setError("Enter your name, a valid email, and a password of at least 6 characters.");
      return;
    }

    try {
      if (mode === "signup") {
        await signUpMutation.mutateAsync({ name: name.trim(), email: email.trim(), password });
      } else {
        await loginMutation.mutateAsync({ name: name.trim(), email: email.trim(), password });
      }
      sessionStorage.setItem(
        PROFILE_KEY,
        JSON.stringify({ name: name.trim(), email: email.trim(), mode }),
      );
      setLocation("/assessment");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "We could not complete that request. Please try again.");
    }
  };

  return (
    <div className="app-shell auth-shell">
      <Fin404Nav />
      <main className="auth-main">
        <section className="auth-intro" aria-labelledby="auth-title">
          <div className="eyebrow"><span className="eyebrow-line" /> FOUNDER FINANCE, MADE CLEAR</div>
          <h1 id="auth-title">Find the right<br /><span>backing</span> to grow.</h1>
          <p className="hero-copy">A calm, focused starting point for entrepreneurs navigating India’s public finance landscape.</p>
          <div className="proof-row">
            <div className="proof-item"><Check size={14} /> 6+ verified schemes</div>
            <div className="proof-item"><Check size={14} /> Built for Indian founders</div>
          </div>
          <div className="shape-stage" aria-hidden="true">
            <div className="shape-orbit" />
            <div className="shape-square" />
            <div className="shape-dot" />
            <div className="shape-label">clarity<br />over complexity</div>
          </div>
        </section>

        <section className="auth-card-wrap" aria-label="Authentication">
          <div className="auth-card">
            <div className="card-kicker">YOUR NEXT STEP</div>
            <h2>{mode === "signup" ? "Create your founder profile" : "Welcome back, founder"}</h2>
            <p className="card-subtitle">{mode === "signup" ? "Start with a few details. Your matches come next." : "Sign in to continue to your saved assessment."}</p>

            <div className="auth-tabs" role="tablist" aria-label="Authentication mode">
              <button type="button" role="tab" aria-selected={mode === "signup"} className={mode === "signup" ? "active" : ""} onClick={() => { setMode("signup"); setError(""); }}>Sign up</button>
              <button type="button" role="tab" aria-selected={mode === "login"} className={mode === "login" ? "active" : ""} onClick={() => { setMode("login"); setError(""); }}>Login</button>
            </div>

            <form className="auth-form" onSubmit={handleSubmit}>
              <label className="field-label" htmlFor="auth-name">Name</label>
              <input id="auth-name" className="field-control" autoComplete="name" placeholder="e.g. Aanya Mehta" value={name} onChange={(event) => setName(event.target.value)} />

              <label className="field-label" htmlFor="auth-email">Email address</label>
              <input id="auth-email" className="field-control" type="email" autoComplete="email" placeholder="you@company.com" value={email} onChange={(event) => setEmail(event.target.value)} />

              <div className="field-label-row">
                <label className="field-label" htmlFor="auth-password">Password</label>
                <span className="field-hint">6+ characters</span>
              </div>
              <input id="auth-password" className="field-control" type="password" autoComplete={mode === "signup" ? "new-password" : "current-password"} placeholder="••••••••" value={password} onChange={(event) => setPassword(event.target.value)} />

              {error && <p className="form-error" role="alert">{error}</p>}
              <Button type="submit" className="primary-action" disabled={isSubmitting}>{isSubmitting ? "Checking details…" : mode === "signup" ? "Create profile" : "Sign in"}<ArrowRight size={17} /></Button>
            </form>

            <div className="auth-divider"><span>or</span></div>
            <button type="button" className="oauth-action" onClick={() => startLogin()} disabled={isSubmitting}>
              <LockKeyhole size={16} /> Continue with secure sign-in
            </button>
            <p className="privacy-note"><Sparkles size={13} /> Your browser session is used for this preview. Official terms should be confirmed before applying.</p>
          </div>
          <div className="auth-footer-note">No noise. Just a more considered way to discover support.</div>
        </section>
      </main>
    </div>
  );
}
