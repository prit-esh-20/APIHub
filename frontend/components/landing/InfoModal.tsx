"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { SPRING_FOLLOW_THROUGH } from "./motion";
import { TactileButton } from "./Primitives";

export interface InfoModalContent {
  title: string;
  badge: string;
  body: string;
  bullets: string[];
}

export const INFO_MODAL_ENTRIES: Record<string, InfoModalContent> = {
  documentation: {
    title: "APIHub Documentation",
    badge: "Beta Guide",
    body: "APIHub is designed around a coherent developer workflow: Projects hold Collections, Folders, Requests, and Environment variables.",
    bullets: [
      "HTTP Methods: GET, POST, PUT, PATCH, DELETE",
      "Variables: {{BASE_URL}} and {{TOKEN}} across Development, Staging, Production",
      "Auth Modes: No Auth, Bearer Token, Basic Auth",
    ],
  },
  architecture: {
    title: "Platform Architecture",
    badge: "Engineering",
    body: "APIHub starts as a clean modular monolith: Next.js App Router frontend paired with a TypeScript Express API, PostgreSQL, and Prisma.",
    bullets: [
      "Frontend: Next.js, React, TypeScript, Tailwind CSS, Framer Motion",
      "Planned Backend: Node.js, Express, Zod validation, JWT + HTTP-only cookies",
      "Security-first execution: SSRF protection, URL validation, timeouts and secret masking",
    ],
  },
  changelog: {
    title: "Beta Changelog",
    badge: "Current Beta",
    body: "Public Beta focuses on the essential daily API workspace before expanding into automated testing, workflows, mocking, docs, and monitoring.",
    bullets: [
      "Beta MVP: Request Builder, Collections, Environments, Auth, Response Viewer, History",
      "V1.1 Planned: Automated API Testing and Assertions",
      "V1.2 to V2 Planned: Request Chaining, Visual Workflows, Mocking, Docs, Monitoring",
    ],
  },
  status: {
    title: "System Status",
    badge: "Operational",
    body: "Frontend landing workspace is live. Backend execution workers and scheduled monitoring checks will appear here in V2.",
    bullets: [
      "Web Landing and Workspace Preview: Operational",
      "Backend Execution Engine: Scheduled for backend integration phase",
    ],
  },
  about: {
    title: "About APIHub",
    badge: "Product Vision",
    body: "Developers should not juggle separate tools for sending requests, automating flows, mocking endpoints, writing docs, and monitoring uptime.",
    bullets: [
      "Tagline: Your APIs. One Hub.",
      "Core Principle: Simple on the surface, powerful underneath.",
    ],
  },
  contact: {
    title: "Contact APIHub",
    badge: "Community",
    body: "APIHub is being built iteratively with feedback from full-stack, backend, and QA engineers.",
    bullets: [
      "Use 'Get started free' to preview onboarding for the Beta workspace.",
      "Follow repository milestones for upcoming V1.1 to V2 releases.",
    ],
  },
  privacy: {
    title: "Privacy Policy Overview",
    badge: "Legal",
    body: "APIHub treats environment tokens, headers, and request histories as private workspace data with strict secret-masking practices.",
    bullets: [
      "Session credentials use secure HTTP-only cookies in production",
      "Sensitive environment variables are isolated per workspace",
    ],
  },
  terms: {
    title: "Terms of Service Overview",
    badge: "Legal",
    body: "APIHub is intended for lawful API development, testing, and lifecycle operations on authorized endpoints.",
    bullets: [
      "Prohibits unauthorized scanning or SSRF probing of private infrastructure",
      "Enforces request timeouts and payload size safeguards",
    ],
  },
  security: {
    title: "Security Architecture",
    badge: "Trust & Safety",
    body: "Because APIHub executes user-configured HTTP requests via its backend, strict network and input protections are built into the specification.",
    bullets: [
      "URL validation and SSRF protection against private or internal network targets",
      "Request timeouts, response-size limits and rate limiting",
      "Secret masking, password hashing and HTTP-only cookie auth",
    ],
  },
};

export function InfoModal({
  entryKey,
  onClose,
}: {
  entryKey: string | null;
  onClose: () => void;
}) {
  const entry = entryKey ? INFO_MODAL_ENTRIES[entryKey] : null;

  useEffect(() => {
    if (!entry) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [entry, onClose]);

  return (
    <AnimatePresence>
      {entry && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="info-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-graphite-deep/55"
          />

          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.97 }}
            transition={SPRING_FOLLOW_THROUGH}
            className="relative z-10 w-full max-w-[480px] rounded-[16px] bg-surface border border-border-light panel-bevel p-6 sm:p-7"
          >
            <div className="flex items-center justify-between gap-3 mb-4">
              <span className="px-2.5 py-0.5 rounded-[6px] text-[11px] font-mono font-medium bg-orange-pale text-ignition border border-orange-border">
                {entry.badge}
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close details dialog"
                className="w-9 h-9 rounded-[8px] flex items-center justify-center text-graphite-muted hover:text-graphite hover:bg-soft-bone focus-ring"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <h3
              id="info-modal-title"
              className="font-display text-[22px] font-semibold text-graphite mb-2"
            >
              {entry.title}
            </h3>
            <p className="text-[14px] text-graphite-muted leading-relaxed mb-4">
              {entry.body}
            </p>

            <ul className="space-y-2 mb-6">
              {entry.bullets.map((bullet) => (
                <li
                  key={bullet}
                  className="text-[13px] font-mono text-graphite bg-soft-bone border border-border-light rounded-[8px] px-3 py-2"
                >
                  {bullet}
                </li>
              ))}
            </ul>

            <TactileButton variant="secondary" onClick={onClose} className="w-full">
              Close
            </TactileButton>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
