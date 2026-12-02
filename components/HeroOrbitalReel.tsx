"use client";

import { useEffect, useRef, useState } from "react";
import Image, { type StaticImageData } from "next/image";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import {
  collageImg,
  creatorImg,
  furnaceImg,
  productImg,
  HERO_PRESETS,
} from "@/lib/cardboard-data";

export interface OrbitalReelItem {
  id: string;
  presetIndex: number;
  presetLabel: string;
  title: string;
  meta: string;
  timecode: string;
  prompt: string;
  image?: StaticImageData;
  imageAlt?: string;
  kind: "photo" | "keyframe" | "waveform";
}

export const ORBITAL_REEL_ITEMS: OrbitalReelItem[] = [
  {
    id: "orb-launch",
    presetIndex: 0,
    presetLabel: "Launch Video",
    title: "Invisible Glass",
    meta: "0:30 · 4K Studio",
    timecode: "00:14:08",
    prompt: HERO_PRESETS[0].prompt,
    image: productImg,
    imageAlt: "Hardware launch commercial still",
    kind: "photo",
  },
  {
    id: "orb-ugc",
    presetIndex: 1,
    presetLabel: "UGC",
    title: "Founder Story",
    meta: "0:42 · 9:16 Reels",
    timecode: "00:21:16",
    prompt: HERO_PRESETS[1].prompt,
    image: creatorImg,
    imageAlt: "Founder talking head studio still",
    kind: "photo",
  },
  {
    id: "orb-explainer",
    presetIndex: 2,
    presetLabel: "Explainer",
    title: "Paper Collage",
    meta: "0:24 · 12fps Stop",
    timecode: "00:09:11",
    prompt: HERO_PRESETS[2].prompt,
    image: collageImg,
    imageAlt: "Paper collage motion graphics still",
    kind: "photo",
  },
  {
    id: "orb-montage",
    presetIndex: 3,
    presetLabel: "Montage",
    title: "Makers Foundry",
    meta: "1:05 · 73 shots",
    timecode: "00:44:02",
    prompt: HERO_PRESETS[3].prompt,
    image: furnaceImg,
    imageAlt: "Molten steel foundry documentary still",
    kind: "photo",
  },
  {
    id: "orb-demo",
    presetIndex: 4,
    presetLabel: "Product Demo",
    title: "Spring Drop",
    meta: "0:18 · 60fps Alpha",
    timecode: "00:06:19",
    prompt: HERO_PRESETS[4].prompt,
    kind: "keyframe",
  },
  {
    id: "orb-podcast",
    presetIndex: 5,
    presetLabel: "Podcast Clip",
    title: "Studio Voice Cut",
    meta: "0:48 · Multi-cam",
    timecode: "00:31:04",
    prompt: HERO_PRESETS[5].prompt,
    kind: "waveform",
  },
];

const BAR_LEVELS = [32, 66, 48, 86, 94, 58, 76, 42, 88, 62, 72, 38];

interface HeroOrbitalReelProps {
  /** Index of preset currently focused/hovered to spin to front spotlight */
  targetIndex: number | null;
  onSelectReelItem: (item: OrbitalReelItem) => void;
  children: React.ReactNode;
}

