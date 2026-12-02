"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Play,
  Film,
  Video,
  Link2,
  Check,
  Volume2,
  Pause,
  ChevronRight,
  Scissors,
  Plus,
} from "lucide-react";
import {
  CATEGORY_TABS,
  SHOWCASE_VIDEOS,
  VOICE_CLONE_SCRIPTS,
  type AppRoute,
  type ShowcaseItem,
} from "@/lib/cardboard-data";

const WAVEFORM_HEIGHTS = [34, 62, 48, 88, 72, 96, 54, 82, 40, 68, 90, 58, 42, 76];

export function BentoShowcaseSection({
  onSelectShowcase,
  onNavigate,
}: {
  onSelectShowcase: (item: ShowcaseItem) => void;
  onNavigate: (route: AppRoute) => void;
}) {
  return (
    <section
      id="showcase"
      className="py-16 lg:py-24 px-6"
    >
      <div className="max-w-7xl mx-auto flex flex-col items-center gap-8">
        <div className="text-center flex flex-col gap-2">
          <h2 className="font-headline text-[30px] leading-[36px] lg:text-[44px] lg:leading-[50px] tracking-[-0.75px] font-medium text-light-on-surface dark:text-dark-on-surface">
            Made with Cardboard
          </h2>
          <p className="font-body text-[18px] leading-[28px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Remarkable video quality
          </p>
        </div>

        {/* Bento Video Gallery */}
        <div className="w-full grid grid-cols-1 md:grid-cols-12 gap-4">
          {SHOWCASE_VIDEOS.map((item) => {
            if (item.isTypographic) {
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectShowcase(item)}
                  className={`${item.colSpanClass} text-left rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low p-6 flex flex-col justify-between gap-5 card-lift hover:border-light-outline dark:hover:border-dark-outline cursor-pointer`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] leading-[14px] font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {item.kicker}
                    </span>
                    <span className="font-mono text-[11px] leading-[14px] text-light-primary dark:text-dark-primary tabular-nums">
                      00:18.00
                    </span>
                  </div>

                  {/* Bespoke Motion Keyframe Curve Diagram */}
                  <div className="flex flex-col gap-3">
                    <div className="h-16 w-full rounded-md bg-light-surface-container dark:bg-dark-surface-container-lowest/80 px-3 py-2 flex items-center justify-between overflow-hidden">
                      <svg
                        viewBox="0 0 220 48"
                        className="w-full h-10 text-accent"
                        fill="none"
                        aria-hidden="true"
                      >
                        <line
                          x1="0"
                          y1="40"
                          x2="220"
                          y2="40"
                          stroke="currentColor"
                          strokeOpacity="0.18"
                          strokeWidth="1"
                        />
                        <path
                          d="M 8 40 C 52 40, 68 8, 118 8 C 168 8, 178 32, 212 10"
                          stroke="currentColor"
                          strokeWidth="1.75"
                          strokeLinecap="round"
                        />
                        <rect
                          x="5"
                          y="37"
                          width="6"
                          height="6"
                          transform="rotate(45 8 40)"
                          fill="currentColor"
                        />
                        <rect
                          x="115"
                          y="5"
                          width="6"
                          height="6"
                          transform="rotate(45 118 8)"
                          fill="currentColor"
                        />
                        <rect
                          x="209"
                          y="7"
                          width="6"
                          height="6"
                          transform="rotate(45 212 10)"
                          fill="currentColor"
                        />
                      </svg>
                    </div>

                    <div className="flex flex-col gap-1">
                      <h3 className="font-headline text-[32px] leading-[38px] tracking-[-0.5px] font-medium text-light-on-surface dark:text-dark-on-surface">
                        {item.title}
                      </h3>
                      <p className="font-body text-[15px] leading-[23px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-light-outline-variant/60 dark:border-dark-outline-variant/60">
                    <span className="font-mono text-[11px] leading-[14px] font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                      {item.meta}
                    </span>
                    <span className="inline-flex items-center gap-1 font-label text-[12px] font-medium text-light-on-surface dark:text-dark-on-surface">
                      <span>Inspect cut</span>
                      <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </button>
              );
            }

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectShowcase(item)}
                className={`${item.colSpanClass} text-left group relative rounded-lg overflow-hidden border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low flex flex-col cursor-pointer`}
              >
                <div
                  className={`relative w-full ${item.heightClass} overflow-hidden bg-dark-surface-container-lowest frame-matte`}
                >
                  {item.image && (
                    <Image
                      src={item.image}
                      alt={item.imageAlt || item.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                      referrerPolicy="no-referrer"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-end justify-between p-3.5">
                    <span className="font-mono text-[11px] text-white/90 tabular-nums">
                      {item.duration} · {item.aspect}
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm bg-black/75 text-white font-label text-[11px] font-medium">
                      <Play className="w-3 h-3 fill-current" aria-hidden="true" />
                      <span>Preview</span>
                    </span>
                  </div>
                </div>
                <div className="p-4 flex items-center justify-between gap-3 w-full">
                  <div className="min-w-0">
                    <h3 className="font-title text-[16px] leading-[24px] font-semibold text-light-on-surface dark:text-dark-on-surface truncate">
                      {item.title}
                    </h3>
                    <p className="font-mono text-[11px] leading-[14px] font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                      {item.meta}
                    </p>
                  </div>
                  <ChevronRight
                    className="w-4 h-4 text-light-outline dark:text-dark-outline group-hover:text-light-on-surface dark:group-hover:text-dark-on-surface transition-colors shrink-0"
                    aria-hidden="true"
                  />
                </div>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => onNavigate("pricing")}
          className="inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-light-inverse-surface dark:bg-dark-inverse-surface text-light-inverse-on-surface dark:text-dark-inverse-on-surface font-label text-[14px] leading-[20px] font-semibold whitespace-nowrap transition-opacity duration-150 hover:opacity-90 active:scale-[0.98] cursor-pointer"
        >
          Get started
        </button>
      </div>
    </section>
  );
}

export function ThreeStepsSection({
  onOpenExport,
}: {
  onOpenExport: (title: string) => void;
}) {
  const [linkCopied, setLinkCopied] = useState(false);

  const handleCopyLink = () => {
    setLinkCopied(true);
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard
        .writeText("https://cardboard.video/share/northwind-launch")
        .catch(() => {});
    }
    setTimeout(() => setLinkCopied(false), 2000);
  };

  return (
    <section className="py-16 lg:py-24 px-6">
      <div className="max-w-7xl mx-auto flex flex-col gap-10">
        <div className="flex flex-col gap-2 max-w-2xl">
          <h2 className="font-headline text-[30px] leading-[36px] lg:text-[44px] lg:leading-[50px] tracking-[-0.75px] font-medium text-light-on-surface dark:text-dark-on-surface">
            Your first video in three steps
          </h2>
          <p className="font-body text-[18px] leading-[28px] text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
            Describe it, direct it, and share it. Here&apos;s how your first
            cut comes together.
          </p>
        </div>

        {/* Single-elevation architectural columns without nested double-bordered boxes */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {/* Step 1: Describe it */}
          <article className="flex flex-col justify-between gap-6 pt-5 border-t border-light-outline-variant dark:border-dark-outline-variant">
            <div className="rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low p-5 flex flex-col gap-4 min-h-[124px] justify-between">
              <p className="font-body text-[15px] leading-[23px] text-light-on-surface dark:text-dark-on-surface">
                &ldquo;Turn my product demo into a launch video&rdquo;
              </p>
              <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] leading-[14px] font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant">
                <span className="inline-flex items-center gap-1.5">
                  <Video className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                  demo.mp4
                </span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1.5">
                  <Film className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                  b-roll.mov
                </span>
              </div>
            </div>
            <div className="flex flex-col gap-1.5">
              <h3 className="font-title text-[20px] leading-[28px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                Describe it
              </h3>
              <p className="font-body text-[15px] leading-[23px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Use a prompt, your footage, or both, and Cardboard builds your
                editable first cut.
              </p>
            </div>
          </article>

          {/* Step 2: Direct it */}
          <article className="flex flex-col justify-between gap-6 pt-5 border-t border-light-outline-variant dark:border-dark-outline-variant">
            <div className="rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low p-5 flex flex-col gap-2.5 relative overflow-hidden min-h-[124px] justify-between">
              <div className="flex items-center justify-between gap-2">
                <span className="font-label text-[12px] leading-[16px] font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Make the intro faster and add captions
                </span>
                <span className="font-mono text-[11px] leading-[14px] font-medium text-light-primary dark:text-dark-primary tabular-nums shrink-0">
                  4s → 2s
                </span>
              </div>
              <div className="relative h-10 rounded-sm bg-light-surface-container dark:bg-dark-surface-container p-1.5 flex items-center gap-2">
                <div
                  aria-hidden="true"
                  className="playhead-animate absolute top-0 bottom-0 left-4 w-0.5 bg-accent z-10"
                />
                <div className="h-6 w-16 rounded-sm bg-accent/20 border border-accent/40 flex items-center justify-center shrink-0">
                  <span className="font-mono text-[10px] text-light-on-surface dark:text-dark-on-surface">
                    Caption
                  </span>
                </div>
                <div className="h-6 flex-1 rounded-sm bg-light-surface-container-high dark:bg-dark-surface-container-high flex items-center px-2">
                  <span className="font-mono text-[10px] text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
                    soundtrack.mp3
                  </span>
                </div>
              </div>
              <p className="font-label text-[12px] leading-[16px] font-medium text-light-primary dark:text-dark-primary">
                Done. Intro trimmed and captions added.
              </p>
            </div>
            <div className="flex flex-col gap-1.5">
              <h3 className="font-title text-[20px] leading-[28px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                Direct it
              </h3>
              <p className="font-body text-[15px] leading-[23px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Refine the first cut through simple chat requests or right on
                the timeline.
              </p>
            </div>
          </article>

          {/* Step 3: Share it */}
          <article className="flex flex-col justify-between gap-6 pt-5 border-t border-light-outline-variant dark:border-dark-outline-variant">
            <div className="rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low p-5 flex flex-col gap-4 min-h-[124px] justify-between">
              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="inline-flex items-center gap-1.5 font-label text-[12px] leading-[16px] font-medium text-light-on-surface dark:text-dark-on-surface hover:text-accent transition-colors cursor-pointer"
                >
                  {linkCopied ? (
                    <Check className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                  ) : (
                    <Link2 className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                  )}
                  <span>{linkCopied ? "Link copied" : "Copy review link"}</span>
                </button>
                <button
                  type="button"
                  onClick={() => onOpenExport("Product Launch Cut")}
                  className="px-3 py-1 rounded-full bg-light-inverse-surface dark:bg-dark-inverse-surface text-light-inverse-on-surface dark:text-dark-inverse-on-surface font-label text-[12px] leading-[16px] font-semibold shrink-0 whitespace-nowrap hover:opacity-90 transition-opacity cursor-pointer"
                >
                  Export MP4
                </button>
              </div>
              <div className="flex items-center justify-between text-light-on-surface-variant dark:text-dark-on-surface-variant">
                <span className="font-label text-[12px] leading-[16px] font-medium">
                  Maya · Leo · Viewing
                </span>
                <span className="font-mono text-[11px] leading-[14px] font-medium tabular-nums">
                  3 comments
                </span>
              </div>
            </div>
            <div className="flex flex-col gap-1.5">
              <h3 className="font-title text-[20px] leading-[28px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                Share it
              </h3>
              <p className="font-body text-[15px] leading-[23px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Send a link to your team for feedback, or export the finished
                video.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

interface ReviewNote {
  id: string;
  meta: string;
  note: string;
  resolved: boolean;
}

export function FeaturesPillarsSection() {
  const [voiceStep, setVoiceStep] = useState(1);
  const [voicePlaying, setVoicePlaying] = useState(true);

  // Interactive per-cut transcript cleanup state
  const [cutFiller, setCutFiller] = useState(true);
  const [cutRetake, setCutRetake] = useState(true);
  const [cutPause, setCutPause] = useState(true);

  // Interactive team review notes
  const [notes, setNotes] = useState<ReviewNote[]>([
    {
      id: "jake",
      meta: "Jake · 0:05–0:09",
      note: "Cut the pause before the logo.",
      resolved: false,
    },
    {
      id: "maya",
      meta: "Maya · 0:17–0:20",
      note: "Can the music come in here?",
      resolved: false,
    },
  ]);
  const [newNoteText, setNewNoteText] = useState("");

  const activeScript = VOICE_CLONE_SCRIPTS[voiceStep];

  const savedSeconds =
    (cutFiller ? 0.8 : 0) + (cutRetake ? 4.4 : 0) + (cutPause ? 0.8 : 0);
  const allCleaned = cutFiller && cutRetake && cutPause;

  const toggleAllCuts = () => {
    const next = !allCleaned;
    setCutFiller(next);
    setCutRetake(next);
    setCutPause(next);
  };

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newNoteText.trim();
    if (!trimmed) return;
    setNotes((prev) => [
      ...prev,
      {
        id: `note-${Date.now()}`,
        meta: "You · 0:24–0:27",
        note: trimmed,
        resolved: false,
      },
    ]);
    setNewNoteText("");
  };

  return (
    <section
      id="features"
      className="py-16 lg:py-24 px-6"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-16">
        <div className="flex flex-col gap-2 max-w-2xl">
          <h2 className="font-headline text-[30px] leading-[36px] lg:text-[44px] lg:leading-[50px] tracking-[-0.75px] font-medium text-light-on-surface dark:text-dark-on-surface">
            Everything you need to make videos
          </h2>
          <p className="font-body text-[18px] leading-[28px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Build the story, shape the edit, then share it with your team or
            export it, all in one editor.
          </p>
        </div>

        {/* 01 Build the story */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 flex flex-col gap-4">
            <span className="font-mono text-[13px] leading-[18px] font-medium text-light-outline dark:text-dark-outline tabular-nums">
              01
            </span>
            <h3 className="font-headline text-[32px] leading-[38px] tracking-[-0.5px] font-medium text-light-on-surface dark:text-dark-on-surface">
              Build the story
            </h3>
            <ul className="divide-y divide-light-outline-variant/40 dark:divide-dark-outline-variant/40 text-light-on-surface-variant dark:text-dark-on-surface-variant font-body text-[15px] leading-[23px]">
              <li className="py-2.5">Generate video, images, music, and sound effects.</li>
              <li className="py-2.5">Create motion graphics from a prompt.</li>
              <li className="py-2.5">Clone your voice and narrate in it.</li>
              <li className="py-2.5">Source relevant B-roll from the internet.</li>
            </ul>
          </div>

          <div className="lg:col-span-7 rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low p-6 flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-light-outline-variant/60 dark:border-dark-outline-variant/60 pb-3">
              <span className="font-label text-[14px] leading-[20px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                Voice clone &amp; B-roll sourcing
              </span>
              <span className="font-mono text-[11px] leading-[14px] font-medium text-light-primary dark:text-dark-primary tabular-nums">
                1 of 132 clips fits
              </span>
            </div>

            <div className="flex flex-col gap-3 pt-1">
              <div className="flex items-center justify-between">
                <button
                  type="button"
                  onClick={() =>
                    setVoiceStep((prev) => (prev + 1) % VOICE_CLONE_SCRIPTS.length)
                  }
                  className="inline-flex items-center gap-1 font-label text-[12px] leading-[16px] font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface cursor-pointer"
                >
                  <span>Read this aloud · {activeScript.step}</span>
                  <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
                <span className="font-mono text-[11px] leading-[14px] font-medium text-light-on-surface dark:text-dark-on-surface tabular-nums">
                  {activeScript.duration}
                </span>
              </div>

              <p className="font-body text-[16px] leading-[25px] text-light-on-surface dark:text-dark-on-surface italic">
                &ldquo;{activeScript.line}&rdquo;
              </p>

              <div className="flex items-center justify-between pt-3">
                <div className="flex items-end gap-1 h-9">
                  {WAVEFORM_HEIGHTS.map((pct, idx) => (
                    <span
                      key={idx}
                      className={`w-1.5 rounded-xs bg-accent/85 ${
                        voicePlaying ? "wave-bar" : ""
                      }`}
                      style={{
                        height: `${pct}%`,
                        animationDelay: `${(idx * 95) % 480}ms`,
                      }}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setVoicePlaying((p) => !p)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest font-label text-[12px] font-medium text-light-on-surface dark:text-dark-on-surface hover:border-accent transition-colors cursor-pointer"
                >
                  {voicePlaying ? (
                    <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                  ) : (
                    <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                  <span>{voicePlaying ? "Pause sample" : "Preview voice"}</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* 02 Shape the edit */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 flex flex-col gap-4">
            <span className="font-mono text-[13px] leading-[18px] font-medium text-light-outline dark:text-dark-outline tabular-nums">
              02
            </span>
            <h3 className="font-headline text-[32px] leading-[38px] tracking-[-0.5px] font-medium text-light-on-surface dark:text-dark-on-surface">
              Shape the edit
            </h3>
            <ul className="divide-y divide-light-outline-variant/40 dark:divide-dark-outline-variant/40 text-light-on-surface-variant dark:text-dark-on-surface-variant font-body text-[15px] leading-[23px]">
              <li className="py-2.5">Cut dead air, filler words, and retakes.</li>
              <li className="py-2.5">Pull the best moments from long recordings.</li>
              <li className="py-2.5">Captions, reframing, and chat-directed revisions.</li>
            </ul>
          </div>

          <div className="lg:col-span-7 rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low p-6 flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-light-outline-variant/60 dark:border-dark-outline-variant/60 pb-3">
              <div className="flex items-center gap-2">
                <span className="font-label text-[14px] leading-[20px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                  Transcript cleanup
                </span>
                <span aria-hidden="true" className="text-light-outline dark:text-dark-outline">
                  ·
                </span>
                <span className="font-mono text-[11px] leading-[14px] font-medium text-light-error dark:text-dark-error tabular-nums">
                  {savedSeconds > 0
                    ? `−${savedSeconds.toFixed(1)}s trimmed`
                    : "Raw take"}
                </span>
              </div>
              <button
                type="button"
                onClick={toggleAllCuts}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest font-label text-[12px] font-medium text-light-on-surface dark:text-dark-on-surface hover:border-accent cursor-pointer"
              >
                <Scissors className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{allCleaned ? "Restore raw take" : "Trim all"}</span>
              </button>
            </div>

            <div className="flex flex-col gap-3 font-body text-[15px] leading-[24px]">
              <div className="flex items-baseline gap-4">
                <span className="font-mono text-[11px] text-light-outline dark:text-dark-outline tabular-nums shrink-0">
                  0:00
                </span>
                <p className="text-light-on-surface dark:text-dark-on-surface">
                  So,{" "}
                  <button
                    type="button"
                    onClick={() => setCutFiller((v) => !v)}
                    title="Click to keep or cut filler word"
                    className={`px-1 rounded-xs transition-colors cursor-pointer ${
                      cutFiller
                        ? "line-through text-light-outline dark:text-dark-outline bg-light-error-container/40 dark:bg-dark-error-container/40"
                        : "text-light-on-surface dark:text-dark-on-surface underline decoration-dotted underline-offset-4"
                    }`}
                  >
                    um,
                  </button>{" "}
                  this is the new dashboard.
                </p>
              </div>

              <div className="flex items-baseline gap-4">
                <span className="font-mono text-[11px] text-light-outline dark:text-dark-outline tabular-nums shrink-0">
                  0:08
                </span>
                <button
                  type="button"
                  onClick={() => setCutRetake((v) => !v)}
                  title="Click to keep or cut retake"
                  className={`text-left transition-colors cursor-pointer ${
                    cutRetake
                      ? "line-through text-light-outline dark:text-dark-outline"
                      : "text-light-on-surface dark:text-dark-on-surface"
                  }`}
                >
                  You can filter by, uh— let me redo that. [Retake · 4.4s]
                </button>
              </div>

              <div className="flex items-baseline gap-4">
                <span className="font-mono text-[11px] text-light-outline dark:text-dark-outline tabular-nums shrink-0">
                  {cutRetake ? "0:06" : "0:12"}
                </span>
                <p className="text-light-on-surface dark:text-dark-on-surface">
                  <button
                    type="button"
                    onClick={() => setCutPause((v) => !v)}
                    title="Click to keep or cut silence"
                    className={`mr-1.5 font-mono text-[11px] px-1 rounded-xs transition-colors cursor-pointer ${
                      cutPause
                        ? "line-through text-light-outline dark:text-dark-outline"
                        : "text-light-primary dark:text-dark-primary"
                    }`}
                  >
                    [0.8s silence]
                  </button>
                  You can filter by team.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 03 Work together, publish anywhere */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 flex flex-col gap-4">
            <span className="font-mono text-[13px] leading-[18px] font-medium text-light-outline dark:text-dark-outline tabular-nums">
              03
            </span>
            <h3 className="font-headline text-[32px] leading-[38px] tracking-[-0.5px] font-medium text-light-on-surface dark:text-dark-on-surface">
              Work together, publish anywhere
            </h3>
            <ul className="divide-y divide-light-outline-variant/40 dark:divide-dark-outline-variant/40 text-light-on-surface-variant dark:text-dark-on-surface-variant font-body text-[15px] leading-[23px]">
              <li className="py-2.5">Connect Claude Code or Codex through the desktop app.</li>
              <li className="py-2.5">Invite your team into one shared workspace.</li>
              <li className="py-2.5">Render an hour of footage in about five minutes.</li>
            </ul>
          </div>

          <div className="lg:col-span-7 rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low p-6 flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-light-outline-variant/60 dark:border-dark-outline-variant/60">
              <div>
                <h4 className="font-title text-[16px] leading-[24px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                  Northwind Studio
                </h4>
                <p className="font-label text-[12px] leading-[16px] font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Drafts · Shared · {notes.length} notes
                </p>
              </div>
              <span className="font-mono text-[11px] leading-[14px] font-medium text-light-primary dark:text-dark-primary tabular-nums shrink-0">
                12× faster than real time
              </span>
            </div>

            <div className="divide-y divide-light-outline-variant/50 dark:divide-dark-outline-variant/50">
              {notes.map((comment) => (
                <div
                  key={comment.id}
                  className="py-3 flex items-center justify-between gap-4"
                >
                  <div className="min-w-0">
                    <span className="font-mono text-[11px] leading-[14px] font-medium text-light-primary dark:text-dark-primary tabular-nums">
                      {comment.meta}
                    </span>
                    <p
                      className={`font-body text-[14px] leading-[22px] mt-0.5 ${
                        comment.resolved
                          ? "line-through text-light-outline dark:text-dark-outline"
                          : "text-light-on-surface dark:text-dark-on-surface"
                      }`}
                    >
                      {comment.note}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setNotes((prev) =>
                        prev.map((item) =>
                          item.id === comment.id
                            ? { ...item, resolved: !item.resolved }
                            : item
                        )
                      )
                    }
                    className="font-label text-[12px] font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-accent whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {comment.resolved ? "Applied" : "Apply edit"}
                  </button>
                </div>
              ))}
            </div>

            <form
              onSubmit={handleAddNote}
              className="pt-2 flex items-center gap-2"
            >
              <label htmlFor="studio-note-input" className="sr-only">
                Add a timestamped review note
              </label>
              <input
                id="studio-note-input"
                type="text"
                value={newNoteText}
                onChange={(e) => setNewNoteText(e.target.value)}
                placeholder="Leave a timestamped note at 0:24..."
                className="flex-1 rounded-md border border-light-outline-variant/80 dark:border-dark-outline-variant/80 bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest px-3 py-1.5 font-body text-[13px] text-light-on-surface dark:text-dark-on-surface placeholder:text-light-outline dark:placeholder:text-dark-outline focus:border-accent focus:outline-none"
              />
              <button
                type="submit"
                disabled={!newNoteText.trim()}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest font-label text-[12px] font-medium text-light-on-surface dark:text-dark-on-surface hover:border-accent disabled:opacity-40 cursor-pointer shrink-0"
              >
                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Add note</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export function CategoryTabsSection() {
  const [selectedId, setSelectedId] = useState(CATEGORY_TABS[0].id);
  const activeTab =
    CATEGORY_TABS.find((tab) => tab.id === selectedId) ?? CATEGORY_TABS[0];

  return (
    <section className="py-16 lg:py-24 px-6 border-t border-light-outline-variant/40 dark:border-dark-outline-variant/40">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="flex flex-col gap-1">
            <h2 className="font-headline text-[30px] leading-[36px] lg:text-[44px] lg:leading-[50px] tracking-[-0.75px] font-medium text-light-on-surface dark:text-dark-on-surface text-balance">
              Your next video, made in Cardboard.
            </h2>
            <p className="font-body text-[18px] leading-[28px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
              No editing experience needed.
            </p>
          </div>

          <div
            className="flex flex-col items-start gap-2"
            role="tablist"
            aria-label="Video categories"
          >
            {CATEGORY_TABS.map((tab) => {
              const isSelected = tab.id === activeTab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedId(tab.id)}
                  className={`font-title text-[20px] leading-[28px] tracking-[-0.2px] font-semibold transition-colors duration-150 cursor-pointer ${
                    isSelected
                      ? "text-light-on-surface dark:text-dark-on-surface"
                      : "text-light-outline dark:text-dark-outline hover:text-light-on-surface dark:hover:text-dark-on-surface"
                  }`}
                >
                  {tab.title}
                </button>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-7 rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low overflow-hidden">
          <div className="relative w-full h-72 bg-dark-surface-container-lowest frame-matte">
            <Image
              key={activeTab.id}
              src={activeTab.image}
              alt={activeTab.imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover transition-opacity duration-200"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="p-6 flex flex-col gap-1">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-title text-[20px] leading-[28px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                {activeTab.title}
              </h3>
              <span className="font-mono text-[11px] leading-[14px] text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                {activeTab.duration} · {activeTab.format}
              </span>
            </div>
            <p className="font-body text-[15px] leading-[23px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {activeTab.desc}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
