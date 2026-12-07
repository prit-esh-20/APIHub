"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Activity,
  ArrowRight,
  FolderGit2,
  KeyRound,
  Layers,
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
    readoutTitle: "Session and Auth Injection",
    readoutLine: "Authorization: Bearer {{TOKEN}} | Validated",
    latency: "94 ms",
    status: "201 Created",
    arcPath: "M 395 90 Q 290 105 250 185",
    positionClass: "top-3 right-3 sm:top-5 sm:right-5",
  },
  {
    id: "env",
    label: "{{BASE_URL}}",
    sublabel: "Dev / Stage / Prod",
    readoutTitle: "Environment Variable Resolver",
    readoutLine: "PROD -> https://api.example.com (Active)",
    latency: "0.4 ms",
    status: "Resolved",
    arcPath: "M 105 290 Q 200 265 250 205",
    positionClass: "bottom-3 left-3 sm:bottom-5 sm:left-5",
  },
  {
    id: "collections",
    label: "Collections & History",
    sublabel: "Projects / Folders",
    readoutTitle: "Unified Workspace Sync",
    readoutLine: "Core API / Users | Saved and logged to history",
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
      <div className="relative rounded-[18px] bg-surface border border-border-light panel-bevel overflow-hidden">
        {/* Top Chrome */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-border-light bg-soft-bone">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-border-light border border-graphite-subtle/40" />
            <span className="w-2.5 h-2.5 rounded-full bg-border-light border border-graphite-subtle/40" />
            <span className="w-2.5 h-2.5 rounded-full bg-ignition" />
            <span className="ml-2 text-[11px] font-mono text-graphite-muted">
              apihub / unified-topology
            </span>
          </div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-medium text-ignition">
            <Activity className="w-3 h-3" aria-hidden="true" />
            <span>Interactive Hub</span>
          </span>
        </div>

        {/* Interactive Convergence Canvas */}
        <div className="relative h-[340px] sm:h-[370px] bg-soft-bone/60 bg-grid-pattern overflow-hidden">
          {/* Curved SVG Arcs (Principle 7: Moving in Arcs) */}
          <svg
            viewBox="0 0 500 380"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="absolute inset-0 w-full h-full pointer-events-none"
          >
            {HUB_NODES.map((node) => {
              const isActive = node.id === activeId;
              return (
                <g key={node.id}>
                  <path
                    d={node.arcPath}
                    fill="none"
                    stroke={isActive ? "#FF5A1F" : "#D9D4CC"}
                    strokeWidth={isActive ? 2.2 : 1.4}
                    strokeDasharray={isActive ? "none" : "4 4"}
                  />
                  {isActive && !shouldReduceMotion && (
                    <motion.circle
                      r="4.5"
                      fill="#FF5A1F"
                      initial={{ offsetDistance: "0%", opacity: 0.2 }}
                      animate={{ offsetDistance: "100%", opacity: [0.3, 1, 0.3] }}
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
                    ? "bg-surface border-ignition shadow-[0_8px_20px_-8px_rgba(23,24,27,0.18)]"
                    : "bg-surface border-border-light hover:border-graphite-subtle"
                }`}
              >
                <div className="flex items-center gap-2 mb-1">
                  {node.method ? (
                    <MethodBadge method={node.method} compact />
                  ) : node.id === "env" ? (
                    <KeyRound
                      className="w-3.5 h-3.5 text-ignition shrink-0"
                      aria-hidden="true"
                    />
                  ) : (
                    <FolderGit2
                      className="w-3.5 h-3.5 text-graphite shrink-0"
                      aria-hidden="true"
                    />
                  )}
                  <span className="text-[11px] font-mono text-graphite-muted truncate">
                    {node.sublabel}
                  </span>
                </div>
                <div className="text-[12px] font-mono font-medium text-graphite truncate">
                  {node.label}
                </div>
              </motion.button>
            );
          })}

          {/* Central Unified Hub Core (Deep Graphite Strong Contrast Surface) */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
            <motion.div
              key={activeNode.id}
              initial={{ scale: 0.94 }}
              animate={{ scale: 1 }}
              transition={SPRING_FOLLOW_THROUGH}
              className="relative w-[132px] h-[132px] sm:w-[146px] sm:h-[146px] rounded-[22px] bg-graphite-deep border border-graphite shadow-[0_14px_30px_-10px_rgba(23,24,27,0.35)] flex flex-col items-center justify-center text-center p-3"
            >
              <div
                aria-hidden="true"
                className="absolute -inset-2 rounded-[26px] border border-border-light pointer-events-none"
              />
              <div className="w-9 h-9 rounded-[10px] bg-ignition text-white flex items-center justify-center mb-2">
                <Layers className="w-4 h-4" aria-hidden="true" />
              </div>
              <span className="font-display text-[14px] font-semibold tracking-tight text-white">
                APIHub Core
              </span>
              <span className="text-[10px] font-mono text-bone mt-0.5 tabular-nums">
                {activeNode.status} | {activeNode.latency}
              </span>
            </motion.div>
          </div>
        </div>

        {/* Live Telemetry Readout Bar */}
        <div className="px-4 py-3.5 border-t border-border-light bg-surface">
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
                <div className="flex items-center gap-2 text-[11px] font-mono text-graphite-muted">
                  <Terminal className="w-3 h-3 text-ignition shrink-0" aria-hidden="true" />
                  <span>{activeNode.readoutTitle}</span>
                </div>
                <p className="text-[12px] font-mono text-graphite truncate mt-0.5">
                  {activeNode.readoutLine}
                </p>
              </div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[7px] bg-[#ECFDF3] border border-[#BBF7D0] text-[#15803D] text-[11px] font-mono font-medium shrink-0 self-start sm:self-center">
                <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{activeNode.status}</span>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Lifecycle Ribbon */}
          <div className="mt-3 pt-2.5 border-t border-border-light flex flex-wrap items-center justify-between gap-1.5">
            {LIFECYCLE_PILLS.map((stage, idx) => (
              <div
                key={stage}
                className="inline-flex items-center gap-1 text-[10px] font-mono text-graphite-muted"
              >
                <span
                  className={
                    idx === 0
                      ? "text-ignition font-semibold"
                      : "text-graphite-muted"
                  }
                >
                  {stage}
                </span>
                {idx < LIFECYCLE_PILLS.length - 1 && (
                  <ArrowRight className="w-2.5 h-2.5 text-graphite-subtle" aria-hidden="true" />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
