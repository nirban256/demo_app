import React, { useEffect, useRef, useState } from 'react';

interface LazyVideoProps {
  src: string;
  className?: string;
  aspectClassName?: string;
  objectFit?: 'cover' | 'contain';
  active?: boolean;
  ariaLabel?: string;
  fallback?: React.ReactNode;
}

export function LazyVideo({
  src,
  className = '',
  aspectClassName = 'aspect-video',
  objectFit = 'cover',
  active = true,
  ariaLabel,
  fallback,
}: LazyVideoProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [failed, setFailed] = useState(false);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  useEffect(() => {
    const el = videoRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setInView(entry.isIntersecting);
        });
      },
      { rootMargin: '250px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [failed]);

  useEffect(() => {
    const el = videoRef.current;
    if (!el || failed) return;

    if (inView && active) {
      const playPromise = el.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          // Autoplay may be deferred by browser policy; controls remain usable
        });
      }
    } else {
      el.pause();
    }
  }, [inView, active, failed, src]);

  if (failed && fallback) {
    return <>{fallback}</>;
  }

  return (
    <video
      ref={videoRef}
      src={src}
      muted
      loop
      playsInline
      controls
      preload="metadata"
      aria-label={ariaLabel}
      onError={() => setFailed(true)}
      className={`block w-full bg-black ${aspectClassName} ${
        objectFit === 'contain' ? 'object-contain' : 'object-cover'
      } ${className}`}
    />
  );
}
