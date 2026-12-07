"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Activity,
  CheckCircle2,
  Clock,
  FileText,
  FlaskConical,
  FolderTree,
  GitBranch,
  KeyRound,
  Send,
  Server,
  ShieldCheck,
  TerminalSquare,
  Variable,
} from "lucide-react";
import {
  BETA_CAPABILITIES,
  ENVIRONMENTS,
  ROADMAP_CAPABILITIES,
  type EnvironmentKey,
  type HttpMethod,
} from "./data";
import {
  poseRevealVariants,
  SPRING_FOLLOW_THROUGH,
  stagedContainerVariants,
  tactileChipMotion,
  VIEWPORT_ONCE,
} from "./motion";
import {
  AvailabilityBadge,
  MethodBadge,
  SectionHeader,
} from "./Primitives";

const MINI_METHOD_PATHS: Record<HttpMethod, string> = {
  GET: "/v1/users?limit=20",
  POST: "/v1/auth/login",
  PUT: "/v1/users/usr_0192a",
  PATCH: "/v1/projects/core-api",
  DELETE: "/v1/sessions/ses_8841",
};

const ROADMAP_ICONS: Record<string, typeof FlaskConical> = {
  "api-testing": FlaskConical,
  "workflow-automation": GitBranch,
  "api-mocking": Server,
  documentation: FileText,
  monitoring: Activity,
};

