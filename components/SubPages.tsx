'use client';

import { ArrowLeft, Check, Copy, PlayCircle, Plus, Terminal } from 'lucide-react';
import { useState } from 'react';
import {
  FAQ_ITEMS,
  PRICING_TIERS,
  SHOWCASE_ITEMS,
  STITCH_IMAGES,
  STUDIO_EXPORTS,
  type PricingTier,
  type RouteView,
  type ShowcaseCategory,
  type ShowcaseItem,
} from '@/lib/cutline-data';
import { CutlineImage } from './CutlineImage';

interface BackToHomeProps {
  onNavigate: (route: RouteView) => void;
  centered?: boolean;
}

function BackToHomeButton({ onNavigate, centered = false }: BackToHomeProps) {
  return (
    <button
      type="button"
      onClick={() => onNavigate('home')}
      className={`${
        centered ? '' : 'self-start'
      } inline-flex items-center gap-1.5 font-label text-label-lg text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors`}
    >
      <ArrowLeft className="w-4 h-4" />
      <span>Back to Home</span>
    </button>
  );
}

const SHOWCASE_FILTERS: { id: ShowcaseCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'launch', label: 'Launch' },
  { id: 'podcast', label: 'Podcast' },
  { id: 'motion', label: 'Motion' },
  { id: 'docu', label: 'Documentary' },
];

interface ShowcaseViewProps {
  onNavigate: (route: RouteView) => void;
  onInspectItem: (item: ShowcaseItem) => void;
}

