"use client";

import { useEffect, useRef, useState } from "react";
import Image, { type StaticImageData } from "next/image";
import {
  Play,
  Pause,
  Plus,
  Send,
  Loader2,
  Eye,
  EyeOff,
  Volume2,
  VolumeX,
  Scissors,
  SkipBack,
  SkipForward,
} from "lucide-react";
import {
  INITIAL_LIBRARY_CLIPS,
  collageImg,
  creatorImg,
  furnaceImg,
  productImg,
  type AppRoute,
  type DirectorPlan,
  type LibraryClip,
} from "@/lib/cardboard-data";

const TOTAL_SECONDS = 64;
const FPS = 24;
const TOTAL_FRAMES = TOTAL_SECONDS * FPS;

interface TimelineSegment {
  id: string;
  label: string;
  startSec: number;
  endSec: number;
  caption: string;
  image: StaticImageData;
  clipId: string;
}

const DEFAULT_SEGMENTS: TimelineSegment[] = [
  {
    id: "seg-1",
    label: "22 | forge",
    startSec: 0,
    endSec: 18,
    caption: "Every foundry remembers the heat of its first pour.",
    image: furnaceImg,
    clipId: "furnace-wide",
  },
  {
    id: "seg-2",
    label: "35 | study",
    startSec: 18,
    endSec: 34,
    caption: "Cut from archival stock and shaped by hand.",
    image: collageImg,
    clipId: "weld-11",
  },
  {
    id: "seg-3",
    label: "51 | narrator",
    startSec: 34,
    endSec: 49,
    caption: "You build the tools until the tools disappear.",
    image: creatorImg,
    clipId: "voiceover-bf8c",
  },
  {
    id: "seg-4",
    label: "69 | finish",
    startSec: 49,
    endSec: 64,
    caption: "Makers and shapers — milled to the thousandth.",
    image: productImg,
    clipId: "stock-cnc",
  },
];

interface DesktopEditorShowcaseProps {
  onNavigate: (route: AppRoute) => void;
  onOpenExport: (projectTitle: string) => void;
  externalPlan: DirectorPlan | null;
}

