"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronRight, Terminal } from "lucide-react";
import { WORKFLOW_STEPS } from "./data";
import {
  EASE_OUT_EXPO,
  poseRevealVariants,
  SPRING_FOLLOW_THROUGH,
  VIEWPORT_ONCE,
} from "./motion";
import { SectionHeader } from "./Primitives";

export function HowItWorks() {
  const [activeStep, setActiveStep] = useState(1);
  const current =
    WORKFLOW_STEPS.find((item) => item.step === activeStep) ?? WORKFLOW_STEPS[0];

  return (
    <section id="how-it-works" className="py-20 sm:py-24 lg:py-28 bg-bone">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="How it works"
          title="Seven clear steps from project setup to reusable API workflows"
          description="APIHub stays simple on the surface and powerful underneath. Follow how a developer moves from a blank project to repeatable environment-aware requests."
        />

        <motion.div
          variants={poseRevealVariants}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
        >
          {/* Left: Interactive 7-step list */}
          <div className="lg:col-span-7 space-y-2.5">
            {WORKFLOW_STEPS.map((item) => {
              const isActive = item.step === activeStep;
              const isCompleted = item.step < activeStep;
              return (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => setActiveStep(item.step)}
                  className={`relative w-full text-left rounded-[13px] p-4 sm:p-5 border transition-colors focus-ring ${
                    isActive
                      ? "bg-surface border-ignition shadow-[0_8px_22px_-12px_rgba(23,24,27,0.14)]"
                      : "bg-surface/80 border-border-light hover:bg-surface hover:border-graphite-subtle"
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <span
                      className={`w-8 h-8 rounded-[8px] flex items-center justify-center text-[12px] font-mono font-semibold shrink-0 border transition-colors ${
                        isActive
                          ? "bg-ignition text-white border-ignition"
                          : isCompleted
                          ? "bg-[#ECFDF3] text-[#15803D] border-[#BBF7D0]"
                          : "bg-soft-bone text-graphite-muted border-border-light"
                      }`}
                    >
                      {isCompleted ? (
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      ) : (
                        item.number
                      )}
                    </span>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-display text-[16px] sm:text-[17px] font-semibold text-graphite">
                          {item.title}
                        </h3>
                        <ChevronRight
                          className={`w-4 h-4 shrink-0 transition-transform duration-150 ${
                            isActive
                              ? "text-ignition translate-x-0.5"
                              : "text-graphite-muted"
                          }`}
                          aria-hidden="true"
                        />
                      </div>
                      <p className="mt-1 text-[14px] text-graphite-muted leading-relaxed">
                        {item.description}
                      </p>

                      {/* Inline compact snippet on mobile/tablet */}
                      {isActive && (
                        <div className="mt-3 lg:hidden rounded-[9px] bg-soft-bone border border-border-light p-3">
                          <div className="text-[10px] font-mono uppercase tracking-wider text-ignition font-medium mb-1.5">
                            {item.detailLabel}
                          </div>
                          <pre className="text-[11px] font-mono text-graphite overflow-x-auto leading-relaxed">
                            <code>{item.snippet}</code>
                          </pre>
                        </div>
                      )}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Sticky Live Step Blueprint (Desktop) */}
          <div className="hidden lg:block lg:col-span-5 lg:sticky lg:top-24">
            <div className="rounded-[16px] bg-surface border border-border-light panel-bevel overflow-hidden">
              <div className="px-5 py-3.5 bg-soft-bone border-b border-border-light flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-ignition" aria-hidden="true" />
                  <span className="text-[12px] font-mono text-graphite">
                    Step {current.number} / 07
                  </span>
                </div>
                <span className="text-[11px] font-mono font-medium px-2 py-0.5 rounded-[6px] bg-orange-pale text-ignition border border-orange-border">
                  {current.detailLabel}
                </span>
              </div>

              <div className="p-6">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.step}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
                  >
                    <h4 className="font-display text-[20px] font-semibold text-graphite mb-2">
                      {current.title}
                    </h4>
                    <p className="text-[14px] text-graphite-muted leading-relaxed mb-5">
                      {current.description}
                    </p>

                    <div className="rounded-[12px] bg-soft-bone border border-border-light p-4">
                      <div className="flex items-center justify-between mb-2.5 pb-2 border-b border-border-light">
                        <span className="text-[10px] font-mono uppercase tracking-wider text-graphite-muted">
                          Workspace State
                        </span>
                        <span className="text-[10px] font-mono font-medium text-[#15803D]">
                          Active Step
                        </span>
                      </div>
                      <pre className="text-[12.5px] font-mono text-graphite leading-[1.7] overflow-x-auto">
                        <code>{current.snippet}</code>
                      </pre>
                    </div>
                  </motion.div>
                </AnimatePresence>

                {/* Step Progress Dots + Prev/Next */}
                <div className="mt-6 pt-4 border-t border-border-light flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    {WORKFLOW_STEPS.map((stepItem) => {
                      const active = stepItem.step === activeStep;
                      return (
                        <button
                          key={stepItem.step}
                          type="button"
                          onClick={() => setActiveStep(stepItem.step)}
                          aria-label={`Jump to step ${stepItem.step}`}
                          className="p-1 focus-ring rounded"
                        >
                          <motion.span
                            layout
                            transition={SPRING_FOLLOW_THROUGH}
                            className={`block h-1.5 rounded-full transition-colors ${
                              active
                                ? "w-6 bg-ignition"
                                : "w-1.5 bg-border-light hover:bg-graphite-subtle"
                            }`}
                          />
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setActiveStep((prev) => (prev > 1 ? prev - 1 : 7))
                      }
                      className="px-3 py-1.5 rounded-[7px] bg-surface hover:bg-soft-bone border border-border-light text-[12px] font-mono text-graphite transition-colors focus-ring"
                    >
                      Prev
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveStep((prev) => (prev < 7 ? prev + 1 : 1))
                      }
                      className="px-3 py-1.5 rounded-[7px] bg-ignition hover:bg-ignition-hover border border-ignition text-[12px] font-mono text-white transition-colors focus-ring"
                    >
                      Next
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
