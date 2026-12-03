'use client';

import type { StaticImageData } from 'next/image';
import { Film } from 'lucide-react';
import { useState } from 'react';

interface CutlineImageProps {
  src: string | StaticImageData;
  alt: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
}

export function CutlineImage({
  src,
  alt,
  className = 'w-full h-64',
  imgClassName = 'object-cover',
  priority = false,
}: CutlineImageProps) {
  const [failed, setFailed] = useState(false);
  const resolvedSrc = typeof src === 'string' ? src : src.src;

  if (failed || !resolvedSrc) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-light-surface-container to-light-surface-container-highest dark:from-dark-surface-container dark:to-dark-surface-container-highest text-light-on-surface-variant dark:text-dark-on-surface-variant ${className}`}
      >
        <Film className="w-6 h-6 opacity-70" strokeWidth={1.6} />
        <span className="font-mono text-mono-sm px-4 text-center truncate max-w-full">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-dark-surface-container-lowest ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={resolvedSrc}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        referrerPolicy="no-referrer"
        className={`w-full h-full block ${imgClassName}`}
        onError={() => setFailed(true)}
      />
    </div>
  );
}
