import { GraduationCap } from 'lucide-react';
import { educationList } from '../data/education';
import { Reveal } from './Reveal';
import { Eyebrow, LineReveal } from './UIPrimitives';

export function Education() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="bg-[#ffffff]"
    >
      <div className="shell px-5 py-14 sm:px-8 lg:py-20">
        <Eyebrow>Education</Eyebrow>
        <LineReveal
          id="education-heading"
          lines={['Academic Background']}
          delay={0.08}
          className="mt-4 text-3xl font-semibold tracking-[-0.02em] text-[#111111] sm:text-4xl"
        />

        <div className="mt-10 space-y-4">
          {educationList.map((entry) => (
            <Reveal key={entry.id}>
              <article className="flex flex-col justify-between gap-6 rounded-[2rem] bg-[#f1f0ee] p-6 sm:flex-row sm:items-center sm:p-10">
                <div className="flex items-start gap-4 sm:gap-5">
                  <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#0a0a0a] text-[#cf8047]">
                    <GraduationCap className="h-5 w-5 stroke-[1.7]" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold tracking-[-0.015em] text-[#111111] sm:text-2xl">
                      {entry.degree}
                    </h3>
                    <p className="mt-1 text-base text-[#111111]/75">{entry.institution}</p>
                    <p className="mt-1 text-sm text-[#111111]/55">{entry.location}</p>
                  </div>
                </div>

                <div className="shrink-0 sm:text-right">
                  <span className="inline-flex rounded-full border border-[#e6e5e2] bg-white px-4 py-2 font-mono text-xs font-medium text-[#b15f2c] tabular-nums">
                    {entry.expectedGraduation}
                  </span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
