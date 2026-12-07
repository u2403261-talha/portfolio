import { Link } from 'react-router-dom';
import { Github } from 'lucide-react';
import type { ProjectItem } from '../data/projects';
import { ImageSlot } from './ImageSlot';
import { ArrowUpRightIcon } from './UIPrimitives';

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const liveUrl = project.liveUrl?.trim();
  const githubUrl = project.githubUrl?.trim();

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[2rem] bg-[#0a0a0a] p-6 text-white ring-1 ring-white/10 transition-transform duration-300 ease-[cubic-bezier(.22,1,.36,1)] hover:-translate-y-2 hover:scale-[1.01] sm:p-8">
      {/* Top Meta Row + Rotating Circular Arrow Badge */}
      <div className="flex items-center justify-between gap-4">
        <span className="flex flex-wrap items-center gap-2 text-xs font-medium uppercase tracking-[0.04em] text-white/45">
          <span>
            {project.category} — {String(index + 1).padStart(2, '0')}
          </span>
          {project.featured && (
            <>
              <span aria-hidden="true" className="text-white/25">
                ·
              </span>
              <span className="text-[#cf8047]">Featured</span>
            </>
          )}
        </span>

        <Link
          to={`/projects/${project.slug}`}
          aria-label={`View details for ${project.name}`}
          className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white/10 text-white ring-1 ring-white/15 transition-all duration-300 ease-[cubic-bezier(.2,.8,.2,1)] group-hover:scale-[1.08] group-hover:rotate-45 group-hover:bg-[#cf8047] group-hover:text-[#0a0a0a] group-hover:ring-transparent"
        >
          <ArrowUpRightIcon className="h-4.5 w-4.5" />
        </Link>
      </div>

      {/* Dark Screenshot Placeholder / Thumbnail */}
      <Link
        to={`/projects/${project.slug}`}
        className="mt-6 block focus-visible:outline-none"
        aria-label={`Inspect ${project.name}`}
      >
        <ImageSlot
          src={project.thumbnail.src}
          alt={project.thumbnail.alt}
          variant="project"
          theme="dark"
          placeholderTitle={project.thumbnail.placeholderLabel}
          placeholderPathHint={`public${project.thumbnail.src}`}
          className="aspect-[16/10] w-full rounded-[1.25rem]"
        />
      </Link>

      {/* Bottom Content Block */}
      <div className="mt-6 flex flex-1 flex-col">
        <h3 className="text-2xl font-medium tracking-[-0.015em] text-white sm:text-[1.75rem]">
          <Link
            to={`/projects/${project.slug}`}
            className="transition-colors duration-200 hover:text-[#cf8047]"
          >
            {project.name}
          </Link>
        </h3>

        <p className="mt-2.5 max-w-[34rem] flex-1 text-sm leading-relaxed text-white/55">
          {project.shortDescription}
        </p>

        {/* Technology chips */}
        <div className="mt-5 flex flex-wrap gap-2">
          {project.technologies.length > 0 ? (
            project.technologies.map((tech) => (
              <span
                key={tech}
                className="inline-flex rounded-full border border-white/25 px-3.5 py-1.5 text-xs font-medium text-white/90"
              >
                {tech}
              </span>
            ))
          ) : (
            <span className="inline-flex rounded-full border border-dashed border-white/25 px-3.5 py-1.5 font-mono text-xs text-white/50">
              {project.technologiesPlaceholder ?? 'Editable in src/data/projects.ts'}
            </span>
          )}
        </div>

        {/* Action links row */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5 text-xs font-medium">
          <Link
            to={`/projects/${project.slug}`}
            className="inline-flex min-h-[36px] items-center gap-1.5 text-white transition-colors hover:text-[#cf8047]"
          >
            <span>View Details</span>
            <ArrowUpRightIcon className="h-3.5 w-3.5" />
          </Link>

          <div className="flex items-center gap-2.5">
            {githubUrl && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-white/15 px-3.5 py-1.5 text-white/75 transition-colors hover:border-white/40 hover:text-white"
              >
                <Github className="h-3.5 w-3.5" aria-hidden="true" />
                <span>GitHub</span>
              </a>
            )}
            {liveUrl && (
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[36px] items-center gap-1 rounded-full bg-white px-3.5 py-1.5 text-[#0a0a0a] transition-colors hover:bg-[#cf8047] hover:text-white"
              >
                <span>Live Demo</span>
                <ArrowUpRightIcon className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
