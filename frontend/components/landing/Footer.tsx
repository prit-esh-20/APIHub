"use client";

import { ArrowRight } from "lucide-react";
import { FOOTER_GROUPS } from "./data";
import { BrandLogo } from "./Primitives";

const LIFECYCLE_LABELS = [
  "Build",
  "Test",
  "Automate",
  "Mock",
  "Document",
  "Monitor",
] as const;

export function Footer({
  onOpenInfo,
}: {
  onOpenInfo: (key: string) => void;
}) {
  return (
    <footer className="bg-bone border-t border-border-light py-14 sm:py-16">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-8 lg:gap-6 pb-12 border-b border-border-light">
          {/* Brand Column */}
          <div className="col-span-2 sm:col-span-3 lg:col-span-2 pr-4">
            <BrandLogo showTag />
            <p className="mt-3 text-[14px] text-graphite font-medium">
              Your APIs. One Hub.
            </p>
            <p className="mt-2 text-[13px] text-graphite-muted leading-relaxed max-w-[19rem]">
              Unified API development workspace for building requests, organizing
              collections, resolving environments, and inspecting responses.
            </p>
            <div className="mt-4 inline-flex items-center gap-2 px-2.5 py-1 rounded-[7px] bg-surface border border-border-light text-[11px] font-mono text-graphite">
              <span className="w-1.5 h-1.5 rounded-full bg-[#15803D]" aria-hidden="true" />
              <span>Beta Workspace | All systems ready</span>
            </div>
          </div>

          {/* 5 Structured Link Sections: Product, Features, Resources, Company, Legal */}
          {Object.entries(FOOTER_GROUPS).map(([group, links]) => (
            <div key={group}>
              <h3 className="text-[11px] font-mono font-semibold uppercase tracking-[0.1em] text-graphite mb-3.5">
                {group}
              </h3>
              <ul className="space-y-2.5">
                {links.map((item) => (
                  <li key={item.label}>
                    {"href" in item ? (
                      <a
                        href={item.href}
                        className="text-[13px] text-graphite-muted hover:text-graphite transition-colors focus-ring rounded"
                      >
                        {item.label}
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onOpenInfo(item.modalKey)}
                        className="text-[13px] text-graphite-muted hover:text-graphite transition-colors text-left focus-ring rounded"
                      >
                        {item.label}
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Legal & Meta Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[12px] font-mono text-graphite-muted">
          <p>Copyright {new Date().getFullYear()} APIHub. All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-1.5">
            {LIFECYCLE_LABELS.map((label, idx) => (
              <span key={label} className="inline-flex items-center gap-1.5">
                <span className={idx === 0 ? "text-graphite font-medium" : ""}>
                  {label}
                </span>
                {idx < LIFECYCLE_LABELS.length - 1 && (
                  <ArrowRight className="w-3 h-3 text-ignition" aria-hidden="true" />
                )}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
