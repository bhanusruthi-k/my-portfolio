import { motion } from 'framer-motion';
import { ExternalLink, FolderGit2, Layers } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { PROJECTS } from '../data/portfolioData';
import { GitHubIcon } from './SocialIcons';

function ProjectCard({ project, flagship = false, index }) {
  const hasRepo = Boolean(project.githubUrl);
  const hasLive = Boolean(project.liveUrl);

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: index * 0.06 }}
      className={`card-surface group flex flex-col justify-between rounded-2xl p-6 sm:p-7 ${
        flagship ? 'lg:col-span-2' : ''
      }`}
    >
      <div>
        {/* Card Header */}
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-zinc-900 text-sky-400">
              {hasRepo ? <FolderGit2 className="h-4 w-4" /> : <Layers className="h-4 w-4" />}
            </span>
            <div>
              <span className="font-mono text-[11px] uppercase tracking-wider text-sky-400">
                {project.category}
              </span>
              {hasRepo && (
                <span className="ml-2.5 inline-flex items-center rounded-full border border-sky-400/25 bg-sky-400/10 px-2 py-0.5 font-mono text-[10px] text-sky-300">
                  GitHub Repo
                </span>
              )}
            </div>
          </div>

          {/* Action Buttons */}
          {(hasRepo || hasLive) && (
            <div className="flex flex-wrap items-center gap-2">
              {hasRepo && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-zinc-900 px-3 py-1.5 text-xs font-semibold text-zinc-100 transition-colors hover:border-sky-400/45 hover:bg-zinc-800"
                >
                  <GitHubIcon className="h-3.5 w-3.5" />
                  <span>View Code</span>
                </a>
              )}
              {hasLive && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-sky-400 px-3 py-1.5 text-xs font-semibold text-zinc-950 transition-colors hover:bg-sky-300"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span>Live Demo</span>
                </a>
              )}
            </div>
          )}
        </div>

        {/* Title & Description */}
        <h3 className="mt-5 font-display text-xl font-bold tracking-tight text-zinc-100 transition-colors group-hover:text-sky-300 sm:text-2xl">
          {project.title}
        </h3>
        <p className="mt-1 text-xs font-medium text-zinc-400">{project.subtitle}</p>
        <p className="mt-4 text-sm leading-relaxed text-zinc-300 sm:text-[0.95rem]">
          {project.description}
        </p>

        {/* Key Features */}
        <div className="mt-5">
          <h4 className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
            Key Features
          </h4>
          <ul
            className={`mt-2.5 grid gap-2 ${
              flagship ? 'sm:grid-cols-2 sm:gap-x-6' : 'grid-cols-1'
            }`}
          >
            {project.features.map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-300"
              >
                <span
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400/75"
                  aria-hidden="true"
                />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Technologies */}
      <div className="mt-6 flex flex-wrap gap-2 border-t border-white/[0.06] pt-5">
        {project.technologies.map((tech) => (
          <span
            key={tech}
            className="rounded-md border border-white/[0.08] bg-zinc-950/70 px-2.5 py-1 font-mono text-xs text-zinc-300"
          >
            {tech}
          </span>
        ))}
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const githubFeatured = PROJECTS.filter((p) => p.featured);
  const additionalProjects = PROJECTS.filter((p) => !p.featured);

  return (
    <section id="projects" className="border-b border-white/[0.06] bg-zinc-950/40 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="04"
          label="Featured Projects"
          title="Selected Software Engineering Work"
          subtitle="Full-stack, backend, information retrieval, and AI applications — highlighting repositories available on GitHub."
        />

        {/* Prominent GitHub-Backed Projects */}
        <div className="grid gap-6 lg:grid-cols-2">
          {githubFeatured.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              flagship={index === 0}
              index={index}
            />
          ))}
        </div>

        {/* Additional Projects */}
        <div className="mt-12">
          <div className="mb-5 flex items-center gap-3">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-400">
              Additional Python &amp; Django Projects
            </span>
            <span className="h-px flex-1 bg-white/[0.06]" aria-hidden="true" />
          </div>
          <div className="grid gap-6 lg:grid-cols-2">
            {additionalProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index + githubFeatured.length}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
