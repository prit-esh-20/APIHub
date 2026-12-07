"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Activity,
  FolderGit2,
  KeyRound,
  Layers,
  Send,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import type { HttpMethod } from "./data";
import {
  EASE_OUT_EXPO,
  EASE_SNAPPY,
  SPRING_FOLLOW_THROUGH,
  tactileChipMotion,
} from "./motion";
import { MethodBadge } from "./Primitives";

interface HubNode {
  id: string;
  label: string;
  sublabel: string;
  method?: HttpMethod;
  accent: string;
  readoutTitle: string;
  readoutLine: string;
  latency: string;
  status: string;
  arcPath: string;
  positionClass: string;
}

const HUB_NODES: HubNode[] = [
  {
    id: "requests",
    label: "GET /v1/users",
    sublabel: "Request Builder",
    method: "GET",
    accent: "#22C55E",
    readoutTitle: "Executed via Core Hub",
    readoutLine: "GET https://api.example.com/v1/users?limit=20",
    latency: "118 ms",
    status: "200 OK",
    arcPath: "M 105 90 Q 210 105 250 185",
    positionClass: "top-3 left-3 sm:top-5 sm:left-5",
  },
  {
    id: "auth",
    label: "POST /auth/token",
    sublabel: "Bearer & Basic Auth",
    method: "POST",
    accent: "#F59E0B",
    readoutTitle: "Session & Auth Injection",
    readoutLine: "Authorization: Bearer {{TOKEN}} · Validated",
    latency: "94 ms",
    status: "201 Created",
    arcPath: "M 395 90 Q 290 105 250 185",
    positionClass: "top-3 right-3 sm:top-5 sm:right-5",
  },
  {
    id: "env",
    label: "{{BASE_URL}}",
    sublabel: "Dev · Stage · Prod",
    accent: "#22D3EE",
    readoutTitle: "Environment Variable Resolver",
    readoutLine: "PROD → https://api.example.com (Active)",
    latency: "0.4 ms",
    status: "Resolved",
    arcPath: "M 105 290 Q 200 265 250 205",
    positionClass: "bottom-3 left-3 sm:bottom-5 sm:left-5",
  },
  {
    id: "collections",
    label: "Collections & History",
    sublabel: "Projects → Folders",
    accent: "#8B5CF6",
    readoutTitle: "Unified Workspace Sync",
    readoutLine: "Core API / Users · Saved & logged to history",
    latency: "1.4 KB",
    status: "Synced",
    arcPath: "M 395 290 Q 300 265 250 205",
    positionClass: "bottom-3 right-3 sm:bottom-5 sm:right-5",
  },
];

const LIFECYCLE_PILLS = [
  "Build",
  "Test",
  "Automate",
  "Mock",
  "Document",
  "Monitor",
] as const;

