"use client";

import { FOOTER_GROUPS } from "./data";
import { BrandLogo } from "./Primitives";

export function Footer({
  onOpenInfo,
}: {
  onOpenInfo: (key: string) => void;
}) {
  return (
    <footer className="bg-canvas border-t border-line py-14 sm:py-16">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-8 lg:gap-6 pb-12 border-b border-line">
          {/* Brand Column */}
          <div className="col-span-2 sm:col-span-3 lg:col-span-2 pr-4">
            <BrandLogo showTag />
            <p className="mt-3 text-[14px] text-ink-secondary font-medium">
              Your APIs. One Hub.
            </p>
            <p className="mt-2 text-[13px] text-ink-muted leading-relaxed max-w-[19rem]">
              Unified API development workspace for building requests, organizing
              collections, resolving environments, and inspecting responses.
            </p>
            <div className="mt-4 inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-panel border border-line text-[11px] font-mono text-ink-secondary">
              <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E]" aria-hidden="true" />
              <span>Beta Workspace · All systems ready</span>
            </div>
          </div>

          {/* 5 Structured Link Sections: Product, Features, Resources, Company, Legal */}
          {Object.entries(FOOTER_GROUPS).map(([group, links]) => (
            <div key={group}>
              <h3 className="text-[11px] font-mono font-semibold uppercase tracking-[0.1em] text-ink-primary mb-3.5">
                {group}
              </h3>
              <ul className="space-y-2.5">
                {links.map((item) => (
                  <li key={item.label}>
                    {"href" in item ? (
                      <a
                        href={item.href}
                        className="text-[13px] text-ink-muted hover:text-ink-primary transition-colors focus-ring rounded"
                      >
                        {item.label}
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onOpenInfo(item.modalKey)}
                        className="text-[13px] text-ink-muted hover:text-ink-primary transition-colors text-left focus-ring rounded"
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
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[12px] font-mono text-ink-subtle">
          <p>© {new Date().getFullYear()} APIHub. All rights reserved.</p>
          <p>Build → Test → Automate → Mock → Document → Monitor</p>
        </div>
      </div>
    </footer>
  );
}
