import { useEffect, useRef, useState } from 'react';
import { Image as ImageIcon, User } from 'lucide-react';
import { LogoMark } from './UIPrimitives';

interface ImageSlotProps {
  src: string;
  alt: string;
  variant: 'profile' | 'project';
  theme?: 'light' | 'dark';
  placeholderTitle: string;
  placeholderPathHint: string;
  className?: string;
  priority?: boolean;
}

/**
 * Resilient image slot that reveals the user's real asset as soon as it is placed
 * in `public/`, and displays a clearly identifiable placeholder frame otherwise.
 */
export function ImageSlot({
  src,
  alt,
  variant,
  theme = 'light',
  placeholderTitle,
  placeholderPathHint,
  className = '',
  priority = false,
}: ImageSlotProps) {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [status, setStatus] = useState<'loading' | 'loaded' | 'missing'>('loading');
  const isDark = theme === 'dark';

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete) {
      setStatus(img.naturalWidth > 0 ? 'loaded' : 'missing');
    } else {
      setStatus('loading');
    }
  }, [src]);

  return (
    <div
      className={`relative overflow-hidden ${
        isDark
          ? 'bg-[#141414] ring-1 ring-white/10'
          : 'bg-[#f1f0ee] ring-1 ring-[#e6e5e2]'
      } ${className}`}
    >
      {status !== 'missing' && (
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
          decoding="async"
          referrerPolicy="no-referrer"
          onLoad={(event) => {
            if (event.currentTarget.naturalWidth > 0) {
              setStatus('loaded');
            } else {
              setStatus('missing');
            }
          }}
          onError={() => setStatus('missing')}
          className={`h-full w-full object-cover transition-opacity duration-300 ${
            status === 'loaded' ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}

      {status !== 'loaded' && (
        <div
          aria-label={alt}
          role="img"
          className="absolute inset-0 flex flex-col items-center justify-center p-5 text-center select-none"
        >
          {isDark && (
            <LogoMark className="pointer-events-none absolute h-20 w-20 text-white/[0.06]" />
          )}

          <div
            className={`relative z-10 mb-3 flex h-10 w-10 items-center justify-center rounded-full ${
              isDark
                ? 'border border-white/15 bg-white/[0.06] text-[#cf8047]'
                : 'border border-[#e6e5e2] bg-white text-[#111111]/60'
            }`}
          >
            {variant === 'profile' ? (
              <User className="h-4.5 w-4.5 stroke-[1.6]" aria-hidden="true" />
            ) : (
              <ImageIcon className="h-4.5 w-4.5 stroke-[1.6]" aria-hidden="true" />
            )}
          </div>

          <p
            className={`relative z-10 text-xs font-medium tracking-tight sm:text-sm ${
              isDark ? 'text-white/90' : 'text-[#111111]'
            }`}
          >
            {placeholderTitle}
          </p>

          <p
            className={`relative z-10 mt-1 text-[11px] ${
              isDark ? 'text-white/45' : 'text-[#111111]/50'
            }`}
          >
            {variant === 'profile'
              ? 'Profile photo placeholder'
              : 'Screenshot placeholder'}
          </p>

          <code
            className={`relative z-10 mt-2.5 max-w-full truncate rounded-full px-3 py-1 font-mono text-[10px] ${
              isDark
                ? 'border border-white/15 bg-black/50 text-white/60'
                : 'border border-[#e6e5e2] bg-white/85 text-[#111111]/60'
            }`}
          >
            {placeholderPathHint}
          </code>
        </div>
      )}
    </div>
  );
}