export function HeroHubVisual() {
  const [activeId, setActiveId] = useState<string>("requests");
  const shouldReduceMotion = useReducedMotion();

  const activeNode =
    HUB_NODES.find((node) => node.id === activeId) ?? HUB_NODES[0];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.65, delay: 0.18, ease: EASE_OUT_EXPO }}
      className="relative w-full max-w-[580px] mx-auto"
    >
      {/* Subtle radial backlight */}
      <div
        aria-hidden="true"
        className="absolute -inset-6 rounded-full bg-[radial-gradient(circle_at_50%_45%,rgba(139,92,246,0.20),rgba(34,211,238,0.08)_45%,transparent_72%)] blur-2xl pointer-events-none"
      />

      <div className="relative rounded-[18px] bg-panel/90 backdrop-blur-md border border-line panel-bevel overflow-hidden">
        {/* Top Chrome */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-line bg-sidebar/90">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#EF4444]/70" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]/70" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#22C55E]/70" />
            <span className="ml-2 text-[11px] font-mono text-ink-muted">
              apihub · unified-topology
            </span>
          </div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-brand-cyan">
            <Activity className="w-3 h-3" aria-hidden="true" />
            <span>Interactive Hub</span>
          </span>
        </div>

        {/* Interactive Convergence Canvas */}
        <div className="relative h-[340px] sm:h-[370px] bg-canvas-deep/80 bg-grid-pattern overflow-hidden">
          {/* Curved SVG Arcs (Principle 7: Moving in Arcs) */}
          <svg
            viewBox="0 0 500 380"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="absolute inset-0 w-full h-full pointer-events-none"
          >
            <defs>
              <linearGradient id="hub-arc-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#22D3EE" stopOpacity="0.95" />
              </linearGradient>
            </defs>

            {HUB_NODES.map((node) => {
              const isActive = node.id === activeId;
              return (
                <g key={node.id}>
                  <path
                    d={node.arcPath}
                    fill="none"
                    stroke={isActive ? "url(#hub-arc-grad)" : "rgba(148,163,184,0.16)"}
                    strokeWidth={isActive ? 2.2 : 1.2}
                    strokeDasharray={isActive ? "none" : "4 4"}
                  />
                  {isActive && !shouldReduceMotion && (
                    <motion.circle
                      r="4"
                      fill="#22D3EE"
                      initial={{ offsetDistance: "0%", opacity: 0.2 }}
                      animate={{ offsetDistance: "100%", opacity: [0.2, 1, 0.2] }}
                      transition={{
                        duration: 1.8,
                        repeat: Infinity,
                        ease: [0.45, 0, 0.55, 1],
                      }}
                      style={{
                        offsetPath: `path("${node.arcPath}")`,
                      }}
                    />
                  )}
                </g>
              );
            })}
          </svg>

          {/* 4 Converging Operation Nodes */}
          {HUB_NODES.map((node) => {
            const isActive = node.id === activeId;
            return (
              <motion.button
                key={node.id}
                type="button"
                onClick={() => setActiveId(node.id)}
                onMouseEnter={() => setActiveId(node.id)}
                {...tactileChipMotion}
                className={`absolute ${node.positionClass} z-10 max-w-[175px] sm:max-w-[205px] text-left rounded-[11px] px-3 py-2.5 border transition-colors duration-150 focus-ring ${
                  isActive
                    ? "bg-elevated/95 border-brand-cyan/60 shadow-[0_12px_28px_-12px_rgba(34,211,238,0.45)]"
                    : "bg-panel/85 border-line hover:border-ink-subtle/60"
                }`}
              >
                <div className="flex items-center gap-2 mb-1">
                  {node.method ? (
                    <MethodBadge method={node.method} compact />
                  ) : node.id === "env" ? (
                    <KeyRound
                      className="w-3.5 h-3.5 text-brand-cyan shrink-0"
                      aria-hidden="true"
                    />
                  ) : (
                    <FolderGit2
                      className="w-3.5 h-3.5 text-brand-purple shrink-0"
                      aria-hidden="true"
                    />
                  )}
                  <span className="text-[11px] font-mono text-ink-muted truncate">
                    {node.sublabel}
                  </span>
                </div>
                <div className="text-[12px] font-mono font-medium text-ink-primary truncate">
                  {node.label}
                </div>
              </motion.button>
            );
          })}

          {/* Central Unified Hub Core */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
            <motion.div
              key={activeNode.id}
              initial={{ scale: 0.94 }}
              animate={{ scale: 1 }}
              transition={SPRING_FOLLOW_THROUGH}
              className="relative w-[132px] h-[132px] sm:w-[146px] sm:h-[146px] rounded-[24px] bg-gradient-to-br from-elevated via-panel to-sidebar border border-white/20 shadow-[0_0_50px_-10px_rgba(139,92,246,0.55)] flex flex-col items-center justify-center text-center p-3"
            >
              {/* Subtle outer ring */}
              <div
                aria-hidden="true"
                className="absolute -inset-2 rounded-[28px] border border-brand-purple/25 pointer-events-none"
              />
              <div className="w-9 h-9 rounded-[10px] bg-brand-purple/20 border border-brand-purple/40 flex items-center justify-center mb-2 text-brand-cyan">
                <Layers className="w-4 h-4" aria-hidden="true" />
              </div>
              <span className="font-display text-[14px] font-semibold tracking-tight text-ink-primary">
                APIHub Core
              </span>
              <span className="text-[10px] font-mono text-brand-cyan mt-0.5 tabular-nums">
                {activeNode.status} · {activeNode.latency}
              </span>
            </motion.div>
          </div>
        </div>

        {/* Live Telemetry Readout Bar (Principle 8 Secondary Action + Principle 10 Executed Feedback) */}
        <div className="px-4 py-3.5 border-t border-line bg-sidebar/95">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeNode.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16, ease: EASE_SNAPPY }}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-2"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2 text-[11px] font-mono text-ink-muted">
                  <Terminal className="w-3 h-3 text-brand-purple shrink-0" aria-hidden="true" />
                  <span>{activeNode.readoutTitle}</span>
                </div>
                <p className="text-[12px] font-mono text-ink-primary truncate mt-0.5">
                  {activeNode.readoutLine}
                </p>
              </div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[7px] bg-[#22C55E]/12 border border-[#22C55E]/25 text-[#4ADE80] text-[11px] font-mono shrink-0 self-start sm:self-center">
                <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{activeNode.status}</span>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Lifecycle Ribbon */}
          <div className="mt-3 pt-2.5 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-1.5">
            {LIFECYCLE_PILLS.map((stage, idx) => (
              <div
                key={stage}
                className="inline-flex items-center gap-1 text-[10px] font-mono text-ink-muted"
              >
                <span
                  className={
                    idx === 0
                      ? "text-ink-primary font-medium"
                      : "text-ink-muted"
                  }
                >
                  {stage}
                </span>
                {idx < LIFECYCLE_PILLS.length - 1 && (
                  <Send className="w-2.5 h-2.5 text-ink-subtle/60" aria-hidden="true" />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
