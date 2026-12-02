"use client";

import { Plus } from "lucide-react";
import { FAQ_ITEMS } from "@/lib/cardboard-data";

interface FaqSectionProps {
  isStandalonePage?: boolean;
  onBackHome?: () => void;
}

export default function FaqSection({
  isStandalonePage = false,
  onBackHome,
}: FaqSectionProps) {
  const items = isStandalonePage
    ? FAQ_ITEMS.filter((i) => i.showOnSubpage)
    : FAQ_ITEMS;

  return (
    <section
      id={!isStandalonePage ? "faq" : undefined}
      className={
        isStandalonePage
          ? "py-14 lg:py-20 px-6"
          : "py-16 lg:py-24 px-6"
      }
    >
      <div
        className={
          isStandalonePage
            ? "max-w-4xl mx-auto flex flex-col gap-8"
            : "max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8"
        }
      >
        <div className={isStandalonePage ? "flex flex-col gap-4" : "lg:col-span-4"}>
          {isStandalonePage && onBackHome && (
            <button
              type="button"
              onClick={onBackHome}
              className="self-start inline-flex items-center gap-1.5 font-label text-[14px] font-semibold text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors cursor-pointer"
            >
              ← Back to Home
            </button>
          )}
          {isStandalonePage ? (
            <h1 className="font-display text-[36px] leading-[42px] lg:text-[64px] lg:leading-[70px] tracking-[-1px] font-medium text-light-on-surface dark:text-dark-on-surface">
              Frequently asked questions
            </h1>
          ) : (
            <h2 className="font-headline text-[30px] leading-[36px] lg:text-[44px] lg:leading-[50px] tracking-[-0.75px] font-medium text-light-on-surface dark:text-dark-on-surface">
              Frequently asked questions
            </h2>
          )}
        </div>

        <div
          className={`${
            isStandalonePage ? "" : "lg:col-span-8"
          } divide-y divide-light-outline-variant dark:divide-dark-outline-variant border-t border-b border-light-outline-variant dark:border-dark-outline-variant`}
        >
          {items.map((item) => (
            <details
              key={item.id}
              className="group py-4"
              open={item.defaultOpen}
            >
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none select-none text-light-on-surface dark:text-dark-on-surface">
                <span className="font-title text-[16px] leading-[24px] font-semibold text-balance">
                  {item.question}
                </span>
                <Plus
                  className="w-5 h-5 text-light-on-surface-variant dark:text-dark-on-surface-variant transition-transform duration-150 group-open:rotate-45 shrink-0"
                  aria-hidden="true"
                />
              </summary>
              <div className="pt-2 pr-8">
                <p className="font-body text-[15px] leading-[23px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {item.answer}
                </p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
