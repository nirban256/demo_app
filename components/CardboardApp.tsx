"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { motion, AnimatePresence } from "motion/react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import TimelineDivider from "@/components/TimelineDivider";
import DesktopEditorShowcase from "@/components/DesktopEditorShowcase";
import {
  BentoShowcaseSection,
  CategoryTabsSection,
  FeaturesPillarsSection,
  ThreeStepsSection,
} from "@/components/ShowcaseAndCapabilities";
import PricingSection from "@/components/PricingSection";
import FaqSection from "@/components/FaqSection";
import { MacPage, PluginsPage, RecipesPage } from "@/components/SubPages";
import {
  CheckoutModal,
  DirectorCutModal,
  ExportModal,
  InfoModal,
  LoginModal,
  VideoPreviewModal,
} from "@/components/Modals";
import type {
  AppRoute,
  BillingMode,
  DirectorPlan,
  PricingTier,
  ShowcaseItem,
} from "@/lib/cardboard-data";

function subscribeTheme(callback: () => void) {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });
  return () => observer.disconnect();
}

function getThemeSnapshot() {
  return document.documentElement.classList.contains("dark");
}

function getServerThemeSnapshot() {
  return true;
}

export default function CardboardApp() {
  const [activeRoute, setActiveRoute] = useState<AppRoute>("home");
  const [navLoading, setNavLoading] = useState(false);
  const isDark = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getServerThemeSnapshot
  );
  const [billing, setBilling] = useState<BillingMode>("monthly");
  const [heroPrompt, setHeroPrompt] = useState("");
  const [selectedAspectId, setSelectedAspectId] = useState("auto");

  // Editor & Modal states
  const [generatedPlan, setGeneratedPlan] = useState<DirectorPlan | null>(null);
  const [editorPlan, setEditorPlan] = useState<DirectorPlan | null>(null);
  const [editorRevision, setEditorRevision] = useState(0);
  const [previewItem, setPreviewItem] = useState<ShowcaseItem | null>(null);
  const [exportTitle, setExportTitle] = useState<string | null>(null);
  const [loginOpen, setLoginOpen] = useState(false);
  const [checkoutTier, setCheckoutTier] = useState<PricingTier | null>(null);
  const [infoTopic, setInfoTopic] = useState<string | null>(null);

  // Support Cmd+E / Ctrl+E shortcut to open Export modal
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "e") {
        e.preventDefault();
        setExportTitle("Makers documentary");
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleToggleTheme = () => {
    const nextDark = !isDark;
    document.documentElement.classList.toggle("dark", nextDark);
    try {
      localStorage.setItem("cardboard-theme", nextDark ? "dark" : "light");
    } catch {
      // ignore storage failure
    }
  };

  const handleNavigate = (route: AppRoute) => {
    if (route === activeRoute) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    setNavLoading(true);
    setTimeout(() => {
      setActiveRoute(route);
      window.scrollTo({ top: 0, behavior: "instant" });
      setTimeout(() => setNavLoading(false), 180);
    }, 90);
  };

  const handleRemixOrRecipe = (promptText: string) => {
    setHeroPrompt(promptText);
    handleNavigate("home");
    setTimeout(() => {
      const el = document.getElementById("hero-prompt");
      el?.focus();
    }, 200);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header
        activeRoute={activeRoute}
        onNavigate={handleNavigate}
        isDark={isDark}
        onToggleTheme={handleToggleTheme}
        onOpenLogin={() => setLoginOpen(true)}
        navLoading={navLoading}
      />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          {activeRoute === "home" && (
            <motion.div
              key="home"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            >
              <HeroSection
                prompt={heroPrompt}
                onPromptChange={setHeroPrompt}
                selectedAspectId={selectedAspectId}
                onAspectChange={setSelectedAspectId}
                onPlanGenerated={(plan) => setGeneratedPlan(plan)}
              />

              <TimelineDivider offsetSeconds={0} />

              <BentoShowcaseSection
                onSelectShowcase={(item) => setPreviewItem(item)}
                onNavigate={handleNavigate}
              />

              <TimelineDivider offsetSeconds={65} />

              <ThreeStepsSection
                onOpenExport={(title) => setExportTitle(title)}
              />

              <TimelineDivider offsetSeconds={130} />

              <FeaturesPillarsSection />

              <TimelineDivider offsetSeconds={195} />

              <DesktopEditorShowcase
                key={editorRevision}
                onNavigate={handleNavigate}
                onOpenExport={(title) => setExportTitle(title)}
                externalPlan={editorPlan}
              />

              <TimelineDivider offsetSeconds={260} />

              <CategoryTabsSection />

              <TimelineDivider offsetSeconds={325} />

              <PricingSection
                billing={billing}
                onBillingChange={setBilling}
                onSelectPlan={(tier) => setCheckoutTier(tier)}
              />

              <TimelineDivider offsetSeconds={390} />

              <FaqSection />

              <TimelineDivider offsetSeconds={455} />

              {/* Bottom Horizon CTA */}
              <section className="relative py-20 lg:py-28 px-6 overflow-hidden bg-gradient-to-b from-transparent to-light-primary-container/15 dark:to-dark-primary-container/25">
                <div className="max-w-3xl mx-auto text-center flex flex-col items-center gap-4 relative z-10">
                  <span className="font-mono text-[13px] leading-[18px] font-medium text-light-primary dark:text-dark-primary tabular-nums">
                    00:12
                  </span>
                  <h2 className="font-display text-[36px] leading-[42px] lg:text-[64px] lg:leading-[70px] tracking-[-1px] font-medium text-light-on-surface dark:text-dark-on-surface text-balance">
                    Get started with one prompt.
                  </h2>
                  <button
                    type="button"
                    onClick={() => handleNavigate("pricing")}
                    className="mt-2 inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-light-inverse-surface dark:bg-dark-inverse-surface text-light-inverse-on-surface dark:text-dark-inverse-on-surface font-label text-[14px] leading-[20px] font-semibold transition-transform duration-150 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
                  >
                    Get started
                  </button>
                  <p className="font-label text-[12px] leading-[16px] font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Launch pricing on every plan. Cancel anytime.
                  </p>
                </div>
              </section>
            </motion.div>
          )}

          {activeRoute === "recipes" && (
            <motion.div
              key="recipes"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            >
              <RecipesPage
                onBackHome={() => handleNavigate("home")}
                onUseRecipe={handleRemixOrRecipe}
              />
            </motion.div>
          )}

          {activeRoute === "mac" && (
            <motion.div
              key="mac"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            >
              <MacPage
                onBackHome={() => handleNavigate("home")}
                onNavigate={handleNavigate}
              />
            </motion.div>
          )}

          {activeRoute === "plugins" && (
            <motion.div
              key="plugins"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            >
              <PluginsPage onBackHome={() => handleNavigate("home")} />
            </motion.div>
          )}

          {activeRoute === "pricing" && (
            <motion.div
              key="pricing"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            >
              <PricingSection
                billing={billing}
                onBillingChange={setBilling}
                onSelectPlan={(tier) => setCheckoutTier(tier)}
                isStandalonePage
                onBackHome={() => handleNavigate("home")}
              />
            </motion.div>
          )}

          {activeRoute === "faq" && (
            <motion.div
              key="faq"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            >
              <FaqSection
                isStandalonePage
                onBackHome={() => handleNavigate("home")}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <Footer
        onNavigate={handleNavigate}
        onOpenInfo={(topic) => setInfoTopic(topic)}
      />

      {/* Interactive Modals */}
      <VideoPreviewModal
        item={previewItem}
        onClose={() => setPreviewItem(null)}
        onRemixPrompt={handleRemixOrRecipe}
      />

      <DirectorCutModal
        plan={generatedPlan}
        onClose={() => setGeneratedPlan(null)}
        onLoadIntoEditor={(plan) => {
          setEditorPlan(plan);
          setEditorRevision((r) => r + 1);
          const el = document.getElementById("desktop-app");
          el?.scrollIntoView({ behavior: "smooth" });
        }}
        onOpenExport={(title) => setExportTitle(title)}
      />

      <ExportModal
        key={exportTitle ?? "export-closed"}
        projectTitle={exportTitle}
        onClose={() => setExportTitle(null)}
      />

      <LoginModal open={loginOpen} onClose={() => setLoginOpen(false)} />

      <CheckoutModal
        key={checkoutTier?.id ?? "checkout-closed"}
        tier={checkoutTier}
        billing={billing}
        onClose={() => setCheckoutTier(null)}
      />

      <InfoModal topic={infoTopic} onClose={() => setInfoTopic(null)} />
    </div>
  );
}
