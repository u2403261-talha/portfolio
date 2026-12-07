import { useEffect } from 'react';
import { personalInfo } from '../data/personal';
import { useUI } from '../context/UIContext';
import { Eyebrow, LineReveal, PillButton } from '../components/UIPrimitives';

export function NotFound() {
  const { resetScrollImmediate } = useUI();

  useEffect(() => {
    resetScrollImmediate();
    document.title = `Page Not Found — ${personalInfo.name}`;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'The requested page could not be found on Talha Rafiq’s portfolio.'
      );
    }
  }, [resetScrollImmediate]);

  return (
    <section className="shell flex min-h-[70vh] flex-col items-start justify-center px-5 py-28 sm:px-8">
      <Eyebrow dotAccent>Error 404</Eyebrow>
      <LineReveal
        as="h1"
        lines={['Page not found.']}
        className="mt-4 text-4xl font-semibold tracking-[-0.025em] text-[#111111] sm:text-6xl"
      />
      <p className="mt-4 max-w-md text-base leading-relaxed text-[#111111]/60">
        The page or project route you requested does not exist or may have moved.
      </p>
      <div className="mt-8 flex flex-wrap items-center gap-3">
        <PillButton to="/" variant="dark" withArrow arrow="right">
          Back to Home
        </PillButton>
        <PillButton to="/#projects" variant="outline">
          View Projects
        </PillButton>
      </div>
    </section>
  );
}
