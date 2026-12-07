import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import Lenis from 'lenis';

interface UIContextValue {
  introReady: boolean;
  markIntroReady: () => void;
  navMenuOpen: boolean;
  setNavMenuOpen: (open: boolean) => void;
  contactModalOpen: boolean;
  setContactModalOpen: (open: boolean) => void;
  lockScroll: () => void;
  unlockScroll: () => void;
  scrollToElement: (id: string) => void;
  resetScrollImmediate: () => void;
}

const UIContext = createContext<UIContextValue | null>(null);

export function UIProvider({ children }: { children: ReactNode }) {
  const [introReady, setIntroReady] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const seen = sessionStorage.getItem('talha_intro_seen') === '1';
    return reduced || seen;
  });

  const [navMenuOpen, setNavMenuOpen] = useState(false);
  const [contactModalOpen, setContactModalOpen] = useState(false);

  const lenisRef = useRef<Lenis | null>(null);
  const lockCountRef = useRef(0);

  // Proportional root font-size scaling for ultra-wide viewports above 1920px
  useEffect(() => {
    const applyAdaptiveGrid = () => {
      const FONT_BASE = 16;
      const baseWidth = 1920;
      const coef = 0.6666;
      const w = window.innerWidth;
      const widthReduction = ((baseWidth - w) / baseWidth) * 100;
      const size = FONT_BASE - (FONT_BASE * (widthReduction * coef)) / 100;
      if (w > baseWidth && size > FONT_BASE) {
        document.documentElement.style.fontSize = `${size}px`;
      } else {
        document.documentElement.style.removeProperty('font-size');
      }
    };

    applyAdaptiveGrid();
    window.addEventListener('resize', applyAdaptiveGrid);
    return () => {
      window.removeEventListener('resize', applyAdaptiveGrid);
      document.documentElement.style.removeProperty('font-size');
    };
  }, []);

  // Initialize Lenis smooth scroll
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const lenis = new Lenis({
      smoothWheel: true,
      lerp: 0.1,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const lockScroll = useCallback(() => {
    lockCountRef.current += 1;
    if (lockCountRef.current === 1) {
      lenisRef.current?.stop();
      document.documentElement.style.overflow = 'hidden';
    }
  }, []);

  const unlockScroll = useCallback(() => {
    lockCountRef.current = Math.max(0, lockCountRef.current - 1);
    if (lockCountRef.current === 0) {
      document.documentElement.style.removeProperty('overflow');
      lenisRef.current?.start();
    }
  }, []);

  const markIntroReady = useCallback(() => {
    sessionStorage.setItem('talha_intro_seen', '1');
    setIntroReady(true);
  }, []);

  const scrollToElement = useCallback((id: string) => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (id === 'home') {
      if (lenisRef.current && !reduced) {
        lenisRef.current.scrollTo(0, { duration: 1.1 });
      } else {
        window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
      }
      return;
    }

    const target = document.getElementById(id);
    if (!target) return;

    if (lenisRef.current && !reduced) {
      lenisRef.current.scrollTo(target, { offset: -20, duration: 1.1 });
    } else {
      target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    }
  }, []);

  const resetScrollImmediate = useCallback(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  return (
    <UIContext.Provider
      value={{
        introReady,
        markIntroReady,
        navMenuOpen,
        setNavMenuOpen,
        contactModalOpen,
        setContactModalOpen,
        lockScroll,
        unlockScroll,
        scrollToElement,
        resetScrollImmediate,
      }}
    >
      {children}
    </UIContext.Provider>
  );
}

export function useUI() {
  const ctx = useContext(UIContext);
  if (!ctx) {
    throw new Error('useUI must be used within UIProvider');
  }
  return ctx;
}
