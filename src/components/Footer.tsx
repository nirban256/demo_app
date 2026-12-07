import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { shouldShowStickyBar } from '../utils/marrowLogic';
import { EASE_SMOOTH } from './MotionPrimitives';

interface FooterProps {
  onNavigate: (hash: string) => void;
}

export function StickyMobileBar({
  visibleOnRoute,
  onNavigate,
}: {
  visibleOnRoute: boolean;
  onNavigate: (hash: string) => void;
}) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (!visibleOnRoute) {
      setShow(false);
      return;
    }

    const onScroll = () => {
      const pricingEl = document.getElementById('pricing');
      if (!pricingEl) return;
      const pricingTop = pricingEl.getBoundingClientRect().top;
      setShow(shouldShowStickyBar(window.scrollY, pricingTop, window.innerHeight));
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [visibleOnRoute]);

  return (
    <AnimatePresence>
      {show && visibleOnRoute && (
        <motion.div
          initial={{ y: '110%' }}
          animate={{ y: 0 }}
          exit={{ y: '110%' }}
          transition={{ duration: 0.25, ease: EASE_SMOOTH }}
          className="flex min-[861px]:hidden fixed left-0 right-0 bottom-0 z-25 justify-between items-center gap-3 px-[18px] pt-2.5 pb-[calc(10px+env(safe-area-inset-bottom,0px))] bg-[#050507]/92 backdrop-blur-[14px] border-t border-[#1d1d25]"
        >
          <span className="text-[#f1f0ee] text-[15px]">Marrow · $79 once</span>
          <a
            href="#buy"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('#buy');
            }}
            className="inline-flex items-center justify-center h-[38px] px-[18px] rounded-full text-[15px] font-medium bg-[#e8d9b8] text-[#17140d] border border-[#e8d9b8] whitespace-nowrap"
          >
            Buy
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function Footer({ onNavigate }: FooterProps) {
  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, hash: string) => {
    e.preventDefault();
    onNavigate(hash);
  };

  return (
    <footer className="border-t border-[#1d1d25] pt-16 pb-10 text-[#8c8c96] text-[14px]">
      <div className="max-w-[1160px] mx-auto px-[18px] sm:px-6">
        <div className="grid grid-cols-2 min-[861px]:grid-cols-[1.4fr_repeat(3,1fr)] gap-8">
          <div>
            <a
              href="#top"
              onClick={(e) => handleLink(e, '#top')}
              className="font-serif text-[28px] tracking-[-0.02em] text-[#f1f0ee]"
            >
              Marrow
            </a>
            <p className="mt-2.5 mb-0">Say it. Watch it cut.</p>
            <div className="flex gap-3 mt-[18px]">
              <a
                href="#top"
                onClick={(e) => handleLink(e, '#top')}
                aria-label="YouTube"
                className="grid place-items-center w-[38px] h-[38px] border border-[#1d1d25] rounded-full text-[#8c8c96] hover:text-[#f1f0ee] hover:border-[#3a3a46] transition-colors"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  aria-hidden="true"
                  className="w-[18px] h-[18px]"
                >
                  <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
                  <path d="M10 9.5v5l4.5-2.5z" fill="currentColor" stroke="none" />
                </svg>
              </a>
              <a
                href="#top"
                onClick={(e) => handleLink(e, '#top')}
                aria-label="Instagram"
                className="grid place-items-center w-[38px] h-[38px] border border-[#1d1d25] rounded-full text-[#8c8c96] hover:text-[#f1f0ee] hover:border-[#3a3a46] transition-colors"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  aria-hidden="true"
                  className="w-[18px] h-[18px]"
                >
                  <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>
              <a
                href="#top"
                onClick={(e) => handleLink(e, '#top')}
                aria-label="X"
                className="grid place-items-center w-[38px] h-[38px] border border-[#1d1d25] rounded-full text-[#8c8c96] hover:text-[#f1f0ee] hover:border-[#3a3a46] transition-colors"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  aria-hidden="true"
                  className="w-[18px] h-[18px]"
                >
                  <path d="M5 4l14 16M19 4L5 20" />
                </svg>
              </a>
              <a
                href="#top"
                onClick={(e) => handleLink(e, '#top')}
                aria-label="LinkedIn"
                className="grid place-items-center w-[38px] h-[38px] border border-[#1d1d25] rounded-full text-[#8c8c96] hover:text-[#f1f0ee] hover:border-[#3a3a46] transition-colors"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="w-[18px] h-[18px]">
                  <rect x="3.5" y="9.5" width="3.5" height="11" />
                  <circle cx="5.25" cy="5.6" r="2" />
                  <path d="M10 9.5h3.3v1.6c.6-1 1.8-1.9 3.5-1.9 3 0 3.7 2 3.7 4.5v6.3H17v-5.6c0-1.3-.1-2.5-1.7-2.5s-1.8 1.2-1.8 2.5v5.6H10z" />
                </svg>
              </a>
            </div>
          </div>

          <div>
            <h4 className="m-0 mb-3.5 text-[#f1f0ee] font-medium text-[14px]">Product</h4>
            <ul className="list-none p-0 m-0 grid gap-2">
              {[
                ['Samples', '#samples'],
                ['Capabilities', '#capabilities'],
                ['Pricing', '#pricing'],
                ['Teams', '#teams'],
                ['Changelog', '#changelog'],
                ['FAQ', '#faq'],
              ].map(([label, href]) => (
                <li key={href}>
                  <a
                    href={href}
                    onClick={(e) => handleLink(e, href)}
                    className="hover:text-[#f1f0ee] transition-colors"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="m-0 mb-3.5 text-[#f1f0ee] font-medium text-[14px]">Learn</h4>
            <ul className="list-none p-0 m-0 grid gap-2">
              {[
                ['Blog', '#blog'],
                ['Features', '#features'],
                ['Compare editors', '#compare'],
                ['Who it’s for', '#audience'],
              ].map(([label, href]) => (
                <li key={href}>
                  <a
                    href={href}
                    onClick={(e) => handleLink(e, href)}
                    className="hover:text-[#f1f0ee] transition-colors"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="m-0 mb-3.5 text-[#f1f0ee] font-medium text-[14px]">Company</h4>
            <ul className="list-none p-0 m-0 grid gap-2">
              {[
                ['About', '#about'],
                ['Contact', '#contact'],
                ['Privacy', '#privacy'],
                ['Terms', '#terms'],
                ['Refunds', '#refunds'],
              ].map(([label, href]) => (
                <li key={href}>
                  <a
                    href={href}
                    onClick={(e) => handleLink(e, href)}
                    className="hover:text-[#f1f0ee] transition-colors"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#1d1d25] text-[13px]">
          © 2026 Marrow. All rights reserved. Payments are handled by our merchant of record.
        </div>
      </div>
    </footer>
  );
}
