import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import {
  DEFAULT_DOCUMENT_TITLE,
  parseRoute,
  type RouteState,
} from './utils/marrowLogic';
import { Header } from './components/Header';
import { HeroAndFilm } from './components/HeroAndFilm';
import { Marquee } from './components/Marquee';
import { SamplesSection } from './components/SamplesSection';
import { StepsAndCapabilities } from './components/StepsAndCapabilities';
import { PricingFaqPrompt } from './components/PricingFaqPrompt';
import { Footer, StickyMobileBar } from './components/Footer';
import { SubPageView } from './components/SubPages';
import { EASE_SMOOTH } from './components/MotionPrimitives';

export default function App() {
  const [route, setRoute] = useState<RouteState>(() => parseRoute(window.location.hash));
  const wasSubPageRef = useRef(false);

  const syncFromHash = useCallback(() => {
    const next = parseRoute(window.location.hash);
    setRoute(next);
  }, []);

  useEffect(() => {
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, [syncFromHash]);

  useEffect(() => {
    if (route.kind === 'page') {
      document.title = route.title;
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      wasSubPageRef.current = true;
    } else {
      document.title = DEFAULT_DOCUMENT_TITLE;
      if (route.anchor && route.anchor !== 'top') {
        const scrollToTarget = () => {
          const el = document.getElementById(route.anchor!);
          if (el) {
            el.scrollIntoView({ behavior: wasSubPageRef.current ? 'auto' : 'smooth' });
          }
          wasSubPageRef.current = false;
        };
        requestAnimationFrame(scrollToTarget);
      } else if (wasSubPageRef.current || route.anchor === 'top') {
        window.scrollTo({
          top: 0,
          behavior: (wasSubPageRef.current ? 'instant' : 'smooth') as ScrollBehavior,
        });
        wasSubPageRef.current = false;
      }
    }
  }, [route]);

  const navigate = useCallback((hash: string) => {
    const normalized = hash.startsWith('#') ? hash : `#${hash}`;
    if (window.location.hash === normalized) {
      // Handle clicking the same anchor/top link again
      const current = parseRoute(normalized);
      if (current.kind === 'home') {
        if (!current.anchor || current.anchor === 'top') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          document.getElementById(current.anchor)?.scrollIntoView({ behavior: 'smooth' });
        }
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }
    window.location.hash = normalized;
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#050507] text-[#f1f0ee] font-sans selection:bg-[#e8d9b8] selection:text-[#17140d]">
        <Header onNavigate={navigate} />

        <AnimatePresence mode="wait">
          {route.kind === 'home' ? (
            <motion.main
              key="home"
              id="top"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2, ease: EASE_SMOOTH }}
            >
              <HeroAndFilm onNavigate={navigate} />
              <Marquee />
              <SamplesSection />
              <StepsAndCapabilities />
              <PricingFaqPrompt onNavigate={navigate} />
            </motion.main>
          ) : (
            <motion.div
              key={`page-${route.pageId}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: EASE_SMOOTH }}
            >
              <SubPageView pageId={route.pageId} onNavigate={navigate} />
            </motion.div>
          )}
        </AnimatePresence>

        <StickyMobileBar visibleOnRoute={route.kind === 'home'} onNavigate={navigate} />
        <Footer onNavigate={navigate} />
      </div>
    </MotionConfig>
  );
}
