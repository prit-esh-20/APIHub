"use client";

import { motion } from "framer-motion";
import { ArrowRight, Layers, Play, Sparkles } from "lucide-react";
import type { AuthModalMode } from "./AuthPreviewModal";
import { HeroHubVisual } from "./HeroHubVisual";
import { EASE_OUT_EXPO } from "./motion";
import { TactileButton } from "./Primitives";

const HERO_SPECS = [
  "GET / POST / PUT / PATCH / DELETE",
  "{{BASE_URL}} Environments",
  "Collections & History",
] as const;

export function Hero({
  onOpenAuth,
}: {
  onOpenAuth: (mode: AuthModalMode) => void;
}) {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-canvas pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24"
    >
      {/* Architectural ambient backdrop */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-grid-pattern opacity-70 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[460px] bg-[radial-gradient(ellipse_at_top,rgba(139,92,246,0.18),rgba(34,211,238,0.06)_45%,transparent_75%)] pointer-events-none"
      />

      <div className="relative max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Staged Focus Hierarchy (Principle 3) */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-panel border border-line text-[12px] font-mono text-ink-secondary mb-6"
            >
              <Sparkles className="w-3.5 h-3.5 text-brand-cyan" aria-hidden="true" />
              <span>APIHub Public Beta · Unified API Workspace</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.52, delay: 0.06, ease: EASE_OUT_EXPO }}
              className="font-display text-[40px] sm:text-[52px] lg:text-[60px] leading-[1.04] font-bold tracking-[-0.03em] text-ink-primary"
            >
              Your APIs.{" "}
              <span className="bg-gradient-to-r from-[#C4B5FD] via-brand-purple to-brand-cyan bg-clip-text text-transparent">
                One Hub.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.52, delay: 0.13, ease: EASE_OUT_EXPO }}
              className="mt-5 text-[18px] sm:text-[20px] font-medium leading-[1.45] text-ink-secondary max-w-[36rem]"
            >
              Build APIs. Test them. Automate workflows. Manage the entire API
              lifecycle in one unified workspace.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.52, delay: 0.18, ease: EASE_OUT_EXPO }}
              className="mt-3.5 text-[15px] sm:text-[16px] leading-[1.65] text-ink-muted max-w-[35rem]"
            >
              Stop jumping between disconnected REST clients, environment
              scripts, and ad-hoc tools. Organize projects, execute requests,
              resolve environment variables, and inspect responses from one
              coherent hub.
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.24, ease: EASE_OUT_EXPO }}
              className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3"
            >
              <TactileButton
                variant="primary"
                size="lg"
                onClick={() => onOpenAuth("signup")}
              >
                <span>Get started free</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </TactileButton>

              <TactileButton variant="secondary" size="lg" href="#workspace">
                <Play className="w-4 h-4 text-brand-cyan" aria-hidden="true" />
                <span>Explore live workspace</span>
              </TactileButton>
            </motion.div>

            {/* Technical spec strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.34, ease: EASE_OUT_EXPO }}
              className="mt-9 pt-6 border-t border-line/80 flex flex-wrap items-center gap-x-5 gap-y-2.5"
            >
              {HERO_SPECS.map((spec) => (
                <div
                  key={spec}
                  className="inline-flex items-center gap-2 text-[12px] font-mono text-ink-muted"
                >
                  <Layers className="w-3.5 h-3.5 text-brand-purple shrink-0" aria-hidden="true" />
                  <span>{spec}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Column: Custom Interactive Hub Visualization */}
          <div className="lg:col-span-6">
            <HeroHubVisual />
          </div>
        </div>
      </div>
    </section>
  );
}
