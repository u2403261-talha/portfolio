import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { personalInfo } from '../data/personal';
import { useUI } from '../context/UIContext';
import { LogoMark } from './UIPrimitives';

const FILL_MS = 1250;

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export function PageLoader() {
  const { introReady, markIntroReady, lockScroll, unlockScroll } = useUI();
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);
  const [mounted, setMounted] = useState(!introReady);

  useEffect(() => {
    if (!mounted) return;

    lockScroll();
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(elapsed / FILL_MS, 1);
      const next = Math.round(easeInOutCubic(t) * 100);
      setProgress(next);

      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setExiting(true);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      unlockScroll();
    };
  }, [mounted, lockScroll, unlockScroll]);

  if (!mounted) return null;

  const formattedCounter = String(progress).padStart(3, '0');

  return (
    <motion.div
      aria-label="Loading portfolio"
      initial={{ y: '0%' }}
      animate={exiting ? { y: '-100%' } : { y: '0%' }}
      transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
      onAnimationComplete={() => {
        if (exiting) {
          markIntroReady();
          setMounted(false);
        }
      }}
      className="fixed inset-0 z-[120] flex flex-col items-center justify-center gap-8 rounded-b-[2rem] bg-[#0a0a0a] px-6 text-white"
    >
      <motion.div
        animate={exiting ? { opacity: 0, y: -12 } : { opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col items-center gap-5 text-center"
      >
        <div className="flex items-center gap-2.5 text-2xl font-semibold tracking-[-0.02em] sm:text-3xl">
          <LogoMark className="h-[1.875rem] w-[1.875rem] text-[#cf8047]" />
          <span>
            {personalInfo.brandMark}
            <span className="text-[#cf8047]">.</span>
          </span>
        </div>

        <p className="max-w-[26ch] text-sm text-white/55">
          {personalInfo.heroHeading}
        </p>

        {/* 1px burnt-orange progress track + 000 -> 100 counter */}
        <div className="mt-2 flex w-[min(22rem,72vw)] flex-col gap-3">
          <div className="h-px w-full overflow-hidden bg-white/15">
            <div
              className="h-full bg-[#cf8047] transition-[width] duration-100 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-xs font-medium uppercase tracking-[0.06em] text-white/45">
            <span>Loading</span>
            <span className="font-mono tabular-nums text-white/80">
              {formattedCounter}
            </span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
