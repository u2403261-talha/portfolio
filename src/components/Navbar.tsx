import { useMemo } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import { NAV_ITEMS, personalInfo } from '../data/personal';
import { useActiveSection } from '../hooks/useActiveSection';
import { useLocalClock } from '../hooks/useLocalClock';
import { useUI } from '../context/UIContext';
import { LogoMark, MenuLinesIcon } from './UIPrimitives';

export function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const prefersReducedMotion = useReducedMotion();
  const { introReady, setNavMenuOpen, scrollToElement } = useUI();
  const { time, date } = useLocalClock();

  const isHome = location.pathname === '/';
  const sectionIds = useMemo(() => NAV_ITEMS.map((item) => item.id), []);
  const activeSection = useActiveSection(sectionIds, isHome);

  const handleSectionNavigation = (sectionId: string) => {
    if (isHome) {
      scrollToElement(sectionId);
      if (sectionId === 'home') {
        window.history.replaceState(null, '', '/');
      } else {
        window.history.replaceState(null, '', `/#${sectionId}`);
      }
      return;
    }

    navigate(sectionId === 'home' ? '/' : `/#${sectionId}`);
  };

  return (
    <motion.header
      initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: -14 }}
      animate={introReady ? { opacity: 1, y: 0 } : { opacity: 0, y: -14 }}
      transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
      className={
        isHome
          ? 'fixed inset-x-0 top-0 z-50 pointer-events-none'
          : 'sticky top-0 z-50 border-b border-[#e6e5e2] bg-white/90 backdrop-blur-md'
      }
    >
      <div className="shell flex items-center justify-between gap-4 px-5 py-4 sm:px-8 sm:py-5">
        {/* Left — Brand Mark */}
        <Link
          to="/"
          onClick={(event) => {
            if (isHome) {
              event.preventDefault();
              handleSectionNavigation('home');
            }
          }}
          aria-label={`${personalInfo.name} — Home`}
          className="pointer-events-auto inline-flex shrink-0 items-center gap-2 rounded-[0.875rem] border border-[#e6e5e2]/80 bg-white/65 px-3.5 py-2 text-base font-semibold tracking-[-0.015em] text-[#111111] backdrop-blur-md transition-transform duration-300 ease-[cubic-bezier(.2,.8,.2,1)] hover:scale-[1.04] sm:text-lg"
        >
          <LogoMark className="h-5 w-5 text-[#b15f2c]" />
          <span>
            {personalInfo.brandMark}
            <span className="text-[#b15f2c]">.</span>
          </span>
        </Link>

        {/* Center — Primary Nav */}
        <nav
          aria-label="Primary navigation"
          className="pointer-events-auto hidden lg:flex items-center gap-1 rounded-[0.875rem] border border-[#e6e5e2]/80 bg-white/65 px-3 py-1.5 backdrop-blur-md"
        >
          <ul className="flex items-center gap-5 px-2 text-sm font-medium">
            {NAV_ITEMS.map((item) => {
              const isActive =
                (isHome && activeSection === item.id) ||
                (!isHome && location.pathname.startsWith('/projects') && item.id === 'projects');

              if (item.emphasis) {
                return (
                  <li key={item.id}>
                    <a
                      href={`/#${item.id}`}
                      onClick={(event) => {
                        event.preventDefault();
                        handleSectionNavigation(item.id);
                      }}
                      aria-current={isActive ? 'page' : undefined}
                      className={`inline-flex shrink-0 items-center whitespace-nowrap rounded-full px-3.5 py-1 text-xs font-medium transition-all duration-200 hover:-translate-y-[1px] ${
                        isActive
                          ? 'bg-[#0a0a0a] text-white'
                          : 'bg-[#f1f0ee] text-[#111111] hover:bg-[#0a0a0a] hover:text-white'
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              }

              return (
                <li key={item.id}>
                  <a
                    href={item.id === 'home' ? '/' : `/#${item.id}`}
                    onClick={(event) => {
                      event.preventDefault();
                      handleSectionNavigation(item.id);
                    }}
                    aria-current={isActive ? 'page' : undefined}
                    className={`inline-block shrink-0 whitespace-nowrap py-1 transition-all duration-200 hover:-translate-y-[2px] ${
                      isActive
                        ? 'text-[#111111]'
                        : 'text-[#111111]/65 hover:text-[#111111]'
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Right — Live Local Clock Chip + Menu Overlay Button */}
        <div className="pointer-events-auto flex items-center gap-2.5">
          <div className="hidden md:flex items-center gap-2.5 rounded-[0.875rem] border border-[#e6e5e2]/80 bg-white/55 px-3 py-2 text-xs text-[#111111]/70 backdrop-blur-md">
            <span className="hidden md:inline lg:hidden xl:inline text-[#111111]/45">
              Local time
            </span>
            <span className="min-w-[3.4rem] text-center font-medium tabular-nums text-[#111111]">
              {time}
            </span>
            <span aria-hidden="true" className="hidden md:inline lg:hidden xl:inline text-[#111111]/30">
              •
            </span>
            <span className="hidden md:inline lg:hidden xl:inline whitespace-nowrap font-medium text-[#111111]/80">
              {date}
            </span>
          </div>

          <button
            type="button"
            onClick={() => setNavMenuOpen(true)}
            aria-label="Open navigation menu"
            className="inline-flex min-h-[40px] items-center gap-2 rounded-[0.875rem] border border-[#e6e5e2]/80 bg-white/60 px-3.5 py-2 text-xs font-medium uppercase tracking-[0.06em] text-[#111111] backdrop-blur-md transition-all duration-300 ease-[cubic-bezier(.2,.8,.2,1)] hover:scale-[1.04] hover:bg-white/90"
          >
            <MenuLinesIcon className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Menu</span>
          </button>
        </div>
      </div>
    </motion.header>
  );
}