export default function DesktopEditorShowcase({
  onNavigate,
  onOpenExport,
  externalPlan,
}: DesktopEditorShowcaseProps) {
  const [clips, setClips] = useState<LibraryClip[]>(INITIAL_LIBRARY_CLIPS);
  const [segments, setSegments] = useState<TimelineSegment[]>(DEFAULT_SEGMENTS);
  const [isPlaying, setIsPlaying] = useState(true);
  const [frames, setFrames] = useState(14 * FPS + 18);
  const [captionsVisible, setCaptionsVisible] = useState(true);
  const [scoreMuted, setScoreMuted] = useState(false);
  const [aspectLabel, setAspectLabel] = useState(
    externalPlan?.aspectRatio ?? "16:9"
  );
  const [projectTitle, setProjectTitle] = useState(
    externalPlan?.title ?? "Makers documentary"
  );
  const [customCaptionOverride, setCustomCaptionOverride] = useState<string | null>(
    externalPlan?.captionsTrack ?? null
  );
  const [agentStatus, setAgentStatus] = useState(
    externalPlan ? "Updated just now" : "Worked for 12m 36s"
  );
  const [agentSummary, setAgentSummary] = useState(
    externalPlan?.summary ??
      "Your 64-second documentary is ready: 73 shots cut to the reference, 29 generated scenes alongside archival footage, and 13 narrated lines."
  );
  const [agentInput, setAgentInput] = useState("");
  const [agentLoading, setAgentLoading] = useState(false);
  const [agentError, setAgentError] = useState<string | null>(null);

  const timelineRef = useRef<HTMLDivElement | null>(null);
  const isScrubbingRef = useRef(false);

  const currentSec = frames / FPS;
  const activeSegment =
    segments.find((s) => currentSec >= s.startSec && currentSec < s.endSec) ??
    segments[segments.length - 1];

  useEffect(() => {
    if (!isPlaying) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const interval = setInterval(() => {
      setFrames((prev) => (prev + 2) % TOTAL_FRAMES);
    }, 84);

    return () => clearInterval(interval);
  }, [isPlaying]);

  const sec = Math.floor(frames / FPS);
  const f = frames % FPS;
  const formattedTimecode = `00:00:${sec < 10 ? "0" + sec : sec}.${
    f < 10 ? "0" + f : f
  } / 01:04`;
  const playheadPercent = (frames / TOTAL_FRAMES) * 100;

  const scrubToClientX = (clientX: number) => {
    const el = timelineRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    setFrames(Math.floor(ratio * (TOTAL_FRAMES - 1)));
  };

  const handleTimelinePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    isScrubbingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    scrubToClientX(e.clientX);
  };

  const handleTimelinePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isScrubbingRef.current) return;
    scrubToClientX(e.clientX);
  };

  const handleTimelinePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isScrubbingRef.current) return;
    isScrubbingRef.current = false;
    e.currentTarget.releasePointerCapture(e.pointerId);
  };

  const handleSplitAtPlayhead = () => {
    const splitSec = Math.round(currentSec * 10) / 10;
    const idx = segments.findIndex(
      (s) => splitSec > s.startSec + 2 && splitSec < s.endSec - 2
    );
    if (idx === -1) return;
    const target = segments[idx];
    const left: TimelineSegment = {
      ...target,
      endSec: splitSec,
    };
    const right: TimelineSegment = {
      ...target,
      id: `${target.id}-cut-${Date.now()}`,
      label: `${Math.floor(splitSec)} | cut`,
      startSec: splitSec,
    };
    setSegments([
      ...segments.slice(0, idx),
      left,
      right,
      ...segments.slice(idx + 1),
    ]);
  };

  const handleAddClip = () => {
    const nextIdx = clips.length + 1;
    const newClip: LibraryClip = {
      id: `broll-${nextIdx}`,
      name: `b-roll-0${nextIdx}.mp4`,
      duration: "0:08",
      type: "video",
      trackSummary: `${nextIdx * 10} | studio-macro`,
      previewImage: collageImg,
    };
    setClips((prev) => [...prev, newClip]);
    setFrames(19 * FPS);
  };

  const handleSelectLibraryClip = (clip: LibraryClip) => {
    const matched = segments.find((s) => s.clipId === clip.id);
    if (matched) {
      setFrames(Math.floor(matched.startSec * FPS));
    } else {
      setFrames(0);
    }
  };

  const handleDirectorSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const instruction = agentInput.trim();
    if (!instruction) return;

    setAgentError(null);
    setAgentLoading(true);
    try {
      const res = await fetch("/api/director/plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: `Current project "${projectTitle}" (${aspectLabel}). Director edit instruction: ${instruction}`,
          aspectRatio: aspectLabel,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAgentError(data.error || "Could not apply edit instruction.");
        return;
      }
      if (data.plan) {
        const plan = data.plan as DirectorPlan;
        setAgentStatus("Revision applied");
        setAgentSummary(plan.summary);
        setCustomCaptionOverride(plan.captionsTrack);
        setAspectLabel(plan.aspectRatio);
        setAgentInput("");
      }
    } catch {
      setAgentError("Connection failed. Please try again.");
    } finally {
      setAgentLoading(false);
    }
  };

  const activeCaptionText = customCaptionOverride ?? activeSegment.caption;

  return (
    <section
      id="desktop-app"
      className="py-16 lg:py-24 px-6"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="flex flex-col gap-2 max-w-2xl">
            <h2 className="font-headline text-[30px] leading-[36px] lg:text-[44px] lg:leading-[50px] tracking-[-0.75px] font-medium text-light-on-surface dark:text-dark-on-surface text-balance">
              Make videos the way you do everything else
            </h2>
            <p className="font-body text-[18px] leading-[28px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Create directly in Cardboard, use its agent, or connect your
              agents to bring your project to life.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate("mac")}
            className="inline-flex items-center justify-center px-6 py-2.5 rounded-full border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface font-label text-[14px] leading-[20px] font-semibold whitespace-nowrap shrink-0 hover:bg-light-surface-container dark:hover:bg-dark-surface-container-high transition-colors cursor-pointer"
          >
            Learn more
          </button>
        </div>

        {/* Interactive Desktop NLE Window */}
        <div className="rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest overflow-hidden">
          {/* Window Top Bar */}
          <div className="h-11 px-4 border-b border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                <span className="w-2.5 h-2.5 rounded-full border border-light-outline/60 dark:border-dark-outline/50" />
                <span className="w-2.5 h-2.5 rounded-full border border-light-outline/60 dark:border-dark-outline/50" />
                <span className="w-2.5 h-2.5 rounded-full border border-light-outline/60 dark:border-dark-outline/50" />
              </div>
              <span className="font-label text-[12px] leading-[16px] font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
                {projectTitle}
              </span>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={handleSplitAtPlayhead}
                title="Split active clip at playhead"
                className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-light-outline-variant/80 dark:border-dark-outline-variant/80 font-label text-[11px] font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface cursor-pointer"
              >
                <Scissors className="w-3 h-3" aria-hidden="true" />
                <span>Split</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  setAspectLabel((prev) => (prev === "16:9" ? "9:16" : "16:9"))
                }
                className="font-mono text-[11px] leading-[14px] font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface tabular-nums cursor-pointer"
              >
                {aspectLabel}
              </button>
              <button
                type="button"
                onClick={() => onOpenExport(projectTitle)}
                className="px-3 py-1 rounded-full bg-light-inverse-surface dark:bg-dark-inverse-surface text-light-inverse-on-surface dark:text-dark-inverse-on-surface font-label text-[12px] leading-[16px] font-semibold whitespace-nowrap transition-opacity duration-150 hover:opacity-90 cursor-pointer"
              >
                Export ⌘E
              </button>
            </div>
          </div>

          {/* Editor Body */}
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Media Library */}
            <aside className="lg:col-span-3 border-b lg:border-b-0 lg:border-r border-light-outline-variant dark:border-dark-outline-variant p-4 flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="font-label text-[13px] leading-[18px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                  Library
                </span>
                <button
                  type="button"
                  onClick={handleAddClip}
                  className="inline-flex items-center gap-1 font-label text-[12px] leading-[16px] font-medium text-light-primary dark:text-dark-primary hover:underline cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Add</span>
                </button>
              </div>

              <div className="flex flex-col gap-1 font-mono text-[11px] leading-[14px] font-medium">
                {clips.map((clip) => {
                  const active = activeSegment.clipId === clip.id;
                  return (
                    <button
                      key={clip.id}
                      type="button"
                      onClick={() => handleSelectLibraryClip(clip)}
                      className={`flex items-center justify-between px-2 py-2 rounded-sm text-left transition-colors cursor-pointer ${
                        active
                          ? "bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface"
                          : "text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-high"
                      }`}
                    >
                      <span className="truncate pr-2">{clip.name}</span>
                      <span className="tabular-nums shrink-0 opacity-75">
                        {clip.duration}
                      </span>
                    </button>
                  );
                })}
              </div>
            </aside>

            {/* Video Canvas & Scrubbable Multi-Track Timeline */}
            <div className="lg:col-span-6 p-4 flex flex-col gap-3.5">
              {/* Program Monitor */}
              <div className="rounded-md overflow-hidden border border-light-outline-variant dark:border-dark-outline-variant relative h-56 sm:h-60 bg-dark-surface-container-lowest frame-matte">
                <Image
                  src={activeSegment.image}
                  alt={`Active frame: ${activeSegment.label}`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent pointer-events-none" />

                {/* Live synced kinetic caption */}
                {captionsVisible && (
                  <div className="absolute bottom-11 left-4 right-4 flex justify-center pointer-events-none">
                    <span className="px-3 py-1 rounded-sm bg-black/70 text-white font-body text-[13px] leading-[18px] text-center max-w-md">
                      {activeCaptionText}
                    </span>
                  </div>
                )}

                {/* Transport bar inside monitor bottom */}
                <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between gap-2">
                  <span className="px-2 py-0.5 rounded-sm bg-black/75 text-white font-mono text-[11px] leading-[14px] tabular-nums">
                    {formattedTimecode}
                  </span>

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() =>
                        setFrames((prev) => Math.max(0, prev - 5 * FPS))
                      }
                      aria-label="Step back 5 seconds"
                      className="inline-flex items-center justify-center w-7 h-7 rounded-sm bg-black/70 text-white hover:bg-black transition-colors cursor-pointer"
                    >
                      <SkipBack className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsPlaying((p) => !p)}
                      aria-label={isPlaying ? "Pause timeline" : "Play timeline"}
                      className="inline-flex items-center gap-1.5 px-2.5 h-7 rounded-sm bg-black/70 text-white font-label text-[12px] font-medium hover:bg-black transition-colors cursor-pointer"
                    >
                      {isPlaying ? (
                        <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                      ) : (
                        <Play className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                      <span>{isPlaying ? "Pause" : "Play"}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setFrames((prev) =>
                          Math.min(TOTAL_FRAMES - 1, prev + 5 * FPS)
                        )
                      }
                      aria-label="Step forward 5 seconds"
                      className="inline-flex items-center justify-center w-7 h-7 rounded-sm bg-black/70 text-white hover:bg-black transition-colors cursor-pointer"
                    >
                      <SkipForward className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Scrubbable Multi-Track Timeline */}
              <div className="rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low p-2.5 flex flex-col gap-1.5 select-none">
                {/* Timecode Ruler */}
                <div className="flex items-center gap-2">
                  <span className="w-20 font-mono text-[10px] text-light-outline dark:text-dark-outline shrink-0">
                    Scrub
                  </span>
                  <div className="flex-1 flex items-center justify-between font-mono text-[10px] text-light-outline dark:text-dark-outline tabular-nums pb-0.5">
                    <span>0:00</span>
                    <span>0:16</span>
                    <span>0:32</span>
                    <span>0:48</span>
                    <span>1:04</span>
                  </div>
                </div>

                {/* Track stack with interactive scrub surface */}
                <div className="flex items-stretch gap-2">
                  {/* Left Track Headers & Toggles */}
                  <div className="w-20 flex flex-col gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => setCaptionsVisible((v) => !v)}
                      title="Toggle captions track"
                      className="h-6 flex items-center justify-between pr-1 font-mono text-[11px] text-light-outline dark:text-dark-outline hover:text-light-on-surface dark:hover:text-dark-on-surface cursor-pointer"
                    >
                      <span>Captions</span>
                      {captionsVisible ? (
                        <Eye className="w-3 h-3" aria-hidden="true" />
                      ) : (
                        <EyeOff className="w-3 h-3 opacity-50" aria-hidden="true" />
                      )}
                    </button>
                    <div className="h-6 flex items-center font-mono text-[11px] text-light-outline dark:text-dark-outline">
                      <span>Video</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setScoreMuted((m) => !m)}
                      title="Mute or unmute score"
                      className="h-6 flex items-center justify-between pr-1 font-mono text-[11px] text-light-outline dark:text-dark-outline hover:text-light-on-surface dark:hover:text-dark-on-surface cursor-pointer"
                    >
                      <span>Score</span>
                      {scoreMuted ? (
                        <VolumeX className="w-3 h-3 opacity-50" aria-hidden="true" />
                      ) : (
                        <Volume2 className="w-3 h-3" aria-hidden="true" />
                      )}
                    </button>
                  </div>

                  {/* Right Interactive Track Area */}
                  <div
                    ref={timelineRef}
                    role="slider"
                    aria-label="Timeline playhead"
                    aria-valuemin={0}
                    aria-valuemax={TOTAL_SECONDS}
                    aria-valuenow={Math.round(currentSec)}
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "ArrowRight") {
                        setFrames((p) => Math.min(TOTAL_FRAMES - 1, p + FPS));
                      } else if (e.key === "ArrowLeft") {
                        setFrames((p) => Math.max(0, p - FPS));
                      } else if (e.key === " ") {
                        e.preventDefault();
                        setIsPlaying((p) => !p);
                      }
                    }}
                    onPointerDown={handleTimelinePointerDown}
                    onPointerMove={handleTimelinePointerMove}
                    onPointerUp={handleTimelinePointerUp}
                    className="relative flex-1 flex flex-col gap-1.5 cursor-ew-resize touch-none"
                  >
                    {/* Playhead Needle */}
                    <div
                      aria-hidden="true"
                      style={{ left: `${playheadPercent}%` }}
                      className="absolute top-0 bottom-0 w-0.5 bg-accent z-20 pointer-events-none"
                    >
                      <span className="block -ml-[4px] -mt-1 w-2.5 h-2.5 rounded-xs bg-accent" />
                    </div>

                    {/* Captions Row */}
                    <div
                      className={`h-6 rounded-sm bg-light-surface-container dark:bg-dark-surface-container flex items-center px-2 font-mono text-[11px] truncate transition-opacity ${
                        captionsVisible
                          ? "text-light-on-surface dark:text-dark-on-surface opacity-100"
                          : "text-light-outline dark:text-dark-outline opacity-40"
                      }`}
                    >
                      {activeCaptionText}
                    </div>

                    {/* Video Segments Row */}
                    <div className="h-6 flex items-stretch gap-1">
                      {segments.map((seg) => {
                        const widthPct =
                          ((seg.endSec - seg.startSec) / TOTAL_SECONDS) * 100;
                        const isSegActive = seg.id === activeSegment.id;
                        return (
                          <div
                            key={seg.id}
                            style={{ width: `${widthPct}%` }}
                            className={`h-full rounded-sm px-1.5 flex items-center font-mono text-[10px] truncate border transition-colors ${
                              isSegActive
                                ? "bg-accent/20 border-accent/60 text-light-on-surface dark:text-dark-on-surface"
                                : "bg-light-surface-container-high dark:bg-dark-surface-container-high border-transparent text-light-on-surface-variant dark:text-dark-on-surface-variant"
                            }`}
                          >
                            <span className="truncate">{seg.label}</span>
                          </div>
                        );
                      })}
                    </div>

                    {/* Score Row */}
                    <div
                      className={`h-6 rounded-sm bg-light-surface-container-high dark:bg-dark-surface-container-high flex items-center justify-between px-2 font-mono text-[10px] transition-opacity ${
                        scoreMuted
                          ? "opacity-35 line-through text-light-outline dark:text-dark-outline"
                          : "text-light-on-surface-variant dark:text-dark-on-surface-variant"
                      }`}
                    >
                      <span className="truncate">Analog pulse · 96 BPM</span>
                      <span className="tabular-nums shrink-0">-14 LUFS</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Director Agent Panel */}
            <aside className="lg:col-span-3 border-t lg:border-t-0 lg:border-l border-light-outline-variant dark:border-dark-outline-variant p-4 flex flex-col justify-between gap-4 bg-light-surface-container-low/50 dark:bg-dark-surface-container-low/50">
              <div className="flex flex-col gap-2">
                <span className="font-label text-[12px] leading-[16px] font-medium text-light-primary dark:text-dark-primary tabular-nums">
                  {agentStatus}
                </span>
                <p className="font-body text-[14px] leading-[22px] text-light-on-surface dark:text-dark-on-surface">
                  {agentSummary}
                </p>
                {agentError && (
                  <p className="font-body text-[13px] text-light-error dark:text-dark-error">
                    {agentError}
                  </p>
                )}
              </div>

              <form
                onSubmit={handleDirectorSubmit}
                className="rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest px-3 py-2 flex items-center gap-2 focus-within:border-accent"
              >
                <label htmlFor="director-agent-input" className="sr-only">
                  Ask the Director agent
                </label>
                <input
                  id="director-agent-input"
                  type="text"
                  value={agentInput}
                  onChange={(e) => setAgentInput(e.target.value)}
                  placeholder="What should we do next?"
                  className="w-full bg-transparent border-0 p-0 font-body text-[14px] text-light-on-surface dark:text-dark-on-surface placeholder:text-light-outline dark:placeholder:text-dark-outline focus:outline-none focus:ring-0"
                />
                <button
                  type="submit"
                  disabled={agentLoading || !agentInput.trim()}
                  aria-label="Send direction to Cardboard agent"
                  className="text-light-primary dark:text-dark-primary disabled:opacity-40 cursor-pointer shrink-0"
                >
                  {agentLoading ? (
                    <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                  ) : (
                    <Send className="w-4 h-4" aria-hidden="true" />
                  )}
                </button>
              </form>
            </aside>
          </div>
        </div>

        {/* 3 Architectural Callouts (hairline separated, no redundant boxes) */}
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-light-outline-variant/60 dark:divide-dark-outline-variant/60 border-t border-b border-light-outline-variant/60 dark:border-dark-outline-variant/60">
          <div className="py-5 md:pr-6">
            <p className="font-body text-[15px] leading-[23px] text-light-on-surface dark:text-dark-on-surface">
              Cardboard connects directly to Claude Code and Codex.
            </p>
          </div>
          <div className="py-5 md:px-6">
            <p className="font-body text-[15px] leading-[23px] text-light-on-surface dark:text-dark-on-surface">
              Work inside Cardboard directly or drive timelines from your agents.
            </p>
          </div>
          <div className="py-5 md:pl-6">
            <p className="font-body text-[15px] leading-[23px] text-light-on-surface dark:text-dark-on-surface">
              Lite runs free on Apple Silicon because processing stays local.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
