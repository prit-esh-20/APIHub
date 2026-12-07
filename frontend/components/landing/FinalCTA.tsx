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
      className="relative py-20 sm:py-24 lg:py-28 bg-soft-bone border-t border-border-light overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-grid-pattern opacity-45 pointer-events-none"
      />

      <div className="relative max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={poseRevealVariants}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="rounded-[20px] bg-surface border border-border-light panel-bevel px-6 py-12 sm:px-12 sm:py-16 text-center"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[8px] bg-orange-pale border border-orange-border text-[12px] font-mono font-medium text-ignition mb-6">
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Your APIs. One Hub.</span>
          </div>

          <h2 className="font-display text-[32px] sm:text-[42px] lg:text-[48px] leading-[1.1] font-bold tracking-[-0.025em] text-graphite max-w-[44rem] mx-auto text-balance">
            Bring your entire API workflow into one focused workspace
          </h2>

          <p className="mt-4 text-[16px] sm:text-[18px] text-graphite-muted leading-relaxed max-w-[36rem] mx-auto">
            Build requests, organize collections, switch environments, and
            inspect responses, ready for testing, automation, mocking, docs, and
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
              <LogIn className="w-4 h-4 text-graphite" aria-hidden="true" />
              <span>Log in</span>
            </TactileButton>
          </div>

          <p className="mt-6 text-[12px] font-mono text-graphite-muted">
            Public Beta | Free developer access | Built with Next.js and TypeScript
          </p>
        </motion.div>
      </div>
    </section>
  );
}