export default function HeroOrbitalReel({
  targetIndex,
  onSelectReelItem,
  children,
}: HeroOrbitalReelProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const angleRef = useRef(0);
  const targetAngleRef = useRef<number | null>(null);
  const velocityRef = useRef(0);
  const hoveredRef = useRef(false);
  const draggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragMovedRef = useRef(false);
  const pausedRef = useRef(false);
  const lastFrontIdxRef = useRef(0);

  const [isPaused, setIsPaused] = useState(false);
  const [frontIndex, setFrontIndex] = useState(0);

  // Sync external preset hover/selection to spin matching frame smoothly to front spotlight
  useEffect(() => {
    if (targetIndex === null) return;
    const count = ORBITAL_REEL_ITEMS.length;
    const slotOffset = (targetIndex / count) * Math.PI * 2;
    // We want (angle + slotOffset) === Math.PI / 2 (front bottom spotlight)
    const desired = Math.PI / 2 - slotOffset;
    const current = angleRef.current;
    // Shortest angular delta
    let delta = ((desired - current + Math.PI) % (Math.PI * 2)) - Math.PI;
    if (delta < -Math.PI) delta += Math.PI * 2;
    targetAngleRef.current = current + delta;
  }, [targetIndex]);

  useEffect(() => {
    pausedRef.current = isPaused;
  }, [isPaused]);

  // 60fps compositor-only orbital physics loop
  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let rafId = 0;
    let lastTime = performance.now();
    const count = ORBITAL_REEL_ITEMS.length;

    const layoutCards = () => {
      const stage = stageRef.current;
      if (!stage) return;
      const w = stage.clientWidth;
      const isWideOrbit = w >= 1060;
      const rx = isWideOrbit
        ? Math.min(540, w * 0.41)
        : Math.min(340, Math.max(150, w * 0.42));
      const ry = isWideOrbit ? 228 : 42;
      const yBase = isWideOrbit ? 22 : 6;

      let bestIdx = 0;
      let bestSin = -2;

      for (let i = 0; i < count; i++) {
        const el = cardRefs.current[i];
        if (!el) continue;

        const theta = angleRef.current + (i / count) * Math.PI * 2;
        const cosT = Math.cos(theta);
        const sinT = Math.sin(theta); // +1 is front foreground, -1 is far back horizon

        if (sinT > bestSin) {
          bestSin = sinT;
          bestIdx = i;
        }

        const x = cosT * rx;
        const y = yBase + sinT * ry;

        // Depth factor from 0 (far back) to 1 (front foreground)
        const depth = (sinT + 1) * 0.5;
        const scale = isWideOrbit
          ? 0.62 + depth * 0.44
          : 0.72 + depth * 0.32;
        const rotateY = -cosT * (isWideOrbit ? 24 : 28);
        const rotateZ = cosT * (isWideOrbit ? 1.8 : 0);

        // Softly recess cards passing behind the top headline so contrast stays flawless
        let opacity = 0.16 + Math.pow(depth, 1.35) * 0.84;
        if (isWideOrbit && sinT < -0.45) {
          opacity = Math.min(opacity, 0.22);
        }

        const zIndex = sinT > 0.15 ? Math.round(22 + depth * 12) : Math.round(2 + depth * 8);
        const blurPx = depth < 0.28 ? (0.28 - depth) * 4.5 : 0;

        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(
          1
        )}px, 0) perspective(1100px) rotateY(${rotateY.toFixed(
          1
        )}deg) rotateZ(${rotateZ.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
        el.style.opacity = opacity.toFixed(3);
        el.style.zIndex = String(zIndex);
        el.style.filter = blurPx > 0.15 ? `blur(${blurPx.toFixed(2)}px)` : "none";
        el.style.pointerEvents = depth > 0.34 ? "auto" : "none";
      }

      if (bestIdx !== lastFrontIdxRef.current) {
        lastFrontIdxRef.current = bestIdx;
        setFrontIndex(bestIdx);
      }
    };

    // Start with item 0 at the front bottom spotlight
    angleRef.current = Math.PI / 2;
    layoutCards();

    const step = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (!draggingRef.current) {
        if (targetAngleRef.current !== null) {
          const diff = targetAngleRef.current - angleRef.current;
          if (Math.abs(diff) < 0.003) {
            angleRef.current = targetAngleRef.current;
            targetAngleRef.current = null;
          } else {
            angleRef.current += diff * Math.min(1, dt * 7.5);
          }
        } else {
          // Decay drag momentum
          if (Math.abs(velocityRef.current) > 0.002) {
            angleRef.current += velocityRef.current * dt;
            velocityRef.current *= Math.pow(0.08, dt);
          } else {
            velocityRef.current = 0;
            // Gentle cinematic auto-orbit unless paused, hovered, or reduced-motion
            if (!pausedRef.current && !hoveredRef.current && !prefersReduced) {
              angleRef.current += dt * 0.17;
            }
          }
        }
      }

      layoutCards();
      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const spinByStep = (direction: -1 | 1) => {
    const stepRad = (Math.PI * 2) / ORBITAL_REEL_ITEMS.length;
    const base = targetAngleRef.current ?? angleRef.current;
    targetAngleRef.current = base + direction * stepRad;
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("button[data-reel-control='true']")) {
      return;
    }
    draggingRef.current = true;
    dragMovedRef.current = false;
    dragStartXRef.current = e.clientX;
    targetAngleRef.current = null;
    velocityRef.current = 0;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    const dx = e.clientX - dragStartXRef.current;
    if (Math.abs(dx) > 4) {
      dragMovedRef.current = true;
    }
    dragStartXRef.current = e.clientX;
    // Moving mouse right pulls front cards right -> decreases theta (since x = cos(theta), front is pi/2)
    const deltaAngle = -dx * 0.0055;
    angleRef.current += deltaAngle;
    velocityRef.current = deltaAngle * 42;
  };

  const handlePointerUp = () => {
    draggingRef.current = false;
  };

  const activeItem = ORBITAL_REEL_ITEMS[frontIndex] ?? ORBITAL_REEL_ITEMS[0];

  return (
    <div className="relative max-w-[1380px] mx-auto">
      <div className="relative lg:min-h-[710px] flex flex-col items-center lg:pt-12">
        {/* Center Hero Focal Content (Headline + Composer + Presets) */}
        <div className="relative z-30 w-full flex flex-col items-center pointer-events-auto">
          {children}
        </div>

        {/* 3D Orbital Cinema Stage (full surround on lg+, curved interactive deck below composer on <lg) */}
        <div
          ref={stageRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onPointerLeave={handlePointerUp}
          aria-label="Revolving Cardboard cinema showcase"
          className="relative mt-8 lg:mt-0 lg:absolute lg:inset-0 w-full h-[250px] sm:h-[268px] lg:h-full flex items-center justify-center overflow-hidden cursor-grab active:cursor-grabbing select-none"
        >
          {/* Subtle elliptical orbital track guide on desktop */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 560"
            className="hidden lg:block absolute w-[1140px] max-w-[92%] h-[520px] pointer-events-none text-light-outline-variant/40 dark:text-dark-outline-variant/35"
            fill="none"
          >
            <ellipse
              cx="600"
              cy="302"
              rx="530"
              ry="228"
              stroke="currentColor"
              strokeWidth="1"
              strokeDasharray="3 7"
            />
          </svg>

          {/* Revolving Cinema Viewfinder Cards */}
          {ORBITAL_REEL_ITEMS.map((item, idx) => {
            const isFront = idx === frontIndex;
            return (
              <button
                key={item.id}
                ref={(node) => {
                  cardRefs.current[idx] = node;
                }}
                type="button"
                onMouseEnter={() => {
                  hoveredRef.current = true;
                }}
                onMouseLeave={() => {
                  hoveredRef.current = false;
                }}
                onClick={() => {
                  if (dragMovedRef.current) return;
                  onSelectReelItem(item);
                }}
                className={`absolute w-[206px] sm:w-[228px] rounded-lg overflow-hidden border text-left transition-colors duration-200 will-change-transform bg-light-surface-container-lowest dark:bg-dark-surface-container-low cursor-pointer ${
                  isFront
                    ? "border-accent/80 shadow-xl"
                    : "border-light-outline-variant/80 dark:border-dark-outline-variant/80 shadow-md"
                }`}
              >
                {/* Frame Visual */}
                <div className="relative w-full h-[118px] sm:h-[128px] overflow-hidden bg-dark-surface-container-lowest frame-matte">
                  {item.kind === "photo" && item.image && (
                    <Image
                      src={item.image}
                      alt={item.imageAlt || item.title}
                      fill
                      sizes="240px"
                      draggable={false}
                      className="object-cover pointer-events-none"
                      referrerPolicy="no-referrer"
                    />
                  )}

                  {item.kind === "keyframe" && (
                    <div className="w-full h-full bg-dark-surface-container-lowest p-3.5 flex flex-col justify-between text-dark-on-surface">
                      <div className="flex items-center justify-between font-mono text-[9px] text-dark-outline tabular-nums">
                        <span>KEYFRAME · EASE</span>
                        <span className="text-dark-primary">60 FPS</span>
                      </div>
                      <svg
                        viewBox="0 0 180 44"
                        className="w-full h-10 text-accent"
                        fill="none"
                        aria-hidden="true"
                      >
                        <line
                          x1="0"
                          y1="36"
                          x2="180"
                          y2="36"
                          stroke="currentColor"
                          strokeOpacity="0.22"
                        />
                        <path
                          d="M 8 36 C 46 36, 56 8, 96 8 C 136 8, 146 28, 172 10"
                          stroke="currentColor"
                          strokeWidth="1.75"
                        />
                        <rect
                          x="93"
                          y="5"
                          width="6"
                          height="6"
                          transform="rotate(45 96 8)"
                          fill="currentColor"
                        />
                      </svg>
                      <div className="font-headline text-[18px] leading-none tracking-tight text-white">
                        Spring Drop
                      </div>
                    </div>
                  )}

                  {item.kind === "waveform" && (
                    <div className="w-full h-full bg-dark-surface-container-lowest p-3.5 flex flex-col justify-between text-dark-on-surface">
                      <div className="flex items-center justify-between font-mono text-[9px] text-dark-outline tabular-nums">
                        <span>VOICE CLONE</span>
                        <span className="text-dark-primary">-14 LUFS</span>
                      </div>
                      <div className="flex items-end gap-1.5 h-10">
                        {BAR_LEVELS.map((h, i) => (
                          <span
                            key={i}
                            className="flex-1 rounded-xs bg-accent/85 wave-bar"
                            style={{
                              height: `${h}%`,
                              animationDelay: `${i * 95}ms`,
                            }}
                          />
                        ))}
                      </div>
                      <div className="font-mono text-[10px] text-dark-on-surface-variant truncate">
                        &ldquo;Cut silence · 9:16&rdquo;
                      </div>
                    </div>
                  )}

                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/20 pointer-events-none"
                  />
                  {isFront && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-2"
                    >
                      <span className="absolute top-0 left-0 w-2.5 h-2.5 border-t border-l border-white/80" />
                      <span className="absolute top-0 right-0 w-2.5 h-2.5 border-t border-r border-white/80" />
                      <span className="absolute bottom-0 left-0 w-2.5 h-2.5 border-b border-l border-white/80" />
                      <span className="absolute bottom-0 right-0 w-2.5 h-2.5 border-b border-r border-white/80" />
                    </div>
                  )}
                  <span className="absolute bottom-2 left-2.5 font-mono text-[10px] leading-none text-white/90 tabular-nums">
                    {item.timecode}
                  </span>
                  <span className="absolute top-2 right-2.5 font-mono text-[9px] leading-none text-white/75">
                    {item.presetLabel}
                  </span>
                </div>

                {/* Compact Film Slate Strip */}
                <div className="px-3 py-2 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <div className="font-title text-[13px] leading-[18px] font-semibold text-light-on-surface dark:text-dark-on-surface truncate">
                      {item.title}
                    </div>
                    <div className="font-mono text-[10px] leading-[14px] text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums truncate">
                      {item.meta}
                    </div>
                  </div>
                  <span className="font-label text-[10px] font-semibold text-light-primary dark:text-dark-primary whitespace-nowrap shrink-0">
                    Load
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Quiet Studio Jog-Shuttle Bar right below the orbital arena */}
      <div className="relative z-30 mt-3 flex flex-wrap items-center justify-center gap-3 font-mono text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
        <button
          type="button"
          data-reel-control="true"
          onClick={() => spinByStep(-1)}
          aria-label="Previous reel frame"
          className="inline-flex items-center justify-center w-7 h-7 rounded-md border border-light-outline-variant/80 dark:border-dark-outline-variant/80 hover:text-light-on-surface dark:hover:text-dark-on-surface hover:border-light-outline dark:hover:border-dark-outline transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
        </button>

        <button
          type="button"
          data-reel-control="true"
          onClick={() => onSelectReelItem(activeItem)}
          className="inline-flex items-center gap-2 px-2 py-1 hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors cursor-pointer"
        >
          <span className="text-light-on-surface dark:text-dark-on-surface font-medium">
            {activeItem.title}
          </span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{activeItem.timecode}</span>
          <span aria-hidden="true" className="hidden sm:inline">
            ·
          </span>
          <span className="hidden sm:inline opacity-75">
            Drag reel or click any frame
          </span>
        </button>

        <button
          type="button"
          data-reel-control="true"
          onClick={() => setIsPaused((p) => !p)}
          aria-label={isPaused ? "Resume revolving reel" : "Pause revolving reel"}
          className="inline-flex items-center justify-center w-7 h-7 rounded-md border border-light-outline-variant/80 dark:border-dark-outline-variant/80 hover:text-light-on-surface dark:hover:text-dark-on-surface hover:border-light-outline dark:hover:border-dark-outline transition-colors cursor-pointer"
        >
          {isPaused ? (
            <Play className="w-3 h-3" aria-hidden="true" />
          ) : (
            <Pause className="w-3 h-3" aria-hidden="true" />
          )}
        </button>

        <button
          type="button"
          data-reel-control="true"
          onClick={() => spinByStep(1)}
          aria-label="Next reel frame"
          className="inline-flex items-center justify-center w-7 h-7 rounded-md border border-light-outline-variant/80 dark:border-dark-outline-variant/80 hover:text-light-on-surface dark:hover:text-dark-on-surface hover:border-light-outline dark:hover:border-dark-outline transition-colors cursor-pointer"
        >
          <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
