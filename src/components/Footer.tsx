import { useLocation, useNavigate } from 'react-router-dom';
import { getGmailComposeUrl, personalInfo } from '../data/personal';
import { useUI } from '../context/UIContext';
import {
  AnimatedLink,
  LineReveal,
  LogoMark,
  PillButton,
} from './UIPrimitives';

export function Footer() {
  const location = useLocation();
  const navigate = useNavigate();
  const { scrollToElement, setContactModalOpen } = useUI();

  const isHome = location.pathname === '/';

  const handleNavClick = (sectionId: string) => {
    if (isHome) {
      scrollToElement(sectionId);
      return;
    }
    navigate(sectionId === 'home' ? '/' : `/#${sectionId}`);
  };

  return (
    <footer className="relative overflow-hidden rounded-t-[2rem] bg-[#0a0a0a] text-white">
      <div className="shell relative z-10 px-5 pt-20 pb-10 sm:px-8 lg:pt-24">
        {/* Primary Footer CTA Row */}
        <div className="flex flex-col gap-8 border-b border-white/10 pb-16 lg:flex-row lg:items-end lg:justify-between">
          <LineReveal
            lines={['Have an idea or', 'opportunity? Let’s talk.']}
            lineStagger={0.1}
            className="max-w-[18ch] text-4xl font-semibold leading-[1.04] tracking-[-0.025em] text-white sm:text-5xl md:text-6xl"
          />

          <PillButton
            variant="light"
            withArrow
            arrow="up-right"
            onClick={() => setContactModalOpen(true)}
          >
            Start a conversation
          </PillButton>
        </div>

        {/* 4-Column Link Directory */}
        <div className="grid grid-cols-1 gap-10 py-16 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <button
              type="button"
              onClick={() => handleNavClick('home')}
              className="inline-flex items-center gap-2 text-lg font-semibold tracking-[-0.01em] text-white"
            >
              <LogoMark className="h-5 w-5 text-[#cf8047]" />
              <span>
                {personalInfo.brandMark}
                <span className="text-[#cf8047]">.</span>
              </span>
            </button>
            <p className="mt-4 max-w-[20rem] text-sm leading-relaxed text-white/55">
              {personalInfo.footerTagline}
            </p>
          </div>

          <div>
            <h3 className="text-xs font-medium uppercase tracking-[0.05em] text-white/40">
              Navigation
            </h3>
            <ul className="mt-4 flex flex-col gap-2.5 text-sm">
              {[
                { id: 'home', label: 'Home' },
                { id: 'about', label: 'About' },
                { id: 'projects', label: 'Projects' },
                { id: 'resume', label: 'Resume' },
              ].map((item) => (
                <li key={item.id}>
                  <AnimatedLink
                    href={item.id === 'home' ? '/' : `/#${item.id}`}
                    onClick={(event) => {
                      event.preventDefault();
                      handleNavClick(item.id);
                    }}
                  >
                    {item.label}
                  </AnimatedLink>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-medium uppercase tracking-[0.05em] text-white/40">
              Explore
            </h3>
            <ul className="mt-4 flex flex-col gap-2.5 text-sm">
              {[
                { id: 'services', label: 'Services' },
                { id: 'skills', label: 'Technical Skills' },
                { id: 'education', label: 'Education' },
                { id: 'contact', label: 'Contact' },
              ].map((item) => (
                <li key={item.id}>
                  <AnimatedLink
                    href={`/#${item.id}`}
                    onClick={(event) => {
                      event.preventDefault();
                      handleNavClick(item.id);
                    }}
                  >
                    {item.label}
                  </AnimatedLink>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-medium uppercase tracking-[0.05em] text-white/40">
              Connect
            </h3>
            <ul className="mt-4 flex flex-col gap-2.5 text-sm">
              <li>
                <AnimatedLink
                  href={personalInfo.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub
                </AnimatedLink>
              </li>
              <li>
                <AnimatedLink
                  href={personalInfo.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn
                </AnimatedLink>
              </li>
              <li>
                <AnimatedLink
                  href={getGmailComposeUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Email
                </AnimatedLink>
              </li>
            </ul>
          </div>
        </div>

        {/* Legal Bar */}
        <div className="flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-8 text-xs text-white/45 sm:flex-row">
          <p>
            © {personalInfo.copyrightYear} {personalInfo.name}. All rights reserved.
          </p>
          <p className="text-white/45">{personalInfo.locationFull}</p>
        </div>
      </div>

      {/* Giant Background Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -bottom-6 z-0 select-none text-center text-[clamp(5.5rem,15vw,13rem)] font-bold leading-none tracking-[-0.04em] text-white/[0.05]"
      >
        {personalInfo.brandMark}
      </div>
    </footer>
  );
}
