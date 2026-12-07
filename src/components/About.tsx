import { Github, Linkedin, Mail } from 'lucide-react';
import { getGmailComposeUrl, personalInfo } from '../data/personal';
import { useUI } from '../context/UIContext';
import { Reveal } from './Reveal';
import { Eyebrow, GlobeMark, PillButton, WordReveal } from './UIPrimitives';

export function About() {
  const { scrollToElement } = useUI();

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="overflow-x-clip bg-[#ffffff]"
    >
      <div className="shell grid grid-cols-1 items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:py-28">
        {/* Left — Giant subtle Globe watermark + Eyebrow + Compact Facts */}
        <div className="relative flex flex-col justify-between gap-10 lg:col-span-5 lg:min-h-[24rem]">
          <GlobeMark className="pointer-events-none absolute -left-4 top-1/2 h-48 w-48 -translate-y-1/2 text-[#111111]/[0.07] sm:h-64 sm:w-64 lg:-left-6 lg:h-80 lg:w-80" />

          <div className="relative z-10">
            <Eyebrow>About Me</Eyebrow>
            <h2 id="about-heading" className="sr-only">
              About Me
            </h2>
          </div>

          <Reveal className="relative z-10 rounded-[1.5rem] border border-[#e6e5e2] bg-white/85 p-6 backdrop-blur-xs">
            <dl className="divide-y divide-[#e6e5e2]">
              {personalInfo.aboutFacts.map((fact) => (
                <div
                  key={fact.label}
                  className="flex flex-col gap-0.5 py-3 first:pt-0 last:pb-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                >
                  <dt className="shrink-0 text-xs font-medium uppercase tracking-[0.04em] text-[#111111]/45">
                    {fact.label}
                  </dt>
                  <dd className="text-sm font-medium text-[#111111] sm:text-right tabular-nums">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={0.08} className="relative z-10 flex items-center gap-3 text-sm text-[#111111]/70">
            <GlobeMark className="h-6 w-6 shrink-0 text-[#111111]" />
            <span className="max-w-[20rem]">{personalInfo.locationFull}</span>
          </Reveal>
        </div>

        {/* Right — Editorial WordReveal Statement + Full Bio + Social Chips */}
        <div className="flex flex-col gap-8 lg:col-span-7">
          <WordReveal
            className="text-2xl font-medium leading-[1.35] tracking-[-0.015em] text-[#111111] sm:text-3xl"
            segments={[
              {
                text: personalInfo.aboutParagraphs[0],
                className: 'text-[#111111]',
              },
              {
                text: personalInfo.aboutParagraphs[1],
                className: 'text-[#8d8d8d]',
              },
            ]}
          />

          <Reveal delay={0.1} className="space-y-4 text-base leading-relaxed text-[#111111]/70">
            <p>{personalInfo.aboutParagraphs[2]}</p>
            <p>{personalInfo.aboutParagraphs[3]}</p>
          </Reveal>

          {/* Footer row with circular spring social chips + pill CTA */}
          <Reveal
            delay={0.16}
            className="flex flex-wrap items-end justify-between gap-6 border-t border-[#e6e5e2] pt-6"
          >
            <div>
              <p className="text-sm text-[#111111]/45">Find me online</p>
              <div className="mt-2.5 flex items-center gap-2">
                <a
                  href={getGmailComposeUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Send email to Talha Rafiq via Gmail"
                  className="grid h-9 w-9 place-items-center rounded-full bg-[#b15f2c] text-white transition-transform duration-300 ease-[cubic-bezier(.2,.8,.2,1)] hover:scale-[1.15]"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={personalInfo.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="grid h-9 w-9 place-items-center rounded-full bg-[#f1f0ee] text-[#111111]/75 transition-all duration-300 ease-[cubic-bezier(.2,.8,.2,1)] hover:scale-[1.15] hover:bg-[#e3e2df] hover:text-[#111111]"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={personalInfo.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="grid h-9 w-9 place-items-center rounded-full bg-[#f1f0ee] text-[#111111]/75 transition-all duration-300 ease-[cubic-bezier(.2,.8,.2,1)] hover:scale-[1.15] hover:bg-[#e3e2df] hover:text-[#111111]"
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <PillButton
              variant="outline"
              withArrow
              arrow="right"
              onClick={() => scrollToElement('resume')}
            >
              View Resume
            </PillButton>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
