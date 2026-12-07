import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Mail } from 'lucide-react';
import { personalInfo } from '../data/personal';
import { useUI } from '../context/UIContext';
import { ImageSlot } from './ImageSlot';
import { LiquidCanvas } from './LiquidCanvas';
import {
  ArrowRightIcon,
  Eyebrow,
  LineReveal,
  LogoMark,
  PillButton,
} from './UIPrimitives';

const FOCUS_SLIDES = [
  {
    caption: 'Frontend',
    title: 'Responsive React & TypeScript interfaces.',
  },
  {
    caption: 'Full-Stack',
    title: 'End-to-end apps, APIs & databases.',
  },
  {
    caption: 'Engineering',
    title: 'Turning ideas into working software.',
  },
];

export function Hero() {
  const { introReady, scrollToElement, setContactModalOpen } = useUI();
  const prefersReducedMotion = useReducedMotion();

  const [slideIndex, setSlideIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);

  const stepSlide = (delta: 1 | -1) => {
    setDirection(delta);
    setSlideIndex((prev) => (prev + delta + FOCUS_SLIDES.length) % FOCUS_SLIDES.length);
  };

  const currentSlide = FOCUS_SLIDES[slideIndex];

  const fadeUp = (delay: number, y = 14) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y },
          animate: introReady ? { opacity: 1, y: 0 } : { opacity: 0, y },
          transition: { duration: 0.72, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative isolate overflow-hidden rounded-b-[2rem] bg-[#c9c9c9]"
    >
      {/* Signature Liquid Cursor-Reveal Canvas */}
      <LiquidCanvas />

      {/* Giant subtle architectural watermark */}
      <motion.div
        aria-hidden="true"
        initial={prefersReducedMotion ? { opacity: 0.42, y: 0 } : { opacity: 0, y: 20 }}
        animate={introReady ? { opacity: 0.42, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-x-0 bottom-20 z-[1] select-none text-center text-[clamp(5.2rem,14vw,13rem)] font-bold leading-none tracking-[-0.04em] text-white/45"
      >
        {personalInfo.brandMark}
      </motion.div>

      {/* Main Content Grid */}
      <div className="shell relative z-20 flex flex-col gap-10 px-5 pt-28 pb-10 sm:px-8 lg:grid lg:min-h-[94lvh] lg:grid-cols-12 lg:items-center lg:gap-10 lg:pt-32 lg:pb-16">
        {/* Left Column — Typographic Focal Stack */}
        <div className="flex flex-col gap-6 lg:col-span-7">
          <motion.div {...fadeUp(0.18, 10)}>
            <Eyebrow>{personalInfo.heroKicker}</Eyebrow>
          </motion.div>

          <LineReveal
            as="h1"
            lines={['Building digital', 'experiences', 'through code.']}
            gateReady={introReady}
            delay={0.22}
            lineStagger={0.11}
            className="max-w-[16ch] text-4xl font-semibold leading-[0.98] tracking-[-0.025em] text-[#111111] sm:text-5xl md:text-6xl"
          />

          <motion.p
            {...fadeUp(0.45, 12)}
            className="max-w-[48ch] text-base leading-relaxed text-[#111111]/75 sm:text-lg"
          >
            {personalInfo.heroSubheading}
          </motion.p>

          {/* Location & Availability line */}
          <motion.div
            {...fadeUp(0.55, 10)}
            className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-medium text-[#111111]/70"
          >
            <span className="text-[#111111]">{personalInfo.locationShort}</span>
            <span aria-hidden="true" className="text-[#111111]/30">
              •
            </span>
            <span>{personalInfo.availability}</span>
          </motion.div>

          {/* Primary Pill CTAs */}
          <motion.div
            {...fadeUp(0.65, 12)}
            className="mt-1 flex flex-wrap items-center gap-3"
          >
            <PillButton
              variant="dark"
              withArrow
              arrow="right"
              onClick={() => scrollToElement('projects')}
            >
              View My Projects
            </PillButton>

            <PillButton
              variant="outline"
              withArrow
              arrow="up-right"
              onClick={() => scrollToElement('resume')}
            >
              View Resume
            </PillButton>
          </motion.div>

          {/* Secondary external links */}
          <motion.div
            {...fadeUp(0.75, 10)}
            className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-sm font-medium text-[#111111]/70"
          >
            <a
              href={personalInfo.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 transition-colors hover:text-[#111111]"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href={personalInfo.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 transition-colors hover:text-[#111111]"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => setContactModalOpen(true)}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#111111]"
            >
              <Mail className="h-3.5 w-3.5 text-[#b15f2c]" aria-hidden="true" />
              <span>Contact Me</span>
            </button>
          </motion.div>
        </div>

        {/* Right Column — Frosted Portrait Slot + Focus Carousel Card */}
        <div className="flex flex-col items-start gap-5 lg:col-span-5 lg:items-end">
          {/* Frosted Portrait Card */}
          <motion.div
            {...fadeUp(0.36, 16)}
            className="w-full max-w-[22rem] rounded-[1.5rem] bg-white/70 p-2.5 shadow-xs ring-1 ring-[#e6e5e2]/80 backdrop-blur-md lg:w-[20rem]"
          >
            <ImageSlot
              src={personalInfo.profileImage}
              alt={personalInfo.profileImageAlt}
              variant="profile"
              placeholderTitle={personalInfo.name}
              placeholderPathHint="public/images/profile/talha-profile.jpg"
              priority
              className="aspect-[4/4.3] w-full rounded-[1rem]"
            />
          </motion.div>

          {/* Interactive Focus Carousel Card */}
          <motion.div
            {...fadeUp(0.48, 16)}
            className="w-full max-w-[22rem] rounded-[1.25rem] bg-white/75 p-2 shadow-xs ring-1 ring-[#e6e5e2]/80 backdrop-blur-md lg:w-[20rem]"
          >
            <div
              role="button"
              tabIndex={0}
              onClick={() => stepSlide(1)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault();
                  stepSlide(1);
                }
              }}
              aria-label="Cycle developer focus areas"
              className="flex cursor-pointer gap-2 rounded-[0.875rem] focus-visible:outline-none"
            >
              {/* Dark square brand mark tile */}
              <div className="grid aspect-square w-24 shrink-0 place-items-center rounded-[0.875rem] bg-[#0a0a0a] text-[#cf8047]">
                <LogoMark className="h-8 w-8" />
              </div>

              {/* Sliding text panel */}
              <div className="flex flex-1 flex-col justify-between rounded-[0.875rem] bg-[#f1f0ee]/80 p-3">
                <div className="relative min-h-[3.5rem] overflow-hidden">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={slideIndex}
                      initial={
                        prefersReducedMotion
                          ? { opacity: 1 }
                          : { opacity: 0, y: direction * 14 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      exit={
                        prefersReducedMotion
                          ? { opacity: 0 }
                          : { opacity: 0, y: direction * -14 }
                      }
                      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <p className="text-[0.65rem] font-medium uppercase tracking-[0.06em] text-[#111111]/45">
                        {currentSlide.caption}
                      </p>
                      <p className="mt-1 text-sm font-medium leading-[1.32] text-[#111111]">
                        {currentSlide.title}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Progress dashes + prev/next circular buttons */}
                <div className="mt-2 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1" aria-hidden="true">
                    {FOCUS_SLIDES.map((_, idx) => (
                      <span
                        key={idx}
                        className={`h-1 rounded-full transition-all duration-300 ${
                          idx === slideIndex
                            ? 'w-4 bg-[#111111]/75'
                            : 'w-1.5 bg-[#111111]/20'
                        }`}
                      />
                    ))}
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      aria-label="Previous highlight"
                      onClick={(event) => {
                        event.stopPropagation();
                        stepSlide(-1);
                      }}
                      className="grid h-7 w-7 place-items-center rounded-full bg-white text-[#111111]/70 ring-1 ring-[#e6e5e2] transition-colors hover:text-[#111111]"
                    >
                      <ArrowRightIcon className="h-3.5 w-3.5 rotate-180" />
                    </button>
                    <button
                      type="button"
                      aria-label="Next highlight"
                      onClick={(event) => {
                        event.stopPropagation();
                        stepSlide(1);
                      }}
                      className="grid h-7 w-7 place-items-center rounded-full bg-white text-[#111111]/70 ring-1 ring-[#e6e5e2] transition-colors hover:text-[#111111]"
                    >
                      <ArrowRightIcon className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Status Bar */}
      <motion.div
        {...fadeUp(0.82, 0)}
        className="shell relative z-20 flex items-center justify-between gap-3 border-t border-[#111111]/10 px-5 py-5 text-xs font-medium uppercase tracking-[0.04em] text-[#111111]/60 sm:px-8"
      >
        <span>{personalInfo.locationShort}</span>
        <span className="hidden sm:inline">B.Tech CSE · Class of 2028</span>
        <button
          type="button"
          onClick={() => scrollToElement('about')}
          className="inline-flex items-center gap-1.5 transition-colors hover:text-[#111111]"
        >
          <span>Scroll to explore</span>
          <span aria-hidden="true">↓</span>
        </button>
      </motion.div>
    </section>
  );
}
