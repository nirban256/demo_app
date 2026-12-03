'use client';

import {
  ArrowRight,
  Check,
  Copy,
  Loader2,
  Pause,
  Play,
  PlayCircle,
  RotateCcw,
} from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import {
  DEFAULT_DEMO_PROMPTS,
  HERO_PRESETS,
  HOME_BENTO_ITEMS,
  PRICING_TIERS,
  QUICK_START_RECIPES,
  STITCH_IMAGES,
  WORKFLOW_STAGES,
  type GeneratedCut,
  type PricingTier,
  type RouteView,
  type ShowcaseItem,
} from '@/lib/cutline-data';
import { CutlineImage } from './CutlineImage';

interface HomeViewProps {
  promptText: string;
  onPromptChange: (val: string) => void;
  billingMode: 'monthly' | 'annual';
  onBillingChange: (mode: 'monthly' | 'annual') => void;
  onNavigate: (route: RouteView) => void;
  onInspectItem: (item: ShowcaseItem) => void;
  onSelectPlan: (tier: PricingTier) => void;
  promptInputRef: React.RefObject<HTMLTextAreaElement | null>;
}

const WAVE_DELAYS = [0, 120, 240, 80, 200, 320, 140];

export function HomeView({
  promptText,
  onPromptChange,
  billingMode,
  onBillingChange,
  onNavigate,
  onInspectItem,
  onSelectPlan,
  promptInputRef,
}: HomeViewProps) {
  const [typedPlaceholder, setTypedPlaceholder] = useState(DEFAULT_DEMO_PROMPTS[0]);
  const [isPromptFocused, setIsPromptFocused] = useState(false);
  const [activeStageId, setActiveStageId] = useState(WORKFLOW_STAGES[0].id);
  const [copiedStageCli, setCopiedStageCli] = useState(false);

  // Live Studio Preview state
  const [isPlaying, setIsPlaying] = useState(true);
  const [showCaptions, setShowCaptions] = useState(true);
  const [timecodeFrames, setTimecodeFrames] = useState(14 * 24 + 20);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generateError, setGenerateError] = useState<string | null>(null);
  const [generatedCut, setGeneratedCut] = useState<GeneratedCut | null>(null);
  const [activeCutSceneIdx, setActiveCutSceneIdx] = useState(0);

  const typingTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Auto-typing placeholder loop matching Stitch behavior
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || isPromptFocused || promptText.length > 0) {
      return;
    }

    let promptIdx = 0;
    let charIdx = 0;
    let cancelled = false;

    const tick = () => {
      if (cancelled) return;
      const current = DEFAULT_DEMO_PROMPTS[promptIdx];
      charIdx += 1;
      setTypedPlaceholder(current.slice(0, charIdx));
      if (charIdx >= current.length) {
        typingTimerRef.current = setTimeout(() => {
          charIdx = 0;
          promptIdx = (promptIdx + 1) % DEFAULT_DEMO_PROMPTS.length;
          typingTimerRef.current = setTimeout(tick, 300);
        }, 2000);
      } else {
        typingTimerRef.current = setTimeout(tick, 36);
      }
    };

    typingTimerRef.current = setTimeout(tick, 600);
    return () => {
      cancelled = true;
      if (typingTimerRef.current) clearTimeout(typingTimerRef.current);
    };
  }, [isPromptFocused, promptText]);

  // Live hero timecode
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !isPlaying) {
      return;
    }
    const interval = setInterval(() => {
      setTimecodeFrames((prev) => (prev + 1) % (60 * 24));
    }, 125);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const seconds = Math.floor(timecodeFrames / 24);
  const frames = timecodeFrames % 24;
  const formattedTimecode = `00:${seconds < 10 ? `0${seconds}` : seconds}:${
    frames < 10 ? `0${frames}` : frames
  }`;

  const activeStage = WORKFLOW_STAGES.find((s) => s.id === activeStageId) ?? WORKFLOW_STAGES[0];
  const activeScene = generatedCut?.scenes[activeCutSceneIdx] ?? null;

  const handlePresetClick = (presetPrompt: string) => {
    setGenerateError(null);
    onPromptChange(presetPrompt);
    promptInputRef.current?.focus();
  };

  const handleBuildCut = async () => {
    const brief = promptText.trim() || typedPlaceholder;
    if (!brief) return;

    setIsGenerating(true);
    setGenerateError(null);

    try {
      const res = await fetch('/api/cut/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: brief }),
      });
      const data = await res.json();
      if (!res.ok) {
        setGenerateError(data.error || 'Could not assemble cut plan.');
        return;
      }
      if (data.cut) {
        setGeneratedCut(data.cut);
        setActiveCutSceneIdx(0);
        setTimecodeFrames(0);
        setIsPlaying(true);
      }
    } catch {
      setGenerateError('Network error while connecting to Cutline assembly service.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopyStageCli = async () => {
    try {
      await navigator.clipboard.writeText(activeStage.cliCommand);
      setCopiedStageCli(true);
      setTimeout(() => setCopiedStageCli(false), 1800);
    } catch {
      // Clipboard blocked
    }
  };

  const handleRecipeLoad = (recipePrompt: string) => {
    setGenerateError(null);
    onPromptChange(recipePrompt);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => {
      promptInputRef.current?.focus();
    }, 350);
  };

  return (
    <div>
      {/* ASYMMETRIC SPLIT EDITORIAL HERO */}
      <section className="py-16 lg:py-24 px-page-margin">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          {/* Left: Headline + Prompt Composer */}
          <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
            <h1 className="hero-enter font-display text-display-lg-mobile lg:text-display-lg text-balance">
              <span className="text-metallic-hero">Direct video at the </span>
              <em className="italic font-medium text-gold-foil">speed of thought.</em>
            </h1>
            <p className="hero-enter hero-delay-1 font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-xl text-pretty">
              Drop raw clips or start from a sentence. Cutline assembles your first cut, scores the
              rhythm, and hands you a timeline ready for precision edits.
            </p>

            {/* Prompt Composer */}
            <div className="hero-enter hero-delay-2 rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-low p-gutter-md focus-within:border-accent transition-colors">
              <label htmlFor="hero-prompt" className="sr-only">
                Describe your film
              </label>
              <textarea
                ref={promptInputRef}
                id="hero-prompt"
                rows={2}
                value={promptText}
                onChange={(e) => {
                  setGenerateError(null);
                  onPromptChange(e.target.value);
                }}
                onFocus={() => setIsPromptFocused(true)}
                onBlur={() => setIsPromptFocused(false)}
                placeholder={typedPlaceholder}
                className="w-full resize-none border-0 bg-transparent p-0 font-body text-body-lg text-light-on-surface dark:text-dark-on-surface placeholder:text-light-outline dark:placeholder:text-dark-outline focus:outline-none focus:ring-0"
              />
              <div className="mt-gutter-md pt-gutter-sm border-t border-light-outline-variant/50 dark:border-dark-outline-variant/50 flex flex-wrap items-center justify-between gap-gutter-sm">
                <div className="flex flex-wrap items-center gap-gutter-xs">
                  {HERO_PRESETS.map((preset) => (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => handlePresetClick(preset.prompt)}
                      className="px-3 py-1 rounded-full border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface-variant dark:text-dark-on-surface-variant font-label text-label-sm whitespace-nowrap shrink-0 hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors"
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={handleBuildCut}
                  disabled={isGenerating}
                  aria-label="Generate cut"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container font-label text-label-sm whitespace-nowrap shrink-0 hover:scale-[1.03] transition-transform disabled:opacity-70"
                >
                  {isGenerating ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Assembling</span>
                    </>
                  ) : (
                    <>
                      <span>Build cut</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </div>

            {generateError && (
              <div
                role="alert"
                className="rounded-md border border-light-error/40 dark:border-dark-error/40 bg-light-error-container/50 dark:bg-dark-error-container/30 px-gutter-md py-2.5 text-body-md text-light-on-error-container dark:text-dark-on-error-container"
              >
                {generateError}
              </div>
            )}
          </div>

          {/* Right: Live Studio Preview Card */}
          <div className="hero-enter hero-delay-3 lg:col-span-5">
            <div className="rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low p-gutter-md flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-mono-sm text-gold-label truncate">
                  {generatedCut
                    ? `${generatedCut.title.toUpperCase()} · ${generatedCut.aspectRatio} · ${generatedCut.bpm} BPM`
                    : 'STUDIO PREVIEW · 4K'}
                </span>
                <div className="flex items-center gap-2 shrink-0">
                  {generatedCut && (
                    <button
                      type="button"
                      onClick={() => {
                        setGeneratedCut(null);
                        setActiveCutSceneIdx(0);
                      }}
                      title="Reset preview"
                      aria-label="Reset preview to studio default"
                      className="inline-flex items-center justify-center w-6 h-6 rounded-full border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface"
                    >
                      <RotateCcw className="w-3 h-3" />
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setIsPlaying((prev) => !prev)}
                    aria-label={isPlaying ? 'Pause studio preview' : 'Play studio preview'}
                    className="inline-flex items-center gap-1.5 font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface tabular-nums"
                  >
                    {isPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                    <span>{formattedTimecode}</span>
                  </button>
                </div>
              </div>

              <div className="rounded-md overflow-hidden border border-light-outline-variant dark:border-dark-outline-variant relative">
                <CutlineImage
                  src={STITCH_IMAGES.furnace}
                  alt="Studio preview frame"
                  className="w-full h-64"
                  priority
                />
                {showCaptions && (
                  <div className="absolute bottom-3 left-3 right-3 px-3 py-2 rounded-md bg-dark-surface-container-lowest/85 text-dark-on-surface flex items-center justify-between gap-2">
                    <span className="font-body text-body-md truncate">
                      {activeScene
                        ? `“${activeScene.caption}”`
                        : '“Crafted by hand, cut to the beat.”'}
                    </span>
                    <button
                      type="button"
                      onClick={() => setShowCaptions((prev) => !prev)}
                      aria-label="Toggle captions"
                      className="font-mono text-mono-sm text-dark-primary shrink-0 hover:underline"
                    >
                      CC
                    </button>
                  </div>
                )}
                {!showCaptions && (
                  <button
                    type="button"
                    onClick={() => setShowCaptions(true)}
                    aria-label="Enable captions"
                    className="absolute bottom-3 right-3 px-2.5 py-1 rounded-md bg-dark-surface-container-lowest/80 font-mono text-mono-sm text-dark-on-surface-variant hover:text-dark-on-surface"
                  >
                    CC OFF
                  </button>
                )}
              </div>

              <div className="relative rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest p-3 flex flex-col gap-2 overflow-hidden">
                <div
                  className={`playhead-sweep ${
                    isPlaying ? '' : 'is-paused'
                  } absolute top-0 bottom-0 left-6 w-0.5 bg-accent z-10 pointer-events-none`}
                />
                {generatedCut && generatedCut.scenes.length > 0 ? (
                  <div className="grid grid-cols-4 gap-1.5">
                    {generatedCut.scenes.slice(0, 4).map((sc, idx) => {
                      const active = idx === activeCutSceneIdx;
                      return (
                        <button
                          key={sc.index || idx}
                          type="button"
                          onClick={() => setActiveCutSceneIdx(idx)}
                          className={`h-6 rounded-sm px-2 text-left font-mono text-mono-sm truncate transition-colors ${
                            active
                              ? 'bg-accent/25 border border-accent text-light-on-surface dark:text-dark-on-surface'
                              : 'bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface-variant dark:text-dark-on-surface-variant'
                          }`}
                          title={`${sc.label} (${sc.duration})`}
                        >
                          {sc.index} · {sc.label}
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <div className="shimmer-bar h-5 rounded-sm bg-accent/20 border border-accent/40 px-2 flex items-center font-mono text-mono-sm text-light-on-surface dark:text-dark-on-surface">
                    Scene 04 · Molten Forge (4.2s)
                  </div>
                )}

                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-end gap-1 h-5">
                    {WAVE_DELAYS.map((delay) => (
                      <span
                        key={delay}
                        className={`wave-bar ${
                          isPlaying ? '' : 'is-paused'
                        } w-1 h-full rounded-full bg-accent`}
                        style={{ animationDelay: `${delay}ms` }}
                      />
                    ))}
                  </div>
                  {activeScene && (
                    <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
                      {activeScene.visualNote}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTERACTIVE WORKFLOW STAGE */}
      <section className="py-16 lg:py-24 px-page-margin border-t border-light-outline-variant/40 dark:border-dark-outline-variant/40">
        <div className="max-w-7xl mx-auto flex flex-col gap-gutter-xl">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col gap-gutter-xs max-w-2xl"
          >
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-silver-sheen">
              One workspace from rough idea to final master
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Switch chapters to see how Cutline handles story, sound, and team delivery.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-stretch"
          >
            {/* Left Chapter Tabs */}
            <div
              className="lg:col-span-5 flex flex-col gap-gutter-sm"
              role="tablist"
              aria-label="Workflow stages"
            >
              {WORKFLOW_STAGES.map((stage) => {
                const selected = stage.id === activeStage.id;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveStageId(stage.id)}
                    className={`text-left rounded-lg border p-gutter-md transition-colors ${
                      selected
                        ? 'border-gold-accent bg-light-surface-container-low dark:bg-dark-surface-container-low'
                        : 'border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest hover:border-light-outline dark:hover:border-dark-outline'
                    }`}
                  >
                    <span
                      className={`font-mono text-mono-sm ${
                        selected
                          ? 'text-gold-label'
                          : 'text-light-outline dark:text-dark-outline'
                      }`}
                    >
                      {stage.number}
                    </span>
                    <h3 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface mt-1">
                      {stage.tabTitle}
                    </h3>
                    <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant mt-1">
                      {stage.tabSummary}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Right Dynamic Stage Preview */}
            <div
              role="tabpanel"
              className="lg:col-span-7 rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low p-gutter-xl flex flex-col justify-between gap-gutter-lg"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-mono-sm text-gold-label">
                  {activeStage.badge}
                </span>
                <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {activeStage.statusLabel}
                </span>
              </div>
              <div className="flex flex-col gap-gutter-sm">
                <h3 className="font-headline text-headline-md text-silver-sheen">
                  {activeStage.stageTitle}
                </h3>
                <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-xl">
                  {activeStage.stageDesc}
                </p>
              </div>
              <div className="rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest p-gutter-md flex items-center justify-between gap-gutter-md">
                <code className="font-mono text-mono-md text-light-on-surface dark:text-dark-on-surface truncate">
                  {activeStage.cliCommand}
                </code>
                <button
                  type="button"
                  onClick={handleCopyStageCli}
                  aria-label="Copy CLI command"
                  className="inline-flex items-center gap-1.5 font-mono text-mono-sm text-light-primary dark:text-dark-primary shrink-0 hover:underline"
                >
                  {copiedStageCli ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Ready</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* BENTO SHOWCASE GRID */}
      <section className="py-16 lg:py-24 px-page-margin border-t border-light-outline-variant/40 dark:border-dark-outline-variant/40">
        <div className="max-w-7xl mx-auto flex flex-col gap-gutter-xl">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md">
            <div>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-silver-sheen">
                Built in the studio
              </h2>
              <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Real films, product spots, and social cuts directed with Cutline.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('showcase')}
              className="self-start sm:self-auto font-label text-label-lg text-gold-label hover:underline whitespace-nowrap shrink-0"
            >
              View all recipes →
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-md">
            {HOME_BENTO_ITEMS.map((item) => (
              <article
                key={item.id}
                className={`card-lift ${item.bentoSpan ?? 'md:col-span-4'} rounded-lg overflow-hidden border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low`}
              >
                <button
                  type="button"
                  onClick={() => onInspectItem(item)}
                  className="w-full text-left block group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  <CutlineImage
                    src={item.imageUrl}
                    alt={item.imageAlt}
                    className={`w-full ${item.imageHeightClass ?? 'h-52'}`}
                    imgClassName={item.imageFocalClass ?? 'object-cover'}
                  />
                  <div className="p-gutter-md flex items-center justify-between gap-gutter-sm">
                    <div className="min-w-0">
                      <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface truncate">
                        {item.title}
                      </h3>
                      <p className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums truncate">
                        {item.meta}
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

          {/* Quick-Start Recipes Strip */}
          <div className="pt-gutter-lg border-t border-light-outline-variant/40 dark:border-dark-outline-variant/40 flex flex-col gap-gutter-md">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-headline text-[26px] leading-tight text-silver-sheen">
                Quick-start recipes
              </h3>
              <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Click any recipe to load in prompt
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
              {QUICK_START_RECIPES.map((recipe) => (
                <button
                  key={recipe.id}
                  type="button"
                  onClick={() => handleRecipeLoad(recipe.prompt)}
                  className="card-lift text-left rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest p-gutter-md flex flex-col gap-1.5 hover:border-gold-accent transition-colors"
                >
                  <span className="font-mono text-mono-sm text-gold-label">
                    {recipe.badge}
                  </span>
                  <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                    {recipe.title}
                  </span>
                  <span className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {recipe.subtitle}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FOCUSED 3-TIER PRICING */}
      <section className="py-16 lg:py-24 px-page-margin border-t border-light-outline-variant/40 dark:border-dark-outline-variant/40">
        <div className="max-w-7xl mx-auto flex flex-col items-center gap-gutter-xl">
          <div className="text-center flex flex-col items-center gap-gutter-sm">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-silver-sheen">
              Simple plans for every cut
            </h2>
            <div className="mt-gutter-sm inline-flex items-center p-1 rounded-full border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low">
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
                  <div className="flex flex-col gap-gutter-md">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
                        {tier.name}
                      </h3>
                      {tier.badge && (
                        <span className="px-2.5 py-0.5 rounded-full bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container font-label text-label-sm">
                          {tier.badge}
                        </span>
                      )}
                    </div>
                    <div className="flex items-baseline gap-1">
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
                    <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {tier.description}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectPlan(tier)}
                    className={`w-full text-center py-2.5 rounded-full font-label text-label-lg transition-transform hover:scale-[1.01] ${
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
    </div>
  );
}
