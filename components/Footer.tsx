"use client";

import type { AppRoute } from "@/lib/cardboard-data";

interface FooterProps {
  onNavigate: (route: AppRoute) => void;
  onOpenInfo: (topic: string) => void;
}

export default function Footer({ onNavigate, onOpenInfo }: FooterProps) {
  return (
    <footer className="border-t border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest pt-16 pb-8 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col gap-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-5 flex flex-col gap-2">
            <h3 className="font-headline text-[30px] leading-[36px] tracking-[-0.5px] font-medium text-light-on-surface dark:text-dark-on-surface text-balance">
              Cut finished videos 10x faster with an editor built for agents.
            </h3>
          </div>

          <div className="md:col-span-7 grid grid-cols-3 gap-6 font-body text-[15px] leading-[23px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
            <div className="flex flex-col gap-2">
              <span className="font-label text-[14px] leading-[20px] font-semibold text-light-on-surface dark:text-dark-on-surface mb-1">
                Product
              </span>
              <a
                href="#pricing"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate("pricing");
                }}
                className="hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors"
              >
                Pricing
              </a>
              <a
                href="#recipes"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate("recipes");
                }}
                className="hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors"
              >
                Recipes
              </a>
              <a
                href="#mac"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate("mac");
                }}
                className="hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors"
              >
                Mac App
              </a>
              <a
                href="#plugins"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate("plugins");
                }}
                className="hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors"
              >
                Plugins
              </a>
            </div>

            <div className="flex flex-col gap-2">
              <span className="font-label text-[14px] leading-[20px] font-semibold text-light-on-surface dark:text-dark-on-surface mb-1">
                Legal
              </span>
              <button
                type="button"
                onClick={() => onOpenInfo("Privacy")}
                className="text-left hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors cursor-pointer"
              >
                Privacy
              </button>
              <button
                type="button"
                onClick={() => onOpenInfo("Terms of Service")}
                className="text-left hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors cursor-pointer"
              >
                Terms of Service
              </button>
            </div>

            <div className="flex flex-col gap-2">
              <span className="font-label text-[14px] leading-[20px] font-semibold text-light-on-surface dark:text-dark-on-surface mb-1">
                Company
              </span>
              <button
                type="button"
                onClick={() => onOpenInfo("Blog")}
                className="text-left hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors cursor-pointer"
              >
                Blog
              </button>
              <button
                type="button"
                onClick={() => onOpenInfo("Careers")}
                className="text-left hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors cursor-pointer"
              >
                Careers
              </button>
              <button
                type="button"
                onClick={() => onOpenInfo("Y Combinator")}
                className="text-left hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors cursor-pointer"
              >
                Y Combinator
              </button>
              <button
                type="button"
                onClick={() => onOpenInfo("Contact")}
                className="text-left hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors cursor-pointer"
              >
                Contact
              </button>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-light-outline-variant/50 dark:border-dark-outline-variant/50 flex flex-col sm:flex-row items-center justify-between gap-2 text-light-on-surface-variant dark:text-dark-on-surface-variant font-label text-[12px] leading-[16px] font-medium">
          <span>© 2026 Cardboard Inc. All rights reserved.</span>
          <span>San Francisco, CA</span>
        </div>
      </div>
    </footer>
  );
}