export function ShowcaseView({ onNavigate, onInspectItem }: ShowcaseViewProps) {
  const [filter, setFilter] = useState<ShowcaseCategory>('all');

  const visibleItems =
    filter === 'all'
      ? SHOWCASE_ITEMS
      : SHOWCASE_ITEMS.filter((item) => item.category === filter);

  return (
    <section className="py-14 lg:py-20 px-page-margin">
      <div className="max-w-7xl mx-auto flex flex-col gap-gutter-xl">
        <div className="flex flex-col gap-gutter-md">
          <BackToHomeButton onNavigate={onNavigate} />
          <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-metallic-hero">
            Showcase &amp; Recipes
          </h1>
          <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-2xl">
            Explore community films, launch templates, and motion graphics recipes built in Cutline.
          </p>
          <div className="flex flex-wrap items-center gap-gutter-xs pt-gutter-xs">
            {SHOWCASE_FILTERS.map((item) => {
              const active = filter === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setFilter(item.id)}
                  className={`px-4 py-1.5 rounded-full font-label text-label-sm whitespace-nowrap shrink-0 transition-colors ${
                    active
                      ? 'bg-light-inverse-surface dark:bg-dark-inverse-surface text-light-inverse-on-surface dark:text-dark-inverse-on-surface'
                      : 'border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
          {visibleItems.map((item) => (
            <article
              key={item.id}
              className="card-lift rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low overflow-hidden"
            >
              <button
                type="button"
                onClick={() => onInspectItem(item)}
                className="w-full text-left block group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <CutlineImage
                  src={item.imageUrl}
                  alt={item.imageAlt}
                  className="w-full h-52"
                  imgClassName={item.imageFocalClass ?? 'object-cover'}
                />
                <div className="p-gutter-lg flex items-center justify-between gap-gutter-sm">
                  <div className="min-w-0">
                    <h2 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface truncate">
                      {item.title}
                    </h2>
                    <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant mt-1 truncate">
                      {item.subtitle}
                    </p>
                  </div>
                  <PlayCircle
                    className="w-6 h-6 text-gold-label shrink-0 transition-transform group-hover:scale-110"
                    strokeWidth={1.65}
                  />
                </div>
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

interface StudioViewProps {
  onNavigate: (route: RouteView) => void;
}

export function StudioView({ onNavigate }: StudioViewProps) {
  const [selectedExportId, setSelectedExportId] = useState(STUDIO_EXPORTS[0].id);
  const [copiedCmd, setCopiedCmd] = useState(false);

  const selectedExport =
    STUDIO_EXPORTS.find((exp) => exp.id === selectedExportId) ?? STUDIO_EXPORTS[0];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(selectedExport.command);
      setCopiedCmd(true);
      setTimeout(() => setCopiedCmd(false), 1800);
    } catch {
      // Clipboard blocked
    }
  };

  return (
    <section className="py-14 lg:py-20 px-page-margin">
      <div className="max-w-5xl mx-auto flex flex-col gap-gutter-xl">
        <div className="flex flex-col gap-gutter-md">
          <BackToHomeButton onNavigate={onNavigate} />
          <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-metallic-hero">
            Cutline Studio for Mac
          </h1>
          <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Local Apple Silicon rendering paired with Claude Code and Codex MCP integrations.
          </p>
        </div>

        <div className="rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low p-gutter-lg grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-center">
          <CutlineImage
            src={STITCH_IMAGES.furnace}
            alt="Mac Studio timeline"
            className="w-full h-64 rounded-md"
          />
          <div className="flex flex-col gap-gutter-md">
            <span className="font-mono text-mono-sm text-gold-label">
              12× REAL-TIME EXPORT
            </span>
            <h2 className="font-headline text-headline-md text-silver-sheen">
              Zero upload bottlenecks
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Edit 4K ProRes locally and export timelines to Premiere Pro, Final Cut Pro, or DaVinci
              Resolve.
            </p>
          </div>
        </div>

        <div className="rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-low p-gutter-lg flex flex-col gap-gutter-md">
          <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
            <h2 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
              Local export &amp; agent targets
            </h2>
            <div className="flex flex-wrap items-center gap-gutter-xs">
              {STUDIO_EXPORTS.map((exp) => {
                const active = exp.id === selectedExport.id;
                return (
                  <button
                    key={exp.id}
                    type="button"
                    onClick={() => {
                      setSelectedExportId(exp.id);
                      setCopiedCmd(false);
                    }}
                    className={`px-3.5 py-1.5 rounded-full font-label text-label-sm whitespace-nowrap shrink-0 transition-colors ${
                      active
                        ? 'bg-light-inverse-surface dark:bg-dark-inverse-surface text-light-inverse-on-surface dark:text-dark-inverse-on-surface'
                        : 'border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
                    }`}
                  >
                    {exp.label}
                  </button>
                );
              })}
            </div>
          </div>

          <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {selectedExport.spec}
          </p>

          <div className="rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-lowest px-gutter-md py-3 flex items-center justify-between gap-gutter-md">
            <div className="flex items-center gap-2 min-w-0">
              <Terminal className="w-4 h-4 text-light-primary dark:text-dark-primary shrink-0" />
              <code className="font-mono text-mono-md truncate">{selectedExport.command}</code>
            </div>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-light-outline-variant dark:border-dark-outline-variant font-label text-label-sm hover:bg-light-surface-container dark:hover:bg-dark-surface-container-high transition-colors shrink-0"
            >
              {copiedCmd ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedCmd ? 'Copied' : 'Copy'}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

interface PricingViewProps {
  billingMode: 'monthly' | 'annual';
  onBillingChange: (mode: 'monthly' | 'annual') => void;
  onNavigate: (route: RouteView) => void;
  onSelectPlan: (tier: PricingTier) => void;
}

export function PricingView({
  billingMode,
  onBillingChange,
  onNavigate,
  onSelectPlan,
}: PricingViewProps) {
  return (
    <section className="py-14 lg:py-20 px-page-margin">
      <div className="max-w-7xl mx-auto flex flex-col gap-gutter-xl">
        <div className="flex flex-col items-center text-center gap-gutter-md">
          <BackToHomeButton onNavigate={onNavigate} centered />
          <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-metallic-hero">
            Simple plans for every cut
          </h1>
          <div className="inline-flex items-center p-1 rounded-full border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low">
            <button
              type="button"
              onClick={() => onBillingChange('monthly')}
              className={`px-4 py-1.5 rounded-full font-label text-label-sm whitespace-nowrap shrink-0 transition-colors ${
                billingMode === 'monthly'
                  ? 'bg-light-inverse-surface dark:bg-dark-inverse-surface text-light-inverse-on-surface dark:text-dark-inverse-on-surface'
                  : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => onBillingChange('annual')}
              className={`px-4 py-1.5 rounded-full font-label text-label-sm whitespace-nowrap shrink-0 transition-colors ${
                billingMode === 'annual'
                  ? 'bg-light-inverse-surface dark:bg-dark-inverse-surface text-light-inverse-on-surface dark:text-dark-inverse-on-surface'
                  : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
              }`}
            >
              Annual · Save 40%
            </button>
          </div>
        </div>

        <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          {PRICING_TIERS.map((tier) => {
            const price = billingMode === 'annual' ? tier.annualPrice : tier.monthlyPrice;
            const isHighlighted = Boolean(tier.highlighted);
            return (
              <article
                key={tier.id}
                className={`card-lift rounded-lg p-gutter-lg flex flex-col justify-between gap-gutter-lg ${
                  isHighlighted
                    ? 'border-2 border-gold-accent bg-light-surface-container-lowest dark:bg-dark-surface-container'
                    : 'border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
                      {tier.name}
                    </h2>
                    {tier.badge && (
                      <span className="px-2.5 py-0.5 rounded-full bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container font-label text-label-sm">
                        {tier.badge}
                      </span>
                    )}
                  </div>
                  <div className="flex items-baseline gap-1 mt-2">
                    <span
                      className={`font-headline text-headline-lg tabular-nums ${
                        isHighlighted ? 'text-gold-foil' : 'text-silver-sheen'
                      }`}
                    >
                      {price}
                    </span>
                    <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      /month
                    </span>
                  </div>
                  <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant mt-2">
                    {tier.description}
                  </p>
                  <ul className="mt-gutter-md pt-gutter-md border-t border-light-outline-variant/40 dark:border-dark-outline-variant/40 flex flex-col gap-2 font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {tier.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-light-primary dark:text-dark-primary mt-1 shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectPlan(tier)}
                  className={`w-full py-2.5 rounded-full font-label text-label-lg transition-transform hover:scale-[1.01] ${
                    isHighlighted
                      ? 'bg-light-inverse-surface dark:bg-dark-inverse-surface text-light-inverse-on-surface dark:text-dark-inverse-on-surface'
                      : 'border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest text-light-on-surface dark:text-dark-on-surface'
                  }`}
                >
                  {tier.ctaLabel}
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

interface FaqViewProps {
  onNavigate: (route: RouteView) => void;
}

export function FaqView({ onNavigate }: FaqViewProps) {
  const [openIds, setOpenIds] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    FAQ_ITEMS.forEach((item) => {
      if (item.defaultOpen) initial[item.id] = true;
    });
    return initial;
  });

  const toggleItem = (id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section className="py-14 lg:py-20 px-page-margin">
      <div className="max-w-4xl mx-auto flex flex-col gap-gutter-xl">
        <div className="flex flex-col gap-gutter-md">
          <BackToHomeButton onNavigate={onNavigate} />
          <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-metallic-hero">
            Frequently asked questions
          </h1>
        </div>

        <div className="divide-y divide-light-outline-variant dark:divide-dark-outline-variant border-t border-b border-light-outline-variant dark:border-dark-outline-variant">
          {FAQ_ITEMS.map((item) => {
            const isOpen = Boolean(openIds[item.id]);
            return (
              <div key={item.id} className="py-gutter-md">
                <button
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-gutter-md text-left cursor-pointer select-none"
                >
                  <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                    {item.question}
                  </span>
                  <Plus
                    className={`w-5 h-5 shrink-0 transition-transform duration-state-change ${
                      isOpen ? 'rotate-45' : 'rotate-0'
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="pt-gutter-sm font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {item.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
