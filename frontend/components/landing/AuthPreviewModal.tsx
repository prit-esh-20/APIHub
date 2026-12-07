"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Eye, EyeOff, Lock, Mail, User, X } from "lucide-react";
import { EASE_OUT_EXPO, SPRING_FOLLOW_THROUGH } from "./motion";
import { BrandLogo, TactileButton } from "./Primitives";

export type AuthModalMode = "login" | "signup";

export function AuthPreviewModal({
  isOpen,
  initialMode = "signup",
  onClose,
}: {
  isOpen: boolean;
  initialMode?: AuthModalMode;
  onClose: () => void;
}) {
  const [mode, setMode] = useState<AuthModalMode>(initialMode);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setMode(initialMode);
    setError(null);
    setSubmitted(false);
  }, [initialMode, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (mode === "signup" && name.trim().length < 2) {
      setError("Please enter your name (at least 2 characters).");
      return;
    }
    if (!email.includes("@") || !email.includes(".")) {
      setError("Please enter a valid developer email address.");
      return;
    }
    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="auth-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#050810]/80 backdrop-blur-sm"
          />

          {/* Modal Card (Principle 5 Follow-through + Principle 4 Pose to Pose) */}
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.97 }}
            transition={SPRING_FOLLOW_THROUGH}
            className="relative z-10 w-full max-w-[440px] rounded-[16px] bg-panel border border-line panel-bevel p-6 sm:p-7"
          >
            <div className="flex items-center justify-between mb-6">
              <BrandLogo showTag />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="w-9 h-9 rounded-[8px] flex items-center justify-center text-ink-muted hover:text-ink-primary hover:bg-white/5 transition-colors focus-ring"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Mode switcher */}
            <div
              className="grid grid-cols-2 p-1 rounded-[10px] bg-canvas border border-line mb-6"
              role="tablist"
              aria-label="Account action"
            >
              {(["signup", "login"] as const).map((tab) => {
                const active = mode === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      setMode(tab);
                      setError(null);
                      setSubmitted(false);
                    }}
                    className={`relative py-2 text-[13px] font-medium rounded-[7px] transition-colors focus-ring ${
                      active ? "text-ink-primary" : "text-ink-muted hover:text-ink-secondary"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="auth-tab-pill"
                        transition={SPRING_FOLLOW_THROUGH}
                        className="absolute inset-0 rounded-[7px] bg-elevated border border-white/10"
                      />
                    )}
                    <span className="relative z-10">
                      {tab === "signup" ? "Create account" : "Log in"}
                    </span>
                  </button>
                );
              })}
            </div>

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
                className="py-4 text-center"
              >
                <div className="w-12 h-12 rounded-full bg-[#22C55E]/15 border border-[#22C55E]/30 flex items-center justify-center mx-auto mb-4 text-[#4ADE80]">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3
                  id="auth-modal-title"
                  className="font-display text-[20px] font-semibold text-ink-primary mb-2"
                >
                  {mode === "signup"
                    ? "Beta workspace request noted"
                    : "Preview session validated"}
                </h3>
                <p className="text-[14px] text-ink-muted leading-relaxed mb-6">
                  This landing experience runs in frontend-first mode. Authentication
                  with JWT &amp; HTTP-only cookies is wired in the upcoming backend
                  phase.
                </p>
                <TactileButton variant="primary" onClick={onClose} className="w-full">
                  Back to landing page
                </TactileButton>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div>
                  <h3
                    id="auth-modal-title"
                    className="font-display text-[20px] font-semibold text-ink-primary"
                  >
                    {mode === "signup"
                      ? "Start building in APIHub"
                      : "Welcome back to APIHub"}
                  </h3>
                  <p className="text-[13px] text-ink-muted mt-1">
                    {mode === "signup"
                      ? "Preview the onboarding flow for your unified API workspace."
                      : "Sign in to access your projects, collections, and environments."}
                  </p>
                </div>

                {mode === "signup" && (
                  <div>
                    <label
                      htmlFor="auth-name"
                      className="block text-[12px] font-medium text-ink-secondary mb-1.5"
                    >
                      Full name
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-ink-subtle absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="auth-name"
                        type="text"
                        autoComplete="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Elena Rostova"
                        className="w-full h-11 pl-9 pr-3 rounded-[9px] bg-canvas border border-line text-[14px] text-ink-primary placeholder:text-ink-subtle focus:outline-none focus:border-brand-cyan transition-colors"
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label
                    htmlFor="auth-email"
                    className="block text-[12px] font-medium text-ink-secondary mb-1.5"
                  >
                    Developer email
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-ink-subtle absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="auth-email"
                      type="email"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="elena@acme.dev"
                      className="w-full h-11 pl-9 pr-3 rounded-[9px] bg-canvas border border-line text-[14px] text-ink-primary placeholder:text-ink-subtle focus:outline-none focus:border-brand-cyan transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="auth-password"
                    className="block text-[12px] font-medium text-ink-secondary mb-1.5"
                  >
                    Password
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-ink-subtle absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="auth-password"
                      type={showPassword ? "text" : "password"}
                      autoComplete={
                        mode === "signup" ? "new-password" : "current-password"
                      }
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Minimum 8 characters"
                      className="w-full h-11 pl-9 pr-10 rounded-[9px] bg-canvas border border-line text-[14px] text-ink-primary placeholder:text-ink-subtle focus:outline-none focus:border-brand-cyan transition-colors"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? "Hide password" : "Show password"}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 w-7 h-7 flex items-center justify-center rounded text-ink-muted hover:text-ink-primary focus-ring"
                    >
                      {showPassword ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>

                {error && (
                  <p
                    role="alert"
                    className="text-[12px] text-[#FCA5A5] bg-[#EF4444]/10 border border-[#EF4444]/25 rounded-[8px] px-3 py-2"
                  >
                    {error}
                  </p>
                )}

                <TactileButton type="submit" variant="primary" size="lg" className="w-full">
                  {mode === "signup" ? "Create free account" : "Log in to workspace"}
                </TactileButton>

                <p className="text-[11px] font-mono text-ink-subtle text-center pt-1">
                  Frontend preview · Auth routes activate in backend phase
                </p>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
