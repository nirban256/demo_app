'use client';

import { AnimatePresence, motion } from 'motion/react';
import { useRef, useState, useSyncExternalStore } from 'react';
import type { PricingTier, RouteView, ShowcaseItem } from '@/lib/cutline-data';
import { CutlineFooter } from './CutlineFooter';
import { CutlineHeader } from './CutlineHeader';
import { CutPreviewModal, PlanSelectionModal } from './CutPreviewModal';
import { HomeView } from './HomeView';
import { FaqView, PricingView, ShowcaseView, StudioView } from './SubPages';

const VALID_ROUTES: RouteView[] = ['home', 'showcase', 'studio', 'pricing', 'faq'];

function subscribeTheme(callback: () => void) {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['class'],
  });
  return () => observer.disconnect();
}

function getThemeSnapshot() {
  return document.documentElement.classList.contains('dark');
}

function getServerThemeSnapshot() {
  return true;
}

function subscribeHash(callback: () => void) {
  window.addEventListener('hashchange', callback);
  return () => window.removeEventListener('hashchange', callback);
}

function getHashRouteSnapshot(): RouteView {
  const hash = window.location.hash.replace('#', '') as RouteView;
  return VALID_ROUTES.includes(hash) ? hash : 'home';
}

function getServerRouteSnapshot(): RouteView {
  return 'home';
}

export function CutlineApp() {
  const isDark = useSyncExternalStore(subscribeTheme, getThemeSnapshot, getServerThemeSnapshot);
  const hashRoute = useSyncExternalStore(subscribeHash, getHashRouteSnapshot, getServerRouteSnapshot);

  const [manualRoute, setManualRoute] = useState<RouteView | null>(null);
  const [navProgressState, setNavProgressState] = useState<'idle' | 'loading' | 'complete'>('idle');
  const [promptText, setPromptText] = useState('');
  const [billingMode, setBillingMode] = useState<'monthly' | 'annual'>('monthly');
  const [inspectedItem, setInspectedItem] = useState<ShowcaseItem | null>(null);
  const [selectedPlan, setSelectedPlan] = useState<PricingTier | null>(null);

  const promptInputRef = useRef<HTMLTextAreaElement | null>(null);
  const activeRoute = manualRoute ?? hashRoute;

  const handleToggleTheme = () => {
    const html = document.documentElement;
    html.classList.toggle('dark');
    const nextDark = html.classList.contains('dark');
    try {
      localStorage.setItem('cutline-theme', nextDark ? 'dark' : 'light');
    } catch {
      // Storage unavailable
    }
  };

  const handleNavigate = (route: RouteView) => {
    if (route === activeRoute) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    setNavProgressState('loading');
    setTimeout(() => {
      setManualRoute(route);
      if (window.location.hash !== `#${route}`) {
        window.history.replaceState(null, '', route === 'home' ? '#home' : `#${route}`);
      }
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      setNavProgressState('complete');
      setTimeout(() => {
        setNavProgressState('idle');
      }, 220);
    }, 90);
  };

  const handleUseRecipe = (recipePrompt: string) => {
    setPromptText(recipePrompt);
    if (activeRoute !== 'home') {
      handleNavigate('home');
      setTimeout(() => {
        promptInputRef.current?.focus();
      }, 240);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setTimeout(() => {
        promptInputRef.current?.focus();
      }, 350);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <CutlineHeader
        activeRoute={activeRoute}
        onNavigate={handleNavigate}
        isDark={isDark}
        onToggleTheme={handleToggleTheme}
        navProgressState={navProgressState}
      />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeRoute}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
          >
            {activeRoute === 'home' && (
              <HomeView
                promptText={promptText}
                onPromptChange={setPromptText}
                billingMode={billingMode}
                onBillingChange={setBillingMode}
                onNavigate={handleNavigate}
                onInspectItem={setInspectedItem}
                onSelectPlan={(tier) => {
                  setSelectedPlan(tier);
                }}
                promptInputRef={promptInputRef}
              />
            )}

            {activeRoute === 'showcase' && (
              <ShowcaseView onNavigate={handleNavigate} onInspectItem={setInspectedItem} />
            )}

            {activeRoute === 'studio' && <StudioView onNavigate={handleNavigate} />}

            {activeRoute === 'pricing' && (
              <PricingView
                billingMode={billingMode}
                onBillingChange={setBillingMode}
                onNavigate={handleNavigate}
                onSelectPlan={setSelectedPlan}
              />
            )}

            {activeRoute === 'faq' && <FaqView onNavigate={handleNavigate} />}
          </motion.div>
        </AnimatePresence>
      </main>

      <CutlineFooter onNavigate={handleNavigate} />

      <CutPreviewModal
        item={inspectedItem}
        onClose={() => setInspectedItem(null)}
        onUseRecipe={handleUseRecipe}
      />

      <PlanSelectionModal
        tier={selectedPlan}
        billingMode={billingMode}
        onClose={() => setSelectedPlan(null)}
      />
    </div>
  );
}
