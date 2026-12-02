"use client";

import { useEffect, useRef, useState } from "react";
import {
  SlidersHorizontal,
  PenLine,
  ArrowUp,
  Loader2,
  Paperclip,
  X,
} from "lucide-react";
import HeroOrbitalReel, {
  type OrbitalReelItem,
} from "@/components/HeroOrbitalReel";
import {
  ASPECT_MODES,
  DEMO_PROMPTS,
  HERO_PRESETS,
  type DirectorPlan,
} from "@/lib/cardboard-data";

interface AttachedMedia {
  name: string;
  sizeLabel: string;
}

interface HeroSectionProps {
  prompt: string;
  onPromptChange: (value: string) => void;
  selectedAspectId: string;
  onAspectChange: (id: string) => void;
  onPlanGenerated: (plan: DirectorPlan) => void;
}

export default function HeroSection({
  prompt,
  onPromptChange,
  selectedAspectId,
  onAspectChange,
  onPlanGenerated,
}: HeroSectionProps) {
  const [typedPlaceholder, setTypedPlaceholder] = useState(DEMO_PROMPTS[0]);
  const [isFocused, setIsFocused] = useState(false);
  const [improving, setImproving] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [attachedFiles, setAttachedFiles] = useState<AttachedMedia[]>([]);
  const [focusedPresetIdx, setFocusedPresetIdx] = useState<number | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const currentAspect =
    ASPECT_MODES.find((m) => m.id === selectedAspectId) ?? ASPECT_MODES[0];

  useEffect(() => {
    if (isFocused || prompt.length > 0) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    let demoIdx = 0;
    let charIdx = 0;
    let timer: ReturnType<typeof setTimeout>;

    const tick = () => {
      const target = DEMO_PROMPTS[demoIdx];
      charIdx += 1;
      setTypedPlaceholder(target.slice(0, charIdx));
      if (charIdx >= target.length) {
        timer = setTimeout(() => {
          charIdx = 0;
          demoIdx = (demoIdx + 1) % DEMO_PROMPTS.length;
          timer = setTimeout(tick, 380);
        }, 2400);
      } else {
        timer = setTimeout(tick, 36);
      }
    };

    timer = setTimeout(tick, 800);
    return () => clearTimeout(timer);
  }, [isFocused, prompt.length]);

  const handleCycleAspect = () => {
    const idx = ASPECT_MODES.findIndex((m) => m.id === selectedAspectId);
    const next = ASPECT_MODES[(idx + 1) % ASPECT_MODES.length];
    onAspectChange(next.id);
  };

  const handleFilePick = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    const picked: AttachedMedia[] = Array.from(files)
      .slice(0, 3)
      .map((f) => ({
        name: f.name,
        sizeLabel:
          f.size > 1024 * 1024
            ? `${(f.size / (1024 * 1024)).toFixed(1)} MB`
            : `${Math.max(1, Math.round(f.size / 1024))} KB`,
      }));
    setAttachedFiles((prev) => {
      const existingNames = new Set(prev.map((item) => item.name));
      return [...prev, ...picked.filter((p) => !existingNames.has(p.name))].slice(
        0,
        3
      );
    });
    e.target.value = "";
  };

  const buildPromptWithMedia = (base: string) => {
    if (attachedFiles.length === 0) return base;
    const fileList = attachedFiles.map((f) => f.name).join(", ");
    return `${base} [Source footage attached: ${fileList}]`;
  };

  const handleImprovePrompt = async () => {
    setErrorMsg(null);
    setImproving(true);
    try {
      const res = await fetch("/api/prompt/improve", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: buildPromptWithMedia(prompt.trim()),
          aspectRatio: currentAspect.ratio,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || "Could not refine prompt right now.");
        return;
      }
      if (data.improvedPrompt) {
        onPromptChange(data.improvedPrompt);
        textareaRef.current?.focus();
      }
    } catch {
      setErrorMsg("Network error while refining prompt. Please try again.");
    } finally {
      setImproving(false);
    }
  };

  const handleSubmitPrompt = async () => {
    const activePrompt = prompt.trim() || typedPlaceholder;
    setErrorMsg(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/director/plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: buildPromptWithMedia(activePrompt),
          aspectRatio: currentAspect.ratio,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || "Could not assemble cut plan.");
        return;
      }
      if (data.plan) {
        onPlanGenerated(data.plan);
      }
    } catch {
      setErrorMsg("Network error while building video cut plan.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleSelectReelItem = (item: OrbitalReelItem) => {
    setErrorMsg(null);
    setFocusedPresetIdx(item.presetIndex);
    onPromptChange(item.prompt);
    textareaRef.current?.focus();
  };

  return (
    <section className="relative pt-10 pb-10 lg:pt-12 lg:pb-12 px-6 overflow-hidden">
      <HeroOrbitalReel
        targetIndex={focusedPresetIdx}
        onSelectReelItem={handleSelectReelItem}
      >
        <div className="w-full max-w-2xl mx-auto text-center flex flex-col items-center gap-5 lg:px-8 lg:py-6 lg:rounded-2xl lg:bg-light-surface/82 lg:dark:bg-dark-surface/82 lg:backdrop-blur-[3px]">
          <h1 className="font-display text-[36px] leading-[42px] lg:text-[60px] lg:leading-[66px] tracking-[-0.75px] lg:tracking-[-1.4px] font-medium text-light-on-surface dark:text-dark-on-surface text-balance max-w-2xl">
            Make any video you can think of
          </h1>

          {/* Studio Prompt Composer */}
          <div className="w-full rounded-xl border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-low p-4 transition-colors duration-150 focus-within:border-accent text-left shadow-sm">
            <label htmlFor="hero-prompt" className="sr-only">
              Describe your video
            </label>
            <textarea
              ref={textareaRef}
              id="hero-prompt"
              rows={2}
              value={prompt}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              onChange={(e) => {
                setErrorMsg(null);
                onPromptChange(e.target.value);
              }}
              onKeyDown={(e) => {
                if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
                  e.preventDefault();
                  handleSubmitPrompt();
                }
              }}
              placeholder={typedPlaceholder}
              className="w-full resize-none border-0 bg-transparent p-0 font-body text-[17px] leading-[27px] text-light-on-surface dark:text-dark-on-surface placeholder:text-light-outline dark:placeholder:text-dark-outline focus:outline-none focus:ring-0"
            />

            {attachedFiles.length > 0 && (
              <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 font-mono text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {attachedFiles.map((file) => (
                  <span
                    key={file.name}
                    className="inline-flex items-center gap-1.5"
                  >
                    <span className="text-light-on-surface dark:text-dark-on-surface">
                      {file.name}
                    </span>
                    <span className="tabular-nums opacity-70">
                      {file.sizeLabel}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setAttachedFiles((prev) =>
                          prev.filter((item) => item.name !== file.name)
                        )
                      }
                      aria-label={`Remove ${file.name}`}
                      className="hover:text-light-error dark:hover:text-dark-error cursor-pointer"
                    >
                      <X className="w-3 h-3" aria-hidden="true" />
                    </button>
                  </span>
                ))}
              </div>
            )}

            <div className="mt-4 pt-3 border-t border-light-outline-variant/50 dark:border-dark-outline-variant/50 flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="video/*,audio/*,image/*"
                  multiple
                  onChange={handleFilePick}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border border-light-outline-variant/80 dark:border-dark-outline-variant/80 bg-transparent text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface hover:bg-light-surface-container dark:hover:bg-dark-surface-container font-label text-[12px] leading-[16px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer"
                >
                  <Paperclip className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Add footage</span>
                </button>

                <button
                  type="button"
                  onClick={handleCycleAspect}
                  title="Cycle frame ratio"
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border border-light-outline-variant/80 dark:border-dark-outline-variant/80 bg-light-surface-container/70 dark:bg-dark-surface-container/70 text-light-on-surface dark:text-dark-on-surface font-label text-[12px] leading-[16px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high cursor-pointer"
                >
                  <SlidersHorizontal
                    className="w-3.5 h-3.5"
                    aria-hidden="true"
                  />
                  <span>{currentAspect.label}</span>
                </button>

                <button
                  type="button"
                  onClick={handleImprovePrompt}
                  disabled={improving || submitting}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border border-light-outline-variant/80 dark:border-dark-outline-variant/80 bg-light-surface-container/70 dark:bg-dark-surface-container/70 text-light-on-surface dark:text-dark-on-surface font-label text-[12px] leading-[16px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high disabled:opacity-60 cursor-pointer"
                >
                  {improving ? (
                    <Loader2
                      className="w-3.5 h-3.5 animate-spin"
                      aria-hidden="true"
                    />
                  ) : (
                    <PenLine className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                  <span>{improving ? "Refining..." : "Tighten prompt"}</span>
                </button>
              </div>

              <div className="flex items-center gap-2.5">
                <span className="hidden sm:inline font-mono text-[11px] text-light-outline dark:text-dark-outline tabular-nums">
                  ⌘⏎
                </span>
                <button
                  type="button"
                  onClick={handleSubmitPrompt}
                  disabled={submitting || improving}
                  aria-label="Create video from prompt"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container transition-transform duration-150 hover:scale-105 active:scale-95 disabled:opacity-60 cursor-pointer"
                >
                  {submitting ? (
                    <Loader2
                      className="w-4 h-4 animate-spin"
                      aria-hidden="true"
                    />
                  ) : (
                    <ArrowUp className="w-4 h-4" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>

            {errorMsg && (
              <p
                role="alert"
                className="mt-2 font-body text-[13px] text-light-error dark:text-dark-error"
              >
                {errorMsg}
              </p>
            )}
          </div>

          {/* Starter Prompts synced directly with the 3D Orbital Reel */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {HERO_PRESETS.map((preset, idx) => (
              <button
                key={preset.label}
                type="button"
                onMouseEnter={() => setFocusedPresetIdx(idx)}
                onClick={() => {
                  setErrorMsg(null);
                  setFocusedPresetIdx(idx);
                  onPromptChange(preset.prompt);
                  textareaRef.current?.focus();
                }}
                className="px-3 py-1.5 rounded-md border border-light-outline-variant/80 dark:border-dark-outline-variant/80 bg-light-surface-container-lowest/85 dark:bg-dark-surface-container-low/85 text-light-on-surface-variant dark:text-dark-on-surface-variant font-label text-[12px] leading-[16px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-light-surface-container dark:hover:bg-dark-surface-container hover:text-light-on-surface dark:hover:text-dark-on-surface hover:border-accent/60 cursor-pointer"
              >
                {preset.label}
              </button>
            ))}
          </div>

          <p className="font-label text-[12px] leading-[16px] font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant">
            or make it in{" "}
            <span className="text-light-on-surface dark:text-dark-on-surface font-semibold">
              ChatGPT
            </span>{" "}
            ·{" "}
            <span className="text-light-on-surface dark:text-dark-on-surface font-semibold">
              Claude
            </span>
          </p>
        </div>
      </HeroOrbitalReel>
    </section>
  );
}
