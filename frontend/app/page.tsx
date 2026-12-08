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
import { HowItWorks } from "../components/landing/HowItWorks";
import { InfoModal } from "../components/landing/InfoModal";
import { Lifecycle } from "../components/landing/Lifecycle";
import { Navbar } from "../components/landing/Navbar";
import { ProductPreview } from "../components/landing/ProductPreview";
import { PendulumHero } from "../components/landing/PendulumHero";
import { SITE } from "@/data/site";
import { FONTS } from "@/data/fonts";

export default function LandingPage() {
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<AuthModalMode>("signup");
  const [infoKey, setInfoKey] = useState<string | null>(null);

  const handleOpenAuth = (mode: AuthModalMode) => {
    setAuthMode(mode);
    setAuthModalOpen(true);
  };

  const hero = {
    questions: SITE.questions,
    answer: SITE.answer,
    answerLink: SITE.answerLink,
    colors: SITE.colors,
    wipe: SITE.wipe,
    speed: SITE.speed,
    tileScale: SITE.tileScale,
    letters: SITE.letters,
    logo: SITE.logo,
    uppercase: SITE.uppercase,
  };

  const c = hero.colors;
  const vars = {
    "--pd-bg": c.bg,
    "--pd-ink": c.ink,
    "--pd-paper": c.paper,
    "--pd-tile": c.tile,
    "--pd-font": FONTS[SITE.font].css
  } as React.CSSProperties;

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-bone text-graphite flex flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-[8px] focus:bg-ignition focus:text-white focus:text-[13px] focus:font-medium"
        >
          Skip to main content
        </a>

        <Navbar onOpenAuth={handleOpenAuth} />

        <main id="main-content" className="flex-1">
          <section id="top" style={vars} className="pendulum-section relative pt-24">
            <PendulumHero {...hero} font={FONTS[SITE.font].css} tracking={FONTS[SITE.font].track}>
              <span className="tagline">{SITE.tagline}</span>
              <a className="site-link" href={SITE.link.href}>{SITE.link.label}</a>
            </PendulumHero>
          </section>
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