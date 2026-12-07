import { motion, useReducedMotion } from 'motion/react';
import { getOrderedProjects } from '../data/projects';
import { ProjectCard } from './ProjectCard';
import { Eyebrow, LineReveal } from './UIPrimitives';

export function Projects() {
  const prefersReducedMotion = useReducedMotion();
  const orderedProjects = getOrderedProjects();

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="bg-[#ffffff]"
    >
      <div className="shell px-5 pt-10 pb-20 sm:px-8 lg:pb-28">
        {/* Centered Section Header */}
        <div className="mb-12 flex flex-col items-center text-center sm:mb-16">
          <Eyebrow bordered>Portfolio</Eyebrow>
          <LineReveal
            id="projects-heading"
            lines={['Selected Projects']}
            delay={0.1}
            className="mt-5 text-4xl font-semibold tracking-[-0.025em] text-[#111111] sm:text-5xl"
          />
          <p className="mt-4 max-w-xl text-base text-[#111111]/60">
            Some of the applications and products I&apos;ve worked on.
          </p>
        </div>

        {/* 2-Column Dark Card Grid */}
        <ul className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {orderedProjects.map((project, index) => (
            <motion.li
              key={project.slug}
              initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 42 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{
                duration: 0.78,
                delay: prefersReducedMotion ? 0 : index * 0.09,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={
                orderedProjects.length % 2 === 1 && index === orderedProjects.length - 1
                  ? 'md:col-span-2 md:mx-auto md:w-full md:max-w-[calc(50%-0.75rem)]'
                  : ''
              }
            >
              <ProjectCard project={project} index={index} />
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
