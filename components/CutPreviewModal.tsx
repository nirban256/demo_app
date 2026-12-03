'use client';

import { ArrowRight, Check, Copy, Play, Terminal, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useEffect, useState } from 'react';
import type { PricingTier, ShowcaseItem } from '@/lib/cutline-data';
import { CutlineImage } from './CutlineImage';

interface CutPreviewModalProps {
  item: ShowcaseItem | null;
  onClose: () => void;
  onUseRecipe: (prompt: string) => void;
}

function CutPreviewModalContent({
  item,
  onClose,
  onUseRecipe,
}: {
  item: ShowcaseItem;
  onClose: () => void;
  onUseRecipe: (prompt: string) => void;
}) {
  const [activeSceneIdx, setActiveSceneIdx] = useState(0);
  const [copiedCli, setCopiedCli] = useState(false);

  const handleCopyCli = async () => {
    try {
      await navigator.clipboard.writeText(item.cliCommand);
      setCopiedCli(true);
      setTimeout(() => setCopiedCli(false), 1800);
    } catch {
      // Clipboard unavailable in restricted contexts
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 12, scale: 0.98 }}
      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
      onClick={(e) => e.stopPropagation()}
      className="w-full max-w-3xl rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface overflow-hidden shadow-2xl max-h-[90vh] flex flex-col"
    >
      <div className="flex items-center justify-between px-gutter-lg py-gutter-md border-b border-light-outline-variant/60 dark:border-dark-outline-variant/60">
        <div className="min-w-0">
          <span className="font-mono text-mono-sm text-gold-label">
            {item.categoryLabel.toUpperCase()} · {item.duration}
          </span>
          <h2
            id="cut-modal-title"
            className="font-headline text-[26px] leading-tight text-silver-sheen truncate"
          >
            {item.title}
          </h2>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close preview"
          className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-light-outline-variant dark:border-dark-outline-variant hover:bg-light-surface-container dark:hover:bg-dark-surface-container-high transition-colors shrink-0"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="p-gutter-lg overflow-y-auto flex flex-col gap-gutter-lg">
        <div className="rounded-md overflow-hidden border border-light-outline-variant dark:border-dark-outline-variant relative">
          <CutlineImage
            src={item.imageUrl}
            alt={item.imageAlt}
            className="w-full h-56 sm:h-64"
            imgClassName={item.imageFocalClass ?? 'object-cover'}
          />
          {item.scenes[activeSceneIdx] && (
            <div className="absolute bottom-3 left-3 right-3 px-3 py-2 rounded-md bg-dark-surface-container-lowest/90 text-dark-on-surface flex items-center justify-between gap-2">
              <span className="font-body text-body-md truncate">
                {item.scenes[activeSceneIdx].caption}
              </span>
              <span className="font-mono text-mono-sm text-dark-primary shrink-0">
                SCENE {item.scenes[activeSceneIdx].index} · {item.scenes[activeSceneIdx].duration}
              </span>
            </div>
          )}
        </div>

        <div className="flex flex-col gap-gutter-sm">
          <div className="flex items-center justify-between">
            <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Timeline breakdown · Click a scene to scrub
            </span>
            <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
              {item.scenes.length} cuts
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
            {item.scenes.map((scene, idx) => {
              const selected = idx === activeSceneIdx;
              return (
                <button
                  key={scene.index}
                  type="button"
                  onClick={() => setActiveSceneIdx(idx)}
                  className={`text-left rounded-md border p-3 transition-colors ${
                    selected
                      ? 'border-accent bg-light-surface-container-low dark:bg-dark-surface-container'
                      : 'border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest hover:border-light-outline dark:hover:border-dark-outline'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-mono-sm text-light-primary dark:text-dark-primary">
                      {scene.index} · {scene.label}
                    </span>
                    <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                      {scene.duration}
                    </span>
                  </div>
                  <p className="font-body text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant mt-1">
                    {scene.visualNote}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        <div className="rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest px-3 py-2.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 min-w-0">
            <Terminal className="w-4 h-4 text-light-primary dark:text-dark-primary shrink-0" />
            <code className="font-mono text-mono-md truncate">{item.cliCommand}</code>
          </div>
          <button
            type="button"
            onClick={handleCopyCli}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-light-outline-variant dark:border-dark-outline-variant font-label text-label-sm hover:bg-light-surface-container dark:hover:bg-dark-surface-container-high transition-colors shrink-0"
          >
            {copiedCli ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copiedCli ? 'Copied' : 'Copy'}</span>
          </button>
        </div>
      </div>

      <div className="px-gutter-lg py-gutter-md border-t border-light-outline-variant/60 dark:border-dark-outline-variant/60 flex flex-wrap items-center justify-between gap-gutter-sm bg-light-surface-container-low dark:bg-dark-surface-container-lowest">
        <button
          type="button"
          onClick={onClose}
          className="px-4 py-2 rounded-full border border-light-outline-variant dark:border-dark-outline-variant font-label text-label-sm hover:bg-light-surface-container dark:hover:bg-dark-surface-container transition-colors"
        >
          Close
        </button>
        <button
          type="button"
          onClick={() => {
            onUseRecipe(item.recipePrompt);
            onClose();
          }}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container font-label text-label-sm hover:scale-[1.02] transition-transform"
        >
          <Play className="w-3.5 h-3.5" />
          <span>Load recipe in composer</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </motion.div>
  );
}

export function CutPreviewModal({ item, onClose, onUseRecipe }: CutPreviewModalProps) {
  useEffect(() => {
    if (!item) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [item, onClose]);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-sm p-gutter-md"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="cut-modal-title"
        >
          <CutPreviewModalContent
            key={item.id}
            item={item}
            onClose={onClose}
            onUseRecipe={onUseRecipe}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

interface PlanModalProps {
  tier: PricingTier | null;
  billingMode: 'monthly' | 'annual';
  onClose: () => void;
}

function PlanSelectionModalContent({
  tier,
  billingMode,
  onClose,
}: {
  tier: PricingTier;
  billingMode: 'monthly' | 'annual';
  onClose: () => void;
}) {
  const [email, setEmail] = useState('');
  const [workspaceName, setWorkspaceName] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedEmail = email.trim();
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Enter a valid studio email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const price = billingMode === 'annual' ? tier.annualPrice : tier.monthlyPrice;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 12, scale: 0.98 }}
      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
      onClick={(e) => e.stopPropagation()}
      className="w-full max-w-lg rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface overflow-hidden shadow-2xl"
    >
      <div className="flex items-center justify-between px-gutter-lg py-gutter-md border-b border-light-outline-variant/60 dark:border-dark-outline-variant/60">
        <div>
          <span className="font-mono text-mono-sm text-gold-label">
            {billingMode === 'annual' ? 'ANNUAL BILLING · SAVE 40%' : 'MONTHLY BILLING'}
          </span>
          <h2 id="plan-modal-title" className="font-headline text-[26px] leading-tight text-silver-sheen">
            Start with {tier.name} · {price}/mo
          </h2>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close plan setup"
          className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-light-outline-variant dark:border-dark-outline-variant hover:bg-light-surface-container dark:hover:bg-dark-surface-container-high transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {submitted ? (
        <div className="p-gutter-lg flex flex-col gap-gutter-md">
          <div className="inline-flex items-center gap-2 text-light-primary dark:text-dark-primary font-label text-label-lg">
            <Check className="w-5 h-5" />
            <span>Workspace reserved for {tier.name}</span>
          </div>
          <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            We prepared an activation link for{' '}
            <span className="text-light-on-surface dark:text-dark-on-surface font-medium">
              {email}
            </span>
            {workspaceName.trim() ? ` (${workspaceName.trim()})` : ''}. Install Cutline Studio for
            Apple Silicon or launch in Chrome anytime.
          </p>
          <div className="rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest p-3 font-mono text-mono-sm">
            brew install --cask cutline-studio
          </div>
          <button
            type="button"
            onClick={onClose}
            className="self-end px-5 py-2.5 rounded-full bg-light-inverse-surface dark:bg-dark-inverse-surface text-light-inverse-on-surface dark:text-dark-inverse-on-surface font-label text-label-sm"
          >
            Done
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="p-gutter-lg flex flex-col gap-gutter-md">
          <ul className="flex flex-col gap-2 text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {tier.features.map((feat) => (
              <li key={feat} className="flex items-start gap-2">
                <Check className="w-4 h-4 text-light-primary dark:text-dark-primary mt-1 shrink-0" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-col gap-gutter-sm pt-2 border-t border-light-outline-variant/50 dark:border-dark-outline-variant/50">
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Studio email
              </span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="director@studio.com"
                required
                className="rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest px-3 py-2 font-body text-body-md focus:border-accent focus:outline-none"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Workspace name (optional)
              </span>
              <input
                type="text"
                value={workspaceName}
                onChange={(e) => setWorkspaceName(e.target.value)}
                placeholder="North Coast Films"
                className="rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest px-3 py-2 font-body text-body-md focus:border-accent focus:outline-none"
              />
            </label>
            {error && (
              <p className="font-label text-label-sm text-light-error dark:text-dark-error" role="alert">
                {error}
              </p>
            )}
          </div>

          <div className="flex items-center justify-end gap-gutter-sm pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-full border border-light-outline-variant dark:border-dark-outline-variant font-label text-label-sm"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-full bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container font-label text-label-sm hover:scale-[1.02] transition-transform"
            >
              Reserve {tier.name} workspace
            </button>
          </div>
        </form>
      )}
    </motion.div>
  );
}

export function PlanSelectionModal({ tier, billingMode, onClose }: PlanModalProps) {
  useEffect(() => {
    if (!tier) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [tier, onClose]);

  return (
    <AnimatePresence>
      {tier && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-sm p-gutter-md"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="plan-modal-title"
        >
          <PlanSelectionModalContent
            key={tier.id}
            tier={tier}
            billingMode={billingMode}
            onClose={onClose}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
