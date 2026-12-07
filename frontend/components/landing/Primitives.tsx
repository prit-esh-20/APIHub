"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import type { HttpMethod } from "./data";
import {
  poseRevealVariants,
  stagedContainerVariants,
  tactileButtonMotion,
  VIEWPORT_ONCE,
} from "./motion";

const METHOD_STYLES: Record<HttpMethod, string> = {
  GET: "bg-[#ECFDF3] text-[#15803D] border-[#BBF7D0]",
  POST: "bg-orange-pale text-[#C2410C] border-orange-border",
  PUT: "bg-[#FEF3C7] text-[#92400E] border-[#FDE68A]",
  PATCH: "bg-soft-bone text-graphite border-border-light",
  DELETE: "bg-[#FEF2F2] text-[#B91C1C] border-[#FECACA]",
};

export function MethodBadge({
  method,
  compact = false,
}: {
  method: HttpMethod;
  compact?: boolean;
}) {
  return (
    <span
      className={`inline-flex items-center justify-center font-mono font-semibold border rounded-[6px] tracking-tight shrink-0 ${
        compact
          ? "px-1.5 py-0.5 text-[10px] min-w-[46px]"
          : "px-2 py-0.5 text-[11px] min-w-[54px]"
      } ${METHOD_STYLES[method]}`}
    >
      {method}
    </span>
  );
}

export function AvailabilityBadge({
  availability,
  label,
}: {
  availability: "beta" | "upcoming";
  label?: string;
}) {
  if (availability === "beta") {
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-[6px] text-[11px] font-mono font-medium bg-[#ECFDF3] text-[#15803D] border border-[#BBF7D0]">
        <span className="w-1.5 h-1.5 rounded-full bg-[#15803D]" aria-hidden="true" />
        {label ?? "Current Beta"}
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-[6px] text-[11px] font-mono font-medium bg-soft-bone text-graphite-muted border border-border-light">
      <span className="w-1.5 h-1.5 rounded-full bg-graphite-muted" aria-hidden="true" />
      {label ?? "Planned"}
    </span>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
}: {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}) {
  return (
    <motion.div
      variants={stagedContainerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      className={
        align === "center"
          ? "max-w-[44rem] mx-auto text-center mb-12 md:mb-16"
          : "max-w-[42rem] mb-12 md:mb-16"
      }
    >
      <motion.div variants={poseRevealVariants}>
        <span className="inline-flex items-center gap-2 text-[12px] font-mono font-medium uppercase tracking-[0.12em] text-ignition mb-3">
          <span className="w-4 h-px bg-ignition" aria-hidden="true" />
          {eyebrow}
        </span>
      </motion.div>

      <motion.h2
        variants={poseRevealVariants}
        className="font-display text-[32px] sm:text-[40px] lg:text-[44px] leading-[1.12] font-semibold tracking-[-0.025em] text-graphite text-balance"
      >
        {title}
      </motion.h2>

      {description && (
        <motion.p
          variants={poseRevealVariants}
          className="mt-4 text-[16px] sm:text-[17px] leading-[1.6] text-graphite-muted"
        >
          {description}
        </motion.p>
      )}
    </motion.div>
  );
}

export function TactileButton({
  children,
  variant = "primary",
  size = "md",
  onClick,
  href,
  className = "",
  type = "button",
  ariaLabel,
  disabled = false,
}: {
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  onClick?: () => void;
  href?: string;
  className?: string;
  type?: "button" | "submit";
  ariaLabel?: string;
  disabled?: boolean;
}) {
  const sizeClasses = {
    sm: "h-9 px-3.5 text-[13px]",
    md: "h-10 px-5 text-[14px]",
    lg: "h-12 px-6 text-[15px]",
  }[size];

  const variantClasses = {
    primary:
      "bg-ignition hover:bg-ignition-hover active:bg-ignition-active text-white border border-ignition shadow-[0_1px_2px_rgba(23,24,27,0.12)]",
    secondary:
      "bg-surface hover:bg-soft-bone text-graphite border border-border-light",
    ghost:
      "bg-transparent hover:bg-soft-bone text-graphite-muted hover:text-graphite border border-transparent",
  }[variant];

  const sharedClass = `inline-flex items-center justify-center gap-2 rounded-[9px] font-medium whitespace-nowrap transition-colors duration-150 focus-ring disabled:opacity-50 disabled:pointer-events-none ${sizeClasses} ${variantClasses} ${className}`;

  if (href) {
    return (
      <motion.a
        href={href}
        onClick={onClick}
        aria-label={ariaLabel}
        className={sharedClass}
        {...tactileButtonMotion}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      className={sharedClass}
      {...tactileButtonMotion}
    >
      {children}
    </motion.button>
  );
}

export function BrandLogo({ showTag = false }: { showTag?: boolean }) {
  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <div className="relative w-8 h-8 rounded-[8px] bg-graphite border border-graphite-deep flex items-center justify-center">
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="text-surface"
        >
          <path
            d="M12 3L20 7.5V16.5L12 21L4 16.5V7.5L12 3Z"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="12" r="2.5" fill="#FF5A1F" />
          <path
            d="M12 3V9.5M20 7.5L14.2 10.8M4 16.5L9.8 13.2"
            stroke="#ECE8E1"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      </div>
      <span className="font-display text-[17px] font-semibold tracking-[-0.02em] text-graphite">
        APIHub
      </span>
      {showTag && (
        <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-[6px] text-[10px] font-mono font-semibold uppercase tracking-wider bg-orange-pale text-ignition border border-orange-border">
          Beta
        </span>
      )}
    </div>
  );
}
