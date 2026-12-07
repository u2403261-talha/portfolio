import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Github, Info } from 'lucide-react';
import { getOrderedProjects, getProjectBySlug } from '../data/projects';
import { personalInfo } from '../data/personal';
import { ImageSlot } from '../components/ImageSlot';
import { Reveal } from '../components/Reveal';
import {
  ArrowUpRightIcon,
  Eyebrow,
  LineReveal,
  PillButton,
} from '../components/UIPrimitives';
import { useUI } from '../context/UIContext';
import { NotFound } from './NotFound';

export function ProjectDetails() {
  const { slug } = useParams<{ slug: string }>();
  const { resetScrollImmediate } = useUI();
  const project = slug ? getProjectBySlug(slug) : undefined;

  useEffect(() => {
    resetScrollImmediate();
  }, [slug, resetScrollImmediate]);

  useEffect(() => {
    if (project) {
      document.title = `${project.name} — ${personalInfo.name}`;
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) {
        metaDesc.setAttribute('content', project.shortDescription);
      }
    }
  }, [project]);

  if (!project) {
    return <NotFound />;
  }

  const orderedProjects = getOrderedProjects();
  const currentIndex = orderedProjects.findIndex((item) => item.slug === project.slug);
  const previousProject = currentIndex > 0 ? orderedProjects[currentIndex - 1] : null;
  const nextProject =
    currentIndex >= 0 && currentIndex < orderedProjects.length - 1
      ? orderedProjects[currentIndex + 1]
      : null;

  const liveUrl = project.liveUrl?.trim();
  const githubUrl = project.githubUrl?.trim();

  return (
    <article className="bg-[#ffffff]">
      {/* Dark Rounded-Bottom Project Header */}
      <header className="rounded-b-[2rem] bg-[#0a0a0a] text-white">
        <div className="shell px-5 py-14 sm:px-8 sm:py-20">
          <Link
            to="/#projects"
            className="inline-flex min-h-[38px] items-center gap-2 rounded-full border border-white/15 px-4 py-1.5 text-xs font-medium text-white/75 transition-colors hover:border-white/40 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Selected Projects</span>
          </Link>

          <div className="mt-8 max-w-3xl">
            <Eyebrow tone="light" dotAccent>
              {project.featured ? `${project.category} · Featured` : project.category}
            </Eyebrow>

            <LineReveal
              as="h1"
              lines={[project.name]}
              className="mt-4 text-3xl font-semibold leading-[1.06] tracking-[-0.025em] text-white sm:text-5xl"
            />

            <p className="mt-5 text-base leading-relaxed text-white/65 sm:text-lg">
              {project.shortDescription}
            </p>

            {(liveUrl || githubUrl) && (
              <div className="mt-8 flex flex-wrap items-center gap-3">
                {liveUrl && (
                  <PillButton
                    href={liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="light"
                    withArrow
                    arrow="up-right"
                  >
                    Live Demo
                  </PillButton>
                )}

                {githubUrl && (
                  <a
                    href={githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-medium text-white transition-colors hover:border-white/50 hover:bg-white/10"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                    <span>Source on GitHub</span>
                  </a>
                )}
              </div>
            )}
          </div>

          {project.isEditableTemplate && (
            <div className="mt-8 flex items-start gap-3 rounded-[1.25rem] border border-white/15 bg-white/[0.04] p-4 text-xs leading-relaxed text-white/65">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#cf8047]" aria-hidden="true" />
              <p>
                Editable project template: update the description, technology stack, features, and
                screenshots for <strong className="font-medium text-white">{project.name}</strong>{' '}
                inside{' '}
                <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[11px] text-white">
                  src/data/projects.ts
                </code>
                .
              </p>
            </div>
          )}

          {/* Hero Visual Slot */}
          <Reveal className="mt-10">
            <ImageSlot
              src={project.thumbnail.src}
              alt={project.thumbnail.alt}
              variant="project"
              theme="dark"
              placeholderTitle={project.thumbnail.placeholderLabel}
              placeholderPathHint={`public${project.thumbnail.src}`}
              priority
              className="aspect-[16/9] w-full rounded-[1.5rem]"
            />
          </Reveal>
        </div>
      </header>

      {/* Main Content */}
      <div className="shell px-5 py-16 sm:px-8 sm:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Narrative Sections */}
          <div className="space-y-12 lg:col-span-8">
            <Reveal>
              <section aria-labelledby="project-overview-heading">
                <Eyebrow>Overview</Eyebrow>
                <h2
                  id="project-overview-heading"
                  className="mt-3 text-2xl font-semibold tracking-[-0.02em] text-[#111111]"
                >
                  Project Overview
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#111111]/70">
                  {project.overview}
                </p>
              </section>
            </Reveal>

            <Reveal>
              <div className="grid grid-cols-1 gap-6 border-t border-[#e6e5e2] pt-10 sm:grid-cols-2">
                <section
                  aria-labelledby="problem-statement-heading"
                  className="rounded-[1.5rem] bg-[#f1f0ee] p-6"
                >
                  <h2
                    id="problem-statement-heading"
                    className="text-base font-semibold tracking-[-0.015em] text-[#111111]"
                  >
                    Problem Statement
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#111111]/70">
                    {project.problemStatement}
                  </p>
                </section>

                <section
                  aria-labelledby="solution-heading"
                  className="rounded-[1.5rem] bg-[#f1f0ee] p-6"
                >
                  <h2
                    id="solution-heading"
                    className="text-base font-semibold tracking-[-0.015em] text-[#111111]"
                  >
                    Solution
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#111111]/70">
                    {project.solution}
                  </p>
                </section>
              </div>
            </Reveal>

            <Reveal>
              <section
                aria-labelledby="key-features-heading"
                className="border-t border-[#e6e5e2] pt-10"
              >
                <h2
                  id="key-features-heading"
                  className="text-2xl font-semibold tracking-[-0.02em] text-[#111111]"
                >
                  Key Features
                </h2>
                <ul className="mt-5 divide-y divide-[#e6e5e2]">
                  {project.keyFeatures.map((feature, index) => (
                    <li
                      key={index}
                      className="flex items-baseline gap-4 py-3.5 text-sm leading-relaxed text-[#111111]/75 first:pt-0 last:pb-0"
                    >
                      <span className="font-mono text-xs font-medium text-[#b15f2c] tabular-nums">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </Reveal>

            <Reveal>
              <section
                aria-labelledby="architecture-heading"
                className="border-t border-[#e6e5e2] pt-10"
              >
                <h2
                  id="architecture-heading"
                  className="text-2xl font-semibold tracking-[-0.02em] text-[#111111]"
                >
                  Architecture Overview
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#111111]/70">
                  {project.architectureOverview}
                </p>
              </section>
            </Reveal>

            <Reveal>
              <section
                aria-labelledby="challenges-heading"
                className="border-t border-[#e6e5e2] pt-10"
              >
                <h2
                  id="challenges-heading"
                  className="text-2xl font-semibold tracking-[-0.02em] text-[#111111]"
                >
                  Challenges and Learnings
                </h2>
                <ul className="mt-4 space-y-3">
                  {project.challengesAndLearnings.map((item, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-3 text-sm leading-relaxed text-[#111111]/75"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#b15f2c]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </Reveal>
          </div>

          {/* Sidebar Metadata */}
          <aside className="lg:col-span-4">
            <div className="space-y-6 lg:sticky lg:top-24">
              <div className="rounded-[2rem] bg-[#0a0a0a] p-7 text-white">
                <h2 className="text-xs font-medium uppercase tracking-[0.06em] text-white/45">
                  Technology Stack
                </h2>
                {project.technologies.length > 0 ? (
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="inline-flex rounded-full border border-white/20 px-3.5 py-1.5 text-xs font-medium text-white/90"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className="mt-4 font-mono text-xs leading-relaxed text-white/55">
                    {project.technologiesPlaceholder ??
                      'Add technology stack items in src/data/projects.ts'}
                  </p>
                )}
              </div>

              <div className="rounded-[2rem] bg-[#f1f0ee] p-7">
                <h2 className="text-xs font-medium uppercase tracking-[0.06em] text-[#111111]/45">
                  Project Links
                </h2>
                <div className="mt-4 flex flex-col gap-3">
                  {liveUrl ? (
                    <a
                      href={liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between text-sm font-medium text-[#111111] transition-colors hover:text-[#b15f2c]"
                    >
                      <span>Live Demo</span>
                      <ArrowUpRightIcon className="h-4 w-4" />
                    </a>
                  ) : (
                    <p className="text-xs text-[#111111]/45">Live demo URL not published yet.</p>
                  )}

                  {githubUrl ? (
                    <a
                      href={githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between border-t border-[#e6e5e2] pt-3 text-sm font-medium text-[#111111] transition-colors hover:text-[#b15f2c]"
                    >
                      <span>GitHub Repository</span>
                      <ArrowUpRightIcon className="h-4 w-4" />
                    </a>
                  ) : (
                    <p className="border-t border-[#e6e5e2] pt-3 text-xs text-[#111111]/45">
                      Repository link not published yet.
                    </p>
                  )}
                </div>
              </div>
            </div>
          </aside>
        </div>

        {/* Screenshots Gallery */}
        {project.screenshots.length > 0 && (
          <Reveal>
            <section
              aria-labelledby="screenshots-heading"
              className="mt-16 border-t border-[#e6e5e2] pt-14"
            >
              <h2
                id="screenshots-heading"
                className="text-2xl font-semibold tracking-[-0.02em] text-[#111111]"
              >
                Screenshots Gallery
              </h2>
              <p className="mt-2 text-sm text-[#111111]/55">
                Interface views and key screens from the application.
              </p>

              <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
                {project.screenshots.map((shot) => (
                  <figure key={shot.src} className="space-y-2.5">
                    <ImageSlot
                      src={shot.src}
                      alt={shot.alt}
                      variant="project"
                      placeholderTitle={shot.placeholderLabel}
                      placeholderPathHint={`public${shot.src}`}
                      className="aspect-[16/10] w-full rounded-[1.5rem]"
                    />
                    <figcaption className="text-xs text-[#111111]/55">{shot.caption}</figcaption>
                  </figure>
                ))}
              </div>
            </section>
          </Reveal>
        )}

        {/* Next / Previous Navigation */}
        <nav
          aria-label="Other projects"
          className="mt-16 grid grid-cols-1 gap-4 border-t border-[#e6e5e2] pt-10 sm:grid-cols-2"
        >
          {previousProject ? (
            <Link
              to={`/projects/${previousProject.slug}`}
              className="group flex flex-col rounded-[1.5rem] bg-[#f1f0ee] p-6 transition-colors duration-200 hover:bg-[#0a0a0a] hover:text-white"
            >
              <span className="inline-flex items-center gap-1.5 text-xs opacity-60">
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Previous Project</span>
              </span>
              <span className="mt-2 text-lg font-medium">{previousProject.name}</span>
            </Link>
          ) : (
            <div />
          )}

          {nextProject && (
            <Link
              to={`/projects/${nextProject.slug}`}
              className="group flex flex-col items-start rounded-[1.5rem] bg-[#f1f0ee] p-6 transition-colors duration-200 hover:bg-[#0a0a0a] hover:text-white sm:items-end sm:text-right"
            >
              <span className="inline-flex items-center gap-1.5 text-xs opacity-60">
                <span>Next Project</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <span className="mt-2 text-lg font-medium">{nextProject.name}</span>
            </Link>
          )}
        </nav>
      </div>
    </article>
  );
}
