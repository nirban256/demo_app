"use client";

import { useState } from "react";
import { Sun, Moon, Menu, X } from "lucide-react";
import type { AppRoute } from "@/lib/cardboard-data";

interface HeaderProps {
  activeRoute: AppRoute;
  onNavigate: (route: AppRoute) => void;
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenLogin: () => void;
  navLoading: boolean;
}

const NAV_ITEMS: { route: AppRoute; label: string }[] = [
  { route: "recipes", label: "Recipes" },
  { route: "mac", label: "Mac" },
  { route: "plugins", label: "Plugins" },
  { route: "pricing", label: "Pricing" },
  { route: "faq", label: "FAQ" },
];

export default function Header({
  activeRoute,
  onNavigate,
  isDark,
  onToggleTheme,
  onOpenLogin,
  navLoading,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (route: AppRoute) => {
    setMobileMenuOpen(false);
    onNavigate(route);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-light-outline-variant/60 dark:border-dark-outline-variant/60 bg-light-surface/92 dark:bg-dark-surface/92 backdrop-blur-md transition-colors duration-150">
      <div
        aria-hidden="true"
        className={`absolute top-0 left-0 right-0 h-0.5 bg-accent origin-left transition-all duration-200 pointer-events-none ${
          navLoading ? "opacity-100 scale-x-100" : "opacity-0 scale-x-0"
        }`}
      />

      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Mark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick("home");
          }}
          className="inline-flex items-center gap-2 text-light-on-surface dark:text-dark-on-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent rounded-sm whitespace-nowrap shrink-0"
        >
          <svg
            className="w-5 h-5 text-light-on-surface dark:text-dark-on-surface shrink-0"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M4 7.5L12 3L20 7.5V16.5L12 21L4 16.5V7.5Z"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinejoin="round"
            />
            <path
              d="M4 7.5L12 12L20 7.5"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinejoin="round"
            />
            <path
              d="M12 12V21"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
            />
          </svg>
          <span className="font-title text-[16px] leading-[24px] font-semibold tracking-tight">
            Cardboard
          </span>
        </a>

        {/* Zone 2: Center Navigation */}
        <nav
          className="hidden md:flex items-center gap-7"
          aria-label="Primary navigation"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeRoute === item.route;
            return (
              <a
                key={item.route}
                href={`#${item.route}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.route);
                }}
                className={`font-label text-[14px] leading-[20px] font-medium tracking-[0.1px] whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isActive
                    ? "text-light-on-surface dark:text-dark-on-surface underline underline-offset-8 decoration-1"
                    : "text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Right Actions */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            className="inline-flex items-center justify-center w-9 h-9 rounded-md border border-light-outline-variant/80 dark:border-dark-outline-variant/80 bg-transparent text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface hover:bg-light-surface-container dark:hover:bg-dark-surface-container transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent cursor-pointer"
          >
            {isDark ? (
              <Sun className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Moon className="w-4 h-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={onOpenLogin}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 rounded-full border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface font-label text-[14px] leading-[20px] font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-light-surface-container dark:hover:bg-dark-surface-container-high cursor-pointer"
          >
            Login
          </button>

          <a
            href="#pricing"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick("pricing");
            }}
            className="inline-flex items-center justify-center px-5 py-2 rounded-full bg-light-inverse-surface dark:bg-dark-inverse-surface text-light-inverse-on-surface dark:text-dark-inverse-on-surface font-label text-[14px] leading-[20px] font-semibold whitespace-nowrap shrink-0 transition-opacity duration-150 hover:opacity-90 active:scale-[0.98]"
          >
            Get started
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Menu className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-light-outline-variant/60 dark:border-dark-outline-variant/60 bg-light-surface dark:bg-dark-surface px-6 py-4 flex flex-col gap-3">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.route}
              type="button"
              onClick={() => handleLinkClick(item.route)}
              className={`text-left py-2 font-label text-[15px] font-semibold transition-colors cursor-pointer ${
                activeRoute === item.route
                  ? "text-accent"
                  : "text-light-on-surface dark:text-dark-on-surface"
              }`}
            >
              {item.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenLogin();
            }}
            className="text-left py-2 font-label text-[15px] font-semibold text-light-on-surface-variant dark:text-dark-on-surface-variant cursor-pointer"
          >
            Login
          </button>
        </div>
      )}
    </header>
  );
}
