"use client";

import { useId, useState } from "react";

interface TimelineDividerProps {
  /** Optional base offset in seconds so each section divider reads like a continuous reel */
  offsetSeconds?: number;
  className?: string;
}

export default function TimelineDivider({
  offsetSeconds = 0,
  className = "",
}: TimelineDividerProps) {
  const rawId = useId();
  const patternId = `cardboard-ruler-${rawId.replace(/:/g, "")}`;
  const [hoverX, setHoverX] = useState<number | null>(null);
  const [hoverRatio, setHoverRatio] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(rect.width, e.clientX - rect.left));
    setHoverX(x);
    setHoverRatio(rect.width > 0 ? x / rect.width : 0);
  };

  const totalFrames = Math.floor((offsetSeconds + hoverRatio * 64) * 24);
  const mins = Math.floor(totalFrames / (60 * 24));
  const secs = Math.floor((totalFrames / 24) % 60);
  const frm = totalFrames % 24;
  const pad = (n: number) => (n < 10 ? `0${n}` : `${n}`);
  const timecode = `${pad(mins)}:${pad(secs)}:${pad(frm)}`;

  return (
    <div
      role="separator"
      aria-orientation="horizontal"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setHoverX(null)}
      className={`relative w-full h-11 flex items-center overflow-hidden select-none ${className}`}
    >
      {/* Precision repeating vertical tick-mark ruler matching Cardboard's vernier line break */}
      <svg
        aria-hidden="true"
        className="w-full h-6 text-light-on-surface/55 dark:text-dark-on-surface/55 pointer-events-none"
        preserveAspectRatio="none"
      >
        <defs>
          {/* 5 ticks per 35px cycle: 1 major (18px tall) + 4 minor (10px tall), centered on y=12 */}
          <pattern
            id={patternId}
            width="35"
            height="24"
            patternUnits="userSpaceOnUse"
          >
            <line
              x1="0.5"
              y1="3"
              x2="0.5"
              y2="21"
              stroke="currentColor"
              strokeWidth="1.25"
              strokeOpacity="0.62"
            />
            <line
              x1="7.5"
              y1="7"
              x2="7.5"
              y2="17"
              stroke="currentColor"
              strokeWidth="1"
              strokeOpacity="0.34"
            />
            <line
              x1="14.5"
              y1="7"
              x2="14.5"
              y2="17"
              stroke="currentColor"
              strokeWidth="1"
              strokeOpacity="0.34"
            />
            <line
              x1="21.5"
              y1="7"
              x2="21.5"
              y2="17"
              stroke="currentColor"
              strokeWidth="1"
              strokeOpacity="0.34"
            />
            <line
              x1="28.5"
              y1="7"
              x2="28.5"
              y2="17"
              stroke="currentColor"
              strokeWidth="1"
              strokeOpacity="0.34"
            />
          </pattern>
        </defs>
        <rect width="100%" height="24" fill={`url(#${patternId})`} />
      </svg>

      {/* Subtle left/right edge dissolve so ticks breathe into the page margins */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-light-surface dark:from-dark-surface to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-light-surface dark:from-dark-surface to-transparent"
      />

      {/* Interactive magnetic playhead needle on hover */}
      {hoverX !== null && (
        <div
          aria-hidden="true"
          style={{ transform: `translate3d(${hoverX}px, 0, 0)` }}
          className="pointer-events-none absolute top-0 bottom-0 left-0 z-10 flex flex-col items-center"
        >
          <span className="-translate-x-1/2 px-1.5 py-0.5 rounded-xs bg-light-surface dark:bg-dark-surface font-mono text-[10px] leading-[12px] text-light-primary dark:text-dark-primary tabular-nums">
            {timecode}
          </span>
          <span className="w-[1.5px] flex-1 bg-accent -translate-x-1/2" />
        </div>
      )}
    </div>
  );
}