export function Features() {
  const [miniMethod, setMiniMethod] = useState<HttpMethod>("GET");
  const [miniEnv, setMiniEnv] = useState<EnvironmentKey>("development");
  const [miniAuth, setMiniAuth] = useState<"No Auth" | "Bearer Token" | "Basic Auth">(
    "Bearer Token"
  );

  const [reqBuilder, collections, environments, responseViewer, authCap, historyCap] =
    BETA_CAPABILITIES;

  return (
    <section id="features" className="py-20 sm:py-24 lg:py-28 bg-bone">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Core capabilities"
          title="Everything you need in beta, architected for what comes next"
          description="APIHub ships a focused, fast API development core today, and cleanly separates available beta tools from upcoming lifecycle phases."
        />

        {/* Group A: Available in Current Beta (Asymmetric Bento Layout) */}
        <div className="mb-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <AvailabilityBadge availability="beta" label="Available in Current Beta" />
            <span className="text-[13px] text-graphite-muted hidden sm:inline">
              Core MVP workspace capabilities
            </span>
          </div>
        </div>

        <motion.div
          variants={stagedContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="grid grid-cols-1 lg:grid-cols-12 gap-5"
        >
          {/* 1. API Request Builder (Wide Featured Bento - 7 cols) */}
          <motion.article
            variants={poseRevealVariants}
            className="lg:col-span-7 rounded-[16px] bg-surface border border-border-light card-bevel p-6 flex flex-col justify-between hover:border-orange-border transition-colors"
          >
            <div>
              <div className="flex items-center justify-between gap-3 mb-4">
                <div className="w-10 h-10 rounded-[10px] bg-orange-pale border border-orange-border flex items-center justify-center text-ignition">
                  <Send className="w-4 h-4" aria-hidden="true" />
                </div>
                <AvailabilityBadge availability="beta" />
              </div>

              <h3 className="font-display text-[20px] font-semibold text-graphite mb-2">
                {reqBuilder.title}
              </h3>
              <p className="text-[14px] text-graphite-muted leading-relaxed max-w-[34rem]">
                {reqBuilder.summary}
              </p>
            </div>

            {/* Interactive Micro-Demo */}
            <div className="mt-6 rounded-[12px] bg-soft-bone border border-border-light p-3.5">
              <div className="flex flex-wrap items-center gap-1.5 mb-3">
                {(["GET", "POST", "PUT", "PATCH", "DELETE"] as HttpMethod[]).map(
                  (m) => {
                    const active = miniMethod === m;
                    return (
                      <motion.button
                        key={m}
                        type="button"
                        onClick={() => setMiniMethod(m)}
                        {...tactileChipMotion}
                        className={`px-2.5 py-1 rounded-[7px] text-[11px] font-mono font-semibold border transition-colors focus-ring ${
                          active
                            ? "bg-surface text-graphite border-ignition"
                            : "bg-surface text-graphite-muted border-border-light hover:text-graphite"
                        }`}
                      >
                        {m}
                      </motion.button>
                    );
                  }
                )}
              </div>
              <div className="flex items-center gap-2.5 px-3 py-2 rounded-[8px] bg-surface border border-border-light overflow-x-auto">
                <MethodBadge method={miniMethod} compact />
                <span className="text-[12px] font-mono text-graphite whitespace-nowrap">
                  <span className="text-ignition">&#123;&#123;BASE_URL&#125;&#125;</span>
                  {MINI_METHOD_PATHS[miniMethod]}
                </span>
              </div>
            </div>
          </motion.article>

          {/* 2. Collections Management (5 cols) */}
          <motion.article
            variants={poseRevealVariants}
            className="lg:col-span-5 rounded-[16px] bg-surface border border-border-light card-bevel p-6 flex flex-col justify-between hover:border-graphite-subtle transition-colors"
          >
            <div>
              <div className="flex items-center justify-between gap-3 mb-4">
                <div className="w-10 h-10 rounded-[10px] bg-soft-bone border border-border-light flex items-center justify-center text-graphite">
                  <FolderTree className="w-4 h-4" aria-hidden="true" />
                </div>
                <AvailabilityBadge availability="beta" />
              </div>
              <h3 className="font-display text-[20px] font-semibold text-graphite mb-2">
                {collections.title}
              </h3>
              <p className="text-[14px] text-graphite-muted leading-relaxed">
                {collections.summary}
              </p>
            </div>

            {/* Hierarchy Visual */}
            <div className="mt-6 rounded-[12px] bg-soft-bone border border-border-light p-3.5 font-mono text-[12px] space-y-1.5">
              <div className="text-graphite font-medium">
                Project: Payments Core API
              </div>
              <div className="pl-3 border-l border-border-light space-y-1.5">
                <div className="text-graphite-muted">Collection: Auth and Users</div>
                <div className="pl-3 border-l border-border-light space-y-1">
                  <div className="flex items-center gap-2 text-graphite">
                    <MethodBadge method="POST" compact />
                    <span className="truncate">/v1/auth/login</span>
                  </div>
                  <div className="flex items-center gap-2 text-graphite">
                    <MethodBadge method="GET" compact />
                    <span className="truncate">/v1/users</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.article>

          {/* 3. Environment Variables (4 cols) */}
          <motion.article
            variants={poseRevealVariants}
            className="lg:col-span-4 rounded-[16px] bg-surface border border-border-light card-bevel p-6 flex flex-col justify-between hover:border-graphite-subtle transition-colors"
          >
            <div>
              <div className="flex items-center justify-between gap-3 mb-4">
                <div className="w-10 h-10 rounded-[10px] bg-[#ECFDF3] border border-[#BBF7D0] flex items-center justify-center text-[#15803D]">
                  <Variable className="w-4 h-4" aria-hidden="true" />
                </div>
                <AvailabilityBadge availability="beta" />
              </div>
              <h3 className="font-display text-[19px] font-semibold text-graphite mb-2">
                {environments.title}
              </h3>
              <p className="text-[14px] text-graphite-muted leading-relaxed">
                {environments.summary}
              </p>
            </div>

            <div className="mt-5 rounded-[12px] bg-soft-bone border border-border-light p-3">
              <div className="grid grid-cols-3 gap-1 mb-2.5">
                {(Object.keys(ENVIRONMENTS) as EnvironmentKey[]).map((key) => {
                  const active = miniEnv === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setMiniEnv(key)}
                      className={`relative py-1 rounded-[6px] text-[10px] font-mono font-medium transition-colors focus-ring ${
                        active ? "text-graphite" : "text-graphite-muted hover:text-graphite"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="bento-env-pill"
                          transition={SPRING_FOLLOW_THROUGH}
                          className="absolute inset-0 rounded-[6px] bg-surface border border-border-light shadow-[0_1px_2px_rgba(23,24,27,0.06)]"
                        />
                      )}
                      <span className="relative z-10">{ENVIRONMENTS[key].shortLabel}</span>
                    </button>
                  );
                })}
              </div>
              <div className="text-[11px] font-mono text-graphite truncate px-2 py-1.5 rounded bg-surface border border-border-light">
                BASE_URL = {ENVIRONMENTS[miniEnv].baseUrl}
              </div>
            </div>
          </motion.article>

          {/* 4. Response Viewer (4 cols) */}
          <motion.article
            variants={poseRevealVariants}
            className="lg:col-span-4 rounded-[16px] bg-surface border border-border-light card-bevel p-6 flex flex-col justify-between hover:border-graphite-subtle transition-colors"
          >
            <div>
              <div className="flex items-center justify-between gap-3 mb-4">
                <div className="w-10 h-10 rounded-[10px] bg-soft-bone border border-border-light flex items-center justify-center text-graphite">
                  <TerminalSquare className="w-4 h-4" aria-hidden="true" />
                </div>
                <AvailabilityBadge availability="beta" />
              </div>
              <h3 className="font-display text-[19px] font-semibold text-graphite mb-2">
                {responseViewer.title}
              </h3>
              <p className="text-[14px] text-graphite-muted leading-relaxed">
                {responseViewer.summary}
              </p>
            </div>

            <div className="mt-5 rounded-[12px] bg-soft-bone border border-border-light p-3 font-mono text-[11px]">
              <div className="flex items-center gap-2 mb-2 tabular-nums">
                <span className="px-2 py-0.5 rounded bg-[#ECFDF3] text-[#15803D] border border-[#BBF7D0]">
                  200 OK
                </span>
                <span className="text-graphite-muted">118 ms</span>
                <span className="text-graphite-muted ml-auto">1.42 KB</span>
              </div>
              <div className="text-graphite leading-relaxed">
                {`{ "status": "success", "count": 42 }`}
              </div>
            </div>
          </motion.article>

          {/* 5. Authentication (4 cols) */}
          <motion.article
            variants={poseRevealVariants}
            className="lg:col-span-4 rounded-[16px] bg-surface border border-border-light card-bevel p-6 flex flex-col justify-between hover:border-orange-border transition-colors"
          >
            <div>
              <div className="flex items-center justify-between gap-3 mb-4">
                <div className="w-10 h-10 rounded-[10px] bg-orange-pale border border-orange-border flex items-center justify-center text-ignition">
                  <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                </div>
                <AvailabilityBadge availability="beta" />
              </div>
              <h3 className="font-display text-[19px] font-semibold text-graphite mb-2">
                {authCap.title}
              </h3>
              <p className="text-[14px] text-graphite-muted leading-relaxed">
                {authCap.summary}
              </p>
            </div>

            <div className="mt-5 rounded-[12px] bg-soft-bone border border-border-light p-3">
              <div className="flex flex-wrap gap-1.5 mb-2">
                {(["No Auth", "Bearer Token", "Basic Auth"] as const).map(
                  (authMode) => {
                    const active = miniAuth === authMode;
                    return (
                      <button
                        key={authMode}
                        type="button"
                        onClick={() => setMiniAuth(authMode)}
                        className={`px-2 py-1 rounded-[6px] text-[10px] font-mono border transition-colors focus-ring ${
                          active
                            ? "bg-orange-pale text-ignition border-orange-border font-semibold"
                            : "bg-surface text-graphite-muted border-border-light hover:text-graphite"
                        }`}
                      >
                        {authMode}
                      </button>
                    );
                  }
                )}
              </div>
              <div className="flex items-center gap-1.5 text-[11px] font-mono text-graphite truncate">
                <KeyRound className="w-3 h-3 text-ignition shrink-0" aria-hidden="true" />
                <span className="truncate">
                  {miniAuth === "No Auth"
                    ? "Public endpoint | No credentials attached"
                    : miniAuth === "Bearer Token"
                    ? "Authorization: Bearer {{TOKEN}}"
                    : "Authorization: Basic base64(user:pass)"}
                </span>
              </div>
            </div>
          </motion.article>

          {/* 6. Request History (Full-width horizontal band - 12 cols) */}
          <motion.article
            variants={poseRevealVariants}
            className="lg:col-span-12 rounded-[16px] bg-surface border border-border-light card-bevel p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6 hover:border-graphite-subtle transition-colors"
          >
            <div className="max-w-[28rem]">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-9 h-9 rounded-[9px] bg-soft-bone border border-border-light flex items-center justify-center text-graphite">
                  <Clock className="w-4 h-4" aria-hidden="true" />
                </div>
                <AvailabilityBadge availability="beta" />
              </div>
              <h3 className="font-display text-[20px] font-semibold text-graphite mb-1.5">
                {historyCap.title}
              </h3>
              <p className="text-[14px] text-graphite-muted leading-relaxed">
                {historyCap.summary}
              </p>
            </div>

            <div className="flex-1 grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { method: "GET" as HttpMethod, path: "/v1/users", status: "200 OK", ms: "118 ms" },
                { method: "POST" as HttpMethod, path: "/v1/auth/login", status: "201 Created", ms: "146 ms" },
                { method: "PATCH" as HttpMethod, path: "/v1/projects/core", status: "200 OK", ms: "94 ms" },
              ].map((entry) => (
                <div
                  key={entry.path}
                  className="rounded-[11px] bg-soft-bone border border-border-light p-3 font-mono text-[11px]"
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <MethodBadge method={entry.method} compact />
                    <span className="text-[#15803D] font-medium tabular-nums">
                      {entry.ms}
                    </span>
                  </div>
                  <div className="text-graphite truncate">{entry.path}</div>
                  <div className="text-graphite-muted mt-1 flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3 text-[#15803D]" aria-hidden="true" />
                    <span>{entry.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.article>
        </motion.div>

        {/* Group B: Upcoming Roadmap Capabilities (Explicitly Distinguished) */}
        <div id="roadmap" className="mt-16 pt-12 border-t border-border-light">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-7">
            <div>
              <div className="flex items-center gap-2.5 mb-2">
                <AvailabilityBadge availability="upcoming" label="Upcoming Roadmap" />
                <span className="text-[12px] font-mono text-graphite-muted">
                  V1.1 to V2 | Planned Phases
                </span>
              </div>
              <h3 className="font-display text-[22px] sm:text-[26px] font-semibold tracking-tight text-graphite">
                Expanding into the full API lifecycle
              </h3>
            </div>
            <p className="text-[13px] text-graphite-muted max-w-[26rem]">
              These capabilities are part of the documented APIHub product roadmap
              and are clearly marked as upcoming, not yet live in the Beta.
            </p>
          </div>

          <motion.div
            variants={stagedContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4"
          >
            {ROADMAP_CAPABILITIES.map((cap) => {
              const Icon = ROADMAP_ICONS[cap.id] ?? Activity;
              return (
                <motion.article
                  key={cap.id}
                  variants={poseRevealVariants}
                  className="rounded-[14px] bg-soft-bone border border-dashed border-border-light p-5 flex flex-col justify-between hover:border-graphite-subtle transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3.5">
                      <div
                        className="w-9 h-9 rounded-[9px] bg-surface border border-border-light flex items-center justify-center"
                        style={{ color: cap.accentHex }}
                      >
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </div>
                      <span className="text-[10px] font-mono font-medium px-2 py-0.5 rounded-[6px] bg-surface text-graphite-muted border border-border-light">
                        {cap.roadmapVersion}
                      </span>
                    </div>
                    <h4 className="font-display text-[16px] font-semibold text-graphite mb-1.5">
                      {cap.title}
                    </h4>
                    <p className="text-[13px] text-graphite-muted leading-relaxed">
                      {cap.summary}
                    </p>
                  </div>

                  <ul className="mt-4 pt-3 border-t border-border-light space-y-1.5">
                    {cap.details.map((detail) => (
                      <li
                        key={detail}
                        className="text-[11px] font-mono text-graphite-muted flex items-center gap-1.5"
                      >
                        <span
                          className="w-1 h-1 rounded-full shrink-0"
                          style={{ backgroundColor: cap.accentHex }}
                          aria-hidden="true"
                        />
                        <span className="truncate">{detail}</span>
                      </li>
                    ))}
                  </ul>
                </motion.article>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
