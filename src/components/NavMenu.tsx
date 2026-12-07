import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { NAV_ITEMS, personalInfo } from '../data/personal';
import { useUI } from '../context/UIContext';
import { useLocalClock } from '../hooks/useLocalClock';
import { CloseXIcon, LogoMark } from './UIPrimitives';

export function NavMenu() {
  const {
    navMenuOpen,
    setNavMenuOpen,
    setContactModalOpen,
    lockScroll,
    unlockScroll,
    scrollToElement,
  } = useUI();
  const { time } = useLocalClock();
  const location = useLocation();
  const navigate = useNavigate();
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!navMenuOpen) return;
    lockScroll();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setNavMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      unlockScroll();
    };
  }, [navMenuOpen, lockScroll, unlockScroll, setNavMenuOpen]);

  const handleNavSelect = (sectionId: string) => {
    setNavMenuOpen(false);

    if (location.pathname === '/') {
      window.setTimeout(() => {
        scrollToElement(sectionId);
        if (sectionId === 'home') {
          window.history.replaceState(null, '', '/');
        } else {
          window.history.replaceState(null, '', `/#${sectionId}`);
        }
      }, 120);
      return;
    }

    navigate(sectionId === 'home' ? '/' : `/#${sectionId}`);
  };

  return (
    <AnimatePresence>
      {navMenuOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation menu"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0.01 : 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[115] flex flex-col overflow-y-auto bg-[#0a0a0a] text-white"
        >
          {/* Top bar */}
          <div className="shell flex w-full items-center justify-between px-5 py-5 sm:px-8 sm:py-6">
            <button
              type="button"
              onClick={() => handleNavSelect('home')}
              className="flex items-center gap-2 text-lg font-semibold tracking-[-0.01em] text-white"
            >
              <LogoMark className="h-5 w-5 text-[#cf8047]" />
              <span>
                {personalInfo.brandMark}
                <span className="text-[#cf8047]">.</span>
              </span>
            </button>

            <button
              type="button"
              onClick={() => setNavMenuOpen(false)}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-[0.875rem] border border-white/15 px-4 py-2 text-xs font-medium uppercase tracking-[0.06em] text-white/75 transition-colors hover:border-white/40 hover:text-white"
            >
              <CloseXIcon className="h-3.5 w-3.5" />
              <span>Close</span>
            </button>
          </div>

          {/* Staggered Display Links */}
          <nav
            aria-label="Full-screen navigation"
            className="shell flex w-full flex-1 flex-col justify-center px-5 sm:px-8"
          >
            <ul className="flex flex-col gap-1">
              {NAV_ITEMS.map((item, index) => (
                <motion.li
                  key={item.id}
                  initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.45,
                    delay: prefersReducedMotion ? 0 : 0.07 + index * 0.045,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <button
                    type="button"
                    onClick={() => handleNavSelect(item.id)}
                    className="group flex w-full items-baseline gap-4 py-1.5 text-left text-3xl font-semibold tracking-[-0.02em] sm:text-5xl lg:text-6xl"
                  >
                    <span className="font-mono text-sm font-normal text-white/30 transition-colors duration-200 group-hover:text-[#cf8047] sm:text-base">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span
                      className={`transition-colors duration-200 ${
                        item.emphasis
                          ? 'text-[#cf8047] group-hover:text-white'
                          : 'text-white/70 group-hover:text-white'
                      }`}
                    >
                      {item.label}
                    </span>
                  </button>
                </motion.li>
              ))}
            </ul>
          </nav>

          {/* Bottom status bar */}
          <div className="shell flex w-full flex-col gap-3 border-t border-white/10 px-5 py-6 text-xs uppercase tracking-[0.04em] text-white/45 sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <span className="tabular-nums">Local time — {time}</span>
            <button
              type="button"
              onClick={() => {
                setNavMenuOpen(false);
                window.setTimeout(() => setContactModalOpen(true), 120);
              }}
              className="w-fit text-white/75 underline-offset-4 transition-colors hover:text-white hover:underline"
            >
              Start a conversation →
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
