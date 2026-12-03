'use client';

import type { RouteView } from '@/lib/cutline-data';

interface CutlineFooterProps {
  onNavigate: (route: RouteView) => void;
}

const FOOTER_LINKS: { route: RouteView; label: string }[] = [
  { route: 'showcase', label: 'Showcase' },
  { route: 'studio', label: 'Studio' },
  { route: 'pricing', label: 'Pricing' },
  { route: 'faq', label: 'FAQ' },
];

export function CutlineFooter({ onNavigate }: CutlineFooterProps) {
  return (
    <footer className="border-t border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest py-12 px-page-margin">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-gutter-md text-light-on-surface-variant dark:text-dark-on-surface-variant font-label text-label-sm">
        <span>© 2026 Cutline Inc. · Inspired Studio Edition</span>
        <nav className="flex items-center gap-gutter-lg" aria-label="Footer">
          {FOOTER_LINKS.map((item) => (
            <button
              key={item.route}
              type="button"
              onClick={() => onNavigate(item.route)}
              className="hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors whitespace-nowrap shrink-0"
            >
              {item.label}
            </button>
          ))}
        </nav>
      </div>
    </footer>
  );
}
