import { motion, useReducedMotion } from 'motion/react';
import { skillCategories } from '../data/skills';
import { Eyebrow, LineReveal } from './UIPrimitives';

export function Skills() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="bg-[#ffffff]"
    >
      <div className="shell px-5 pb-20 sm:px-8 lg:pb-24">
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 36, scale: 0.99 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-[2rem] bg-[#0a0a0a] px-6 py-12 text-white sm:px-10 sm:py-16 md:px-16"
        >
          <Eyebrow tone="light">Technical Skills</Eyebrow>

          <LineReveal
            id="skills-heading"
            lines={['Languages, tools, and', 'core foundations.']}
            delay={0.1}
            className="mt-4 max-w-[22ch] text-3xl font-medium tracking-[-0.015em] text-white sm:text-4xl"
          />

          <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {skillCategories.map((category, index) => (
              <motion.div
                key={category.id}
                initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.65,
                  delay: prefersReducedMotion ? 0 : index * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="border-t border-white/12 pt-5"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-base font-medium tracking-[-0.01em] text-white">
                    {category.title}
                  </h3>
                  <span className="font-mono text-xs text-[#cf8047] tabular-nums">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>

                <ul className="mt-4 flex flex-wrap gap-2">
                  {category.items.map((skill) => (
                    <li
                      key={skill}
                      className="inline-flex rounded-full border border-white/18 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-white/85"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
