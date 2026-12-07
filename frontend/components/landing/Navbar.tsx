"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { ArrowRight, Menu, X } from "lucide-react";
import type { AuthModalMode } from "./AuthPreviewModal";
import { EASE_OUT_EXPO, EASE_SNAPPY, SPRING_FOLLOW_THROUGH } from "./motion";
import { BrandLogo, TactileButton } from "./Primitives";

const NAV_LINKS = [
  { href: "#workspace", label: "Workspace" },
  { href: "#features", label: "Features" },
  { href: "#lifecycle", label: "Lifecycle" },
  { href: "#how-it-works", label: "How It Works" },
] as const;

export function Navbar({
  onOpenAuth,
}: {
  onOpenAuth: (mode: AuthModalMode) => void;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 24);
  });

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  return (
    <header className="fixed top-0 left-0 right-0 z-40">
      <motion.div
        initial={{ y: -16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.42, ease: EASE_OUT_EXPO }}
        className={`transition-colors duration-200 ${
          scrolled
            ? "bg-surface border-b border-border-light shadow-[0_2px_10px_rgba(23,24,27,0.06)]"
            : "bg-bone border-b border-transparent"
        }`}
      >
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          {/* Brand */}
          <a
            href="#top"
            className="rounded-[8px] focus-ring shrink-0"
            aria-label="APIHub home"
          >
            <BrandLogo showTag />
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-1"
            onMouseLeave={() => setHoveredHref(null)}
          >
            {NAV_LINKS.map((link) => {
              const isHovered = hoveredHref === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onMouseEnter={() => setHoveredHref(link.href)}
                  onFocus={() => setHoveredHref(link.href)}
                  onBlur={() => setHoveredHref(null)}
                  className="relative px-3.5 py-2 rounded-[8px] text-[14px] font-medium text-graphite-muted hover:text-graphite transition-colors duration-150 focus-ring"
                >
                  {isHovered && (
                    <motion.span
                      layoutId="nav-hover-pill"
                      transition={SPRING_FOLLOW_THROUGH}
                      className={`absolute inset-0 rounded-[8px] border border-border-light ${
                        scrolled ? "bg-soft-bone" : "bg-surface"
                      }`}
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-2.5 shrink-0">
            <TactileButton
              variant="ghost"
              size="sm"
              onClick={() => onOpenAuth("login")}
            >
              Log in
            </TactileButton>
            <TactileButton
              variant="primary"
              size="sm"
              onClick={() => onOpenAuth("signup")}
            >
              <span>Get started</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </TactileButton>
          </div>

          {/* Mobile Menu Trigger (44x44 touch target) */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            className="md:hidden w-11 h-11 rounded-[9px] flex items-center justify-center text-graphite-muted hover:text-graphite hover:bg-soft-bone border border-transparent hover:border-border-light transition-colors focus-ring"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </motion.div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.18, ease: EASE_SNAPPY }}
            className="md:hidden bg-surface border-b border-border-light px-4 pt-3 pb-6 shadow-[0_12px_28px_rgba(23,24,27,0.1)]"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1 mb-5">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="min-h-[44px] px-3 flex items-center rounded-[9px] text-[15px] font-medium text-graphite-muted hover:text-graphite hover:bg-soft-bone transition-colors focus-ring"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="grid grid-cols-2 gap-2.5 pt-3 border-t border-border-light">
              <TactileButton
                variant="secondary"
                size="md"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenAuth("login");
                }}
                className="w-full"
              >
                Log in
              </TactileButton>
              <TactileButton
                variant="primary"
                size="md"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenAuth("signup");
                }}
                className="w-full"
              >
                Get started
              </TactileButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
