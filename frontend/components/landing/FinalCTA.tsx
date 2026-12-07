"use client";

import { motion } from "framer-motion";
import { ArrowRight, LogIn, Sparkles } from "lucide-react";
import type { AuthModalMode } from "./AuthPreviewModal";
import { poseRevealVariants, VIEWPORT_ONCE } from "./motion";
import { TactileButton } from "./Primitives";

export function FinalCTA({
  onOpenAuth,
}: {
  onOpenAuth: (mode: AuthModalMode) => void;
}) {
  return (
    <section
      id="get-started"
      className="relative py-20 sm:py-24 lg:py-28 bg-canvas-deep border-t border-line/80 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-grid-pattern opacity-45 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[780px] h-[360px] bg-[radial-gradient(ellipse_at_bottom,rgba(139,92,246,0.22),rgba(34,211,238,0.08)_45%,transparent_75%)] pointer-events-none"
      />

      <div className="relative max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={poseRevealVariants}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="rounded-[22px] bg-gradient-to-b from-elevated/90 to-panel/95 border border-white/15 panel-bevel px-6 py-12 sm:px-12 sm:py-16 text-center"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-canvas border border-line text-[12px] font-mono text-brand-cyan mb-6">
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Your APIs. One Hub.</span>
          </div>

          <h2 className="font-display text-[32px] sm:text-[42px] lg:text-[48px] leading-[1.1] font-bold tracking-[-0.025em] text-ink-primary max-w-[44rem] mx-auto text-balance">
            Bring your entire API workflow into one focused workspace
          </h2>

          <p className="mt-4 text-[16px] sm:text-[18px] text-ink-muted leading-relaxed max-w-[36rem] mx-auto">
            Build requests, organize collections, switch environments, and
            inspect responses—ready for testing, automation, mocking, docs, and
            monitoring.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
            <TactileButton
              variant="primary"
              size="lg"
              onClick={() => onOpenAuth("signup")}
            >
              <span>Get started free</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </TactileButton>

            <TactileButton
              variant="secondary"
              size="lg"
              onClick={() => onOpenAuth("login")}
            >
              <LogIn className="w-4 h-4 text-ink-secondary" aria-hidden="true" />
              <span>Log in</span>
            </TactileButton>
          </div>

          <p className="mt-6 text-[12px] font-mono text-ink-subtle">
            Public Beta · Free developer access · Built with Next.js &amp; TypeScript
          </p>
        </motion.div>
      </div>
    </section>
  );
}
