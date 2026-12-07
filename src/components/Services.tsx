import type { ComponentType } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  Database,
  Layers,
  Layout,
  Server,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import { services, type ServiceIconName } from '../data/services';
import { useUI } from '../context/UIContext';
import { ArrowUpRightIcon, Eyebrow, LineReveal } from './UIPrimitives';

const iconMap: Record<ServiceIconName, ComponentType<{ className?: string }>> = {
  Layout,
  Layers,
  Server,
  Database,
  ShieldCheck,
  Smartphone,
};

export function Services() {
  const prefersReducedMotion = useReducedMotion();
  const { setContactModalOpen } = useUI();

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="bg-[#ffffff]"
    >
      <div className="shell px-5 py-20 sm:px-8 lg:py-28">
        <Eyebrow>Services</Eyebrow>
        <LineReveal
          id="services-heading"
          lines={['What I Can Build']}
          delay={0.1}
          className="mt-5 mb-4 max-w-[16ch] text-4xl font-semibold tracking-[-0.025em] text-[#111111] sm:text-5xl"
        />
        <p className="mb-12 text-base text-[#111111]/60 sm:mb-14">
          Areas of development I work with.
        </p>

        {/* Interactive Hover-Fill Service Rows */}
        <ul>
          {services.map((service, index) => {
            const Icon = iconMap[service.icon];
            return (
              <motion.li
                key={service.id}
                initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.7,
                  delay: prefersReducedMotion ? 0 : index * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={index === 0 ? '' : 'border-t border-[#e6e5e2]'}
              >
                <button
                  type="button"
                  onClick={() => setContactModalOpen(true)}
                  className="group flex w-full items-center gap-4 rounded-[1.25rem] px-3 py-6 text-left transition-all duration-300 ease-[cubic-bezier(.22,1,.36,1)] hover:bg-[#f1f0ee] hover:pl-6 hover:pr-4 sm:gap-6 sm:px-6 sm:py-8 sm:hover:pl-8 sm:hover:pr-5"
                >
                  {/* Number index */}
                  <span className="w-7 shrink-0 font-mono text-sm font-medium text-[#111111]/40 tabular-nums sm:w-10">
                    {String(index + 1).padStart(2, '0')}
                  </span>

                  {/* Subtle icon */}
                  <span className="hidden h-10 w-10 shrink-0 place-items-center rounded-full border border-[#e6e5e2] bg-white text-[#111111] transition-colors group-hover:border-[#cf8047]/40 group-hover:text-[#b15f2c] sm:grid">
                    <Icon className="h-4.5 w-4.5 stroke-[1.7]" aria-hidden="true" />
                  </span>

                  {/* Title + mobile description */}
                  <div className="min-w-0 flex-1">
                    <h3 className="text-xl font-medium tracking-[-0.015em] text-[#111111] sm:text-2xl md:text-[2rem]">
                      {service.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#111111]/55 lg:hidden">
                      {service.description}
                    </p>
                  </div>

                  {/* Desktop description */}
                  <p className="hidden max-w-[20rem] text-sm leading-relaxed text-[#111111]/55 lg:block">
                    {service.description}
                  </p>

                  {/* Trailing black circular arrow badge sliding right on hover */}
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#0a0a0a] text-white transition-transform duration-300 ease-[cubic-bezier(.2,.8,.2,1)] group-hover:translate-x-1.5 group-hover:bg-[#b15f2c] sm:h-12 sm:w-12">
                    <ArrowUpRightIcon className="h-4 w-4 sm:h-5 sm:w-5" />
                  </span>
                </button>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
