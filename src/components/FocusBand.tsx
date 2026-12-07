import { motion, useReducedMotion } from 'motion/react';
import { ArrowRightIcon } from './UIPrimitives';

const PILLS = [
  { id: 'design', label: 'Idea', variant: 'light' as const },
  { id: 'build', label: 'Build', variant: 'accent' as const },
  { id: 'arrow', label: 'to', variant: 'dark' as const, isArrow: true },
  { id: 'ship', label: 'Software', variant: 'ghost' as const },
];

export function FocusBand() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section aria-label="Development approach" className="bg-[#ffffff]">
      <ul className="shell flex flex-col gap-3 px-5 py-8 sm:flex-row sm:gap-4 sm:px-8 sm:py-10">
        {PILLS.map((pill, index) => {
          const variantClass =
            pill.variant === 'light'
              ? 'bg-[#f1f0ee] text-[#111111]'
              : pill.variant === 'accent'
                ? 'bg-gradient-to-br from-[#cf8047] to-[#97501f] text-white'
                : pill.variant === 'dark'
                  ? 'bg-[#0a0a0a] text-white'
                  : 'bg-[#f1f0ee]/60 text-[#111111]/35';

          return (
            <motion.li
              key={pill.id}
              initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.72,
                delay: prefersReducedMotion ? 0 : index * 0.11,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex-1"
            >
              <div
                className={`grid h-24 place-items-center rounded-full text-2xl font-medium tracking-[-0.02em] transition-transform duration-300 ease-[cubic-bezier(.2,.8,.2,1)] hover:scale-[1.03] sm:h-40 sm:text-4xl ${variantClass}`}
              >
                {pill.isArrow ? (
                  <ArrowRightIcon className="h-9 w-9 sm:h-12 sm:w-12" />
                ) : (
                  <span>{pill.label}</span>
                )}
              </div>
            </motion.li>
          );
        })}
      </ul>
    </section>
  );
}
