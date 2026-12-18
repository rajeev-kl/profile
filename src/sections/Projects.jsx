import React from 'react';
import SectionHeading from '../components/SectionHeading';
import OptimizedMotion from '../components/OptimizedMotion';
import { PROJECTS } from '../data/projects';
import { SITE } from '../data/site';
import { ChevronRight, ExternalLink, Github } from 'lucide-react';

const ProjectCard = ({ project, index }) => (
  <OptimizedMotion
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.1 }}
    transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.3) }}
    className="h-full"
  >
    <div className="card h-full flex flex-col">
      <div className="flex items-start justify-between gap-2 mb-3">
        <div>
          <h3 className="text-catppuccin-text font-bold text-lg">{project.title}</h3>
          <p className="text-catppuccin-overlay2 text-xs uppercase tracking-wider">
            {project.period}
          </p>
        </div>
        {(project.repo || project.demo) && (
          <div className="flex items-center gap-2 flex-shrink-0">
            {project.repo && (
              <a
                href={project.repo}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} source code on GitHub`}
                className="p-1.5 rounded-lg text-catppuccin-subtext0 hover:text-catppuccin-mauve hover:bg-catppuccin-surface1 transition-colors"
              >
                <Github size={16} />
              </a>
            )}
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} live demo`}
                className="p-1.5 rounded-lg text-catppuccin-subtext0 hover:text-catppuccin-mauve hover:bg-catppuccin-surface1 transition-colors"
              >
                <ExternalLink size={16} />
              </a>
            )}
          </div>
        )}
      </div>

      <p className="text-catppuccin-subtext0 text-sm mb-4">{project.summary}</p>

      <ul className="space-y-1.5 mb-4 flex-1">
        {project.highlights.map((h) => (
          <li key={h} className="flex gap-2 text-catppuccin-subtext0 text-xs leading-relaxed">
            <ChevronRight size={12} className="mt-0.5 flex-shrink-0 text-catppuccin-mauve" />
            <span>{h}</span>
          </li>
        ))}
      </ul>

      <div className="flex flex-wrap gap-1.5 mt-auto pt-3 border-t border-catppuccin-surface1">
        {project.tech.map((t) => (
          <span
            key={t}
            className="px-2 py-0.5 text-xs rounded-full bg-catppuccin-surface1 text-catppuccin-subtext1"
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  </OptimizedMotion>
);

const Projects = () => {
  return (
    <section id="projects" className="scroll-mt-20 py-12 md:py-20 px-4 md:px-8 lg:px-16">
      <SectionHeading accent="SIDE BUILDS & TOOLING" title="PROJECTS" className="mb-6" />

      <OptimizedMotion
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <p className="text-catppuccin-subtext0 text-base md:text-lg leading-relaxed mb-10 max-w-3xl">
          Selected personal projects, developer tools, and infrastructure automation
          built to explore systems programming, developer ergonomics, and self-hosted
          operations.
        </p>
      </OptimizedMotion>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {PROJECTS.map((project, i) => (
          <ProjectCard key={project.title} project={project} index={i} />
        ))}
      </div>

      <div className="mt-8 text-center">
        <a
          href={`${SITE.github}?tab=repositories`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-catppuccin-surface0 hover:bg-catppuccin-surface1 border border-catppuccin-surface1 hover:border-catppuccin-mauve/40 text-catppuccin-text text-sm font-medium transition-colors"
        >
          <Github size={16} className="text-catppuccin-mauve" />
          Browse repositories on GitHub
        </a>
      </div>
    </section>
  );
};

export default Projects;
