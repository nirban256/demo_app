'use client';

import { Box, Menu, Moon, Sun, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import type { RouteView } from '@/lib/cutline-data';

interface CutlineHeaderProps {
  activeRoute: RouteView;
  onNavigate: (route: RouteView) => void;
  isDark: boolean;
  onToggleTheme: () => void;
  navProgressState: 'idle' | 'loading' | 'complete';
}

const NAV_ITEMS: { route: RouteView; label: string }[] = [
  { route: 'showcase', label: 'Showcase' },
  { route: 'studio', label: 'Studio' },
  { route: 'pricing', label: 'Pricing' },
  { route: 'faq', label: 'FAQ' },
];

export function CutlineHeader({
  activeRoute,
  onNavigate,
  isDark,
  onToggleTheme,
  navProgressState,
}: CutlineHeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  const handleNav = (route: RouteView) => {
    setMobileMenuOpen(false);
    onNavigate(route);
  };

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-light-outline-variant/60 dark:border-dark-outline-variant/60 bg-light-surface/90 dark:bg-dark-surface/90 backdrop-blur-md">
        <div
          aria-hidden="true"
          className="absolute top-0 left-0 right-0 h-0.5 bg-accent pointer-events-none origin-left transition-all duration-200"
          style={{
            opacity: navProgressState === 'idle' ? 0 : 1,
            transform:
              navProgressState === 'loading'
                ? 'scaleX(0.7)'
                : navProgressState === 'complete'
                  ? 'scaleX(1)'
                  : 'scaleX(0)',
          }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-page-margin h-14 sm:h-16 flex items-center justify-between gap-3 sm:gap-gutter-md">
          <button
            type="button"
            onClick={() => handleNav('home')}
            className="inline-flex items-center gap-1.5 sm:gap-gutter-sm text-light-on-surface dark:text-dark-on-surface shrink-0 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent rounded-sm"
          >
            <Box className="w-[18px] h-[18px] sm:w-5 sm:h-5 text-gold-label" strokeWidth={1.65} />
            <span className="font-display text-[20px] sm:text-[23px] leading-none font-semibold tracking-tight text-metallic-hero">
              Cutline
            </span>
          </button>

          <nav className="hidden md:flex items-center gap-gutter-lg" aria-label="Primary">
            {NAV_ITEMS.map((item) => {
              const active = activeRoute === item.route;
              return (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => handleNav(item.route)}
                  className={`font-label text-label-lg whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent rounded-sm ${
                    active
                      ? 'text-light-on-surface dark:text-dark-on-surface underline underline-offset-8 decoration-accent'
                      : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-gutter-sm shrink-0">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="inline-flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container dark:hover:bg-dark-surface-container-high transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              {isDark ? (
                <Sun className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              ) : (
                <Moon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              )}
            </button>

            <button
              type="button"
              onClick={() => handleNav('pricing')}
              className="inline-flex items-center justify-center h-8 sm:h-auto px-3 sm:px-gutter-lg sm:py-2.5 rounded-full bg-light-inverse-surface dark:bg-dark-inverse-surface text-light-inverse-on-surface dark:text-dark-inverse-on-surface font-label text-[12px] leading-none sm:text-label-lg whitespace-nowrap shrink-0 transition-transform duration-state-change hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              Start creating
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden inline-flex items-center justify-center w-8 h-8 rounded-full border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface"
            >
              {mobileMenuOpen ? <X className="w-3.5 h-3.5" /> : <Menu className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              key="mobile-menu-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              aria-hidden="true"
              onClick={() => setMobileMenuOpen(false)}
              className="md:hidden fixed inset-x-0 bottom-0 top-14 sm:top-16 z-40 bg-black/45 backdrop-blur-[2px]"
            />
            <motion.nav
              key="mobile-menu-panel"
              aria-label="Mobile primary"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="md:hidden fixed top-14 sm:top-16 left-0 right-0 z-50 border-b border-light-outline-variant/70 dark:border-dark-outline-variant/70 bg-light-surface/95 dark:bg-dark-surface/95 backdrop-blur-xl shadow-2xl px-4 sm:px-page-margin py-gutter-md flex flex-col gap-1"
            >
              {NAV_ITEMS.map((item) => {
                const active = activeRoute === item.route;
                return (
                  <button
                    key={item.route}
                    type="button"
                    onClick={() => handleNav(item.route)}
                    className={`w-full text-left px-3 py-2.5 rounded-md font-label text-label-lg transition-colors ${
                      active
                        ? 'bg-light-surface-container dark:bg-dark-surface-container text-gold-label'
                        : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-low hover:text-light-on-surface dark:hover:text-dark-on-surface'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
