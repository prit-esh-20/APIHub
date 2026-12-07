"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Activity,
  ArrowRight,
  FileCode2,
  FlaskConical,
  GitBranch,
  Hammer,
  Server,
} from "lucide-react";
import { LIFECYCLE_STAGES } from "./data";
import {
  EASE_OUT_EXPO,
  EASE_SNAPPY,
  poseRevealVariants,
  SPRING_FOLLOW_THROUGH,
  tactileChipMotion,
  VIEWPORT_ONCE,
} from "./motion";
import { AvailabilityBadge, SectionHeader } from "./Primitives";

const STAGE_ICONS: Record<string, typeof Hammer> = {
  build: Hammer,
  test: FlaskConical,
  automate: GitBranch,
  mock: Server,
  document: FileCode2,
  monitor: Activity,
};

export function Lifecycle() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStage = LIFECYCLE_STAGES[activeIndex] ?? LIFECYCLE_STAGES[0];
  const ActiveIcon = STAGE_ICONS[activeStage.id] ?? Hammer;

  return (
    <section
      id="lifecycle"
      className="relative py-20 sm:py-24 lg:py-28 bg-canvas-deep border-y border-line/70 overflow-hidden"
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Unified API lifecycle"
          title="Build → Test → Automate → Mock → Document → Monitor"
          description="Every request you craft becomes a reusable building block. Select any stage to see how API definitions flow seamlessly across the lifecycle."
        />

        {/* Connected Stage Pipeline Selector */}
        <motion.div
          variants={poseRevealVariants}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="relative"
        >
          {/* Desktop horizontal connector line */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-[34px] left-8 right-8 h-px bg-line pointer-events-none"
          />

          <div
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 relative z-10"
            role="tablist"
            aria-label="API lifecycle stages"
          >
            {LIFECYCLE_STAGES.map((stage, idx) => {
              const Icon = STAGE_ICONS[stage.id] ?? Hammer;
              const isActive = idx === activeIndex;
              return (
                <motion.button
                  key={stage.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveIndex(idx)}
                  {...tactileChipMotion}
                  className={`relative text-left rounded-[14px] p-4 border transition-colors focus-ring ${
                    isActive
                      ? "bg-elevated border-white/20 shadow-[0_14px_34px_-14px_rgba(2,6,23,0.9)]"
                      : "bg-panel/80 border-line hover:border-ink-subtle/60"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="lifecycle-active-ring"
                      transition={SPRING_FOLLOW_THROUGH}
                      className="absolute inset-0 rounded-[14px] border-2 pointer-events-none"
                      style={{ borderColor: stage.accentHex }}
                    />
                  )}

                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div
                      className="w-8 h-8 rounded-[8px] flex items-center justify-center border border-white/10"
                      style={{
                        backgroundColor: `${stage.accentHex}20`,
                        color: stage.accentHex,
                      }}
                    >
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <span className="text-[11px] font-mono text-ink-subtle">
                      {stage.order}
                    </span>
                  </div>

                  <div className="font-display text-[16px] font-semibold text-ink-primary">
                    {stage.title}
                  </div>
                  <div className="text-[11px] font-mono text-ink-muted mt-0.5 truncate">
                    {stage.availability === "beta"
                      ? "Current Beta"
                      : stage.roadmapVersion}
                  </div>
                </motion.button>
              );
            })}
          </div>
        </motion.div>

        {/* Active Stage Detail Panel (Pose-to-Pose + Secondary Action) */}
        <div className="mt-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStage.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
              role="tabpanel"
              className="rounded-[16px] bg-panel border border-line panel-bevel p-6 sm:p-8"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                {/* Stage Narrative */}
                <div className="lg:col-span-7">
                  <div className="flex flex-wrap items-center gap-3 mb-4">
                    <span
                      className="inline-flex items-center gap-2 px-3 py-1 rounded-[8px] text-[12px] font-mono font-semibold border"
                      style={{
                        backgroundColor: `${activeStage.accentHex}18`,
                        borderColor: `${activeStage.accentHex}45`,
                        color: activeStage.accentHex,
                      }}
                    >
                      <ActiveIcon className="w-3.5 h-3.5" aria-hidden="true" />
                      Stage {activeStage.order} · {activeStage.title}
                    </span>

                    <AvailabilityBadge
                      availability={activeStage.availability}
                      label={
                        activeStage.availability === "beta"
                          ? "Available in Current Beta"
                          : `Planned (${activeStage.roadmapVersion})`
                      }
                    />
                  </div>

                  <h3 className="font-display text-[24px] sm:text-[28px] font-semibold text-ink-primary mb-3">
                    {activeStage.tagline}
                  </h3>
                  <p className="text-[15px] sm:text-[16px] text-ink-muted leading-relaxed max-w-[38rem]">
                    {activeStage.description}
                  </p>

                  {/* Input -> Output Continuity */}
                  <div className="mt-6 flex flex-wrap items-center gap-3 text-[12px] font-mono">
                    <span className="px-3 py-1.5 rounded-[8px] bg-canvas border border-line text-ink-secondary">
                      In: {activeStage.inputArtifact}
                    </span>
                    <ArrowRight className="w-4 h-4 text-brand-cyan shrink-0" aria-hidden="true" />
                    <span className="px-3 py-1.5 rounded-[8px] bg-canvas border border-brand-cyan/30 text-brand-cyan">
                      Out: {activeStage.outputArtifact}
                    </span>
                  </div>
                </div>

                {/* Stage Artifact Preview */}
                <div className="lg:col-span-5">
                  <div className="rounded-[13px] bg-canvas border border-line p-4 sm:p-5">
                    <div className="flex items-center justify-between pb-3 mb-3 border-b border-line/80">
                      <span className="text-[11px] font-mono uppercase tracking-wider text-ink-muted">
                        Stage Artifact Preview
                      </span>
                      <span
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: activeStage.accentHex }}
                        aria-hidden="true"
                      />
                    </div>

                    <div className="space-y-2.5">
                      {activeStage.sampleCode.map((line, i) => (
                        <motion.div
                          key={line}
                          initial={{ opacity: 0, x: -6 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{
                            duration: 0.2,
                            delay: i * 0.05,
                            ease: EASE_SNAPPY,
                          }}
                          className="px-3 py-2 rounded-[8px] bg-sidebar border border-line/70 text-[12px] font-mono text-ink-secondary overflow-x-auto whitespace-nowrap"
                        >
                          {line}
                        </motion.div>
                      ))}
                    </div>

                    <div className="mt-4 pt-3 border-t border-line/70 flex items-center justify-between text-[11px] font-mono text-ink-subtle">
                      <span>
                        Stage {activeIndex + 1} of {LIFECYCLE_STAGES.length}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setActiveIndex((prev) => (prev + 1) % LIFECYCLE_STAGES.length)
                        }
                        className="text-brand-cyan hover:underline inline-flex items-center gap-1 focus-ring rounded"
                      >
                        <span>
                          Next:{" "}
                          {
                            LIFECYCLE_STAGES[
                              (activeIndex + 1) % LIFECYCLE_STAGES.length
                            ].title
                          }
                        </span>
                        <ArrowRight className="w-3 h-3" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
