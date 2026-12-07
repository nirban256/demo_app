import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import type { FaqItem } from '../data/marrowData';

export const EASE_SMOOTH = [0.16, 1, 0.3, 1] as const;

export function FadeUp({
  children,
  delay = 0,
  className = '',
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.55, delay, ease: EASE_SMOOTH }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function FaqAccordion({
  items,
  variant = 'home',
}: {
  items: FaqItem[];
  variant?: 'home' | 'subpage';
}) {
  const [openIndices, setOpenIndices] = useState<Record<number, boolean>>({});

  const toggle = (idx: number) => {
    setOpenIndices((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  return (
    <div className="w-full">
      {items.map((item, idx) => {
        const isOpen = Boolean(openIndices[idx]);
        const isLast = idx === items.length - 1;
        return (
          <div
            key={item.question}
            className={`border-t border-[#1d1d25] ${isLast ? 'border-b' : ''}`}
          >
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => toggle(idx)}
              className={`w-full text-left flex items-center justify-between gap-5 cursor-pointer text-[#f1f0ee] hover:text-white transition-colors ${
                variant === 'home' ? 'py-[22px] text-[18px]' : 'py-[18px] text-[17px]'
              }`}
            >
              <span>{item.question}</span>
              <motion.span
                aria-hidden="true"
                animate={{ rotate: isOpen ? 45 : 0 }}
                transition={{ duration: 0.2, ease: EASE_SMOOTH }}
                className="text-[#8c8c96] text-[22px] leading-none shrink-0 select-none"
              >
                +
              </motion.span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  key="content"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.26, ease: EASE_SMOOTH }}
                  className="overflow-hidden"
                >
                  <p
                    className={`text-[#8c8c96] max-w-[680px] ${
                      variant === 'home' ? 'mb-6' : 'mb-4'
                    }`}
                  >
                    {item.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
