"use client";

import { useState } from "react";
import { MotionConfig } from "framer-motion";
import {
  AuthPreviewModal,
  type AuthModalMode,
} from "../components/landing/AuthPreviewModal";
import { Features } from "../components/landing/Features";
import { FinalCTA } from "../components/landing/FinalCTA";
import { Footer } from "../components/landing/Footer";
import { Hero } from "../components/landing/Hero";
import { HowItWorks } from "../components/landing/HowItWorks";
import { InfoModal } from "../components/landing/InfoModal";
import { Lifecycle } from "../components/landing/Lifecycle";
import { Navbar } from "../components/landing/Navbar";
import { ProductPreview } from "../components/landing/ProductPreview";

export default function LandingPage() {
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<AuthModalMode>("signup");
  const [infoKey, setInfoKey] = useState<string | null>(null);

  const handleOpenAuth = (mode: AuthModalMode) => {
    setAuthMode(mode);
    setAuthModalOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-canvas text-ink-primary flex flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-[8px] focus:bg-brand-purple focus:text-white focus:text-[13px] focus:font-medium"
        >
          Skip to main content
        </a>

        <Navbar onOpenAuth={handleOpenAuth} />

        <main id="main-content" className="flex-1">
          <Hero onOpenAuth={handleOpenAuth} />
          <ProductPreview />
          <Features />
          <Lifecycle />
          <HowItWorks />
          <FinalCTA onOpenAuth={handleOpenAuth} />
        </main>

        <Footer onOpenInfo={(key) => setInfoKey(key)} />

        <AuthPreviewModal
          isOpen={authModalOpen}
          initialMode={authMode}
          onClose={() => setAuthModalOpen(false)}
        />

        <InfoModal entryKey={infoKey} onClose={() => setInfoKey(null)} />
      </div>
    </MotionConfig>
  );
}
