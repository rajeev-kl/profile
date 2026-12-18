import React, { useState } from 'react';
import SectionHeading from '../components/SectionHeading';
import OptimizedMotion from '../components/OptimizedMotion';
import { EXPERIENCE, CONTRACTS, HIGHLIGHTS } from '../data/experience';
import { Briefcase, ChevronDown, ChevronRight, ChevronUp } from 'lucide-react';

const INITIAL_EXPERIENCE_COUNT = 4;
const INITIAL_CONTRACTS_COUNT = 2;

const ExperienceDetails = ({ highlights, tech }) => (
  <>
    <ul className="space-y-1.5 mb-3">
      {highlights.map((h) => (
        <li key={h} className="flex gap-2 text-catppuccin-subtext0 text-sm">
          <ChevronRight size={14} className="mt-0.5 flex-shrink-0 text-catppuccin-mauve" />
          <span>{h}</span>
        </li>
      ))}
    </ul>
    <div className="flex flex-wrap gap-1.5">
      {tech.map((t) => (
        <span
          key={t}
          className="px-2.5 py-0.5 text-xs rounded-full bg-catppuccin-surface1 text-catppuccin-subtext1"
        >
          {t}
        </span>
      ))}
    </div>
  </>
);

const ExperienceCard = ({ exp, index, isLast }) => (
  <OptimizedMotion
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.45, delay: Math.min(index * 0.06, 0.3) }}
  >
    <div
      className={`group relative pl-8 border-l-2 border-catppuccin-surface2 hover:border-catppuccin-mauve/50 transition-colors ${
        isLast ? 'pb-0' : 'pb-8'
      }`}
    >
      <div className="absolute -left-3 top-0 w-6 h-6 rounded-full bg-catppuccin-base border-2 border-catppuccin-mauve flex items-center justify-center">
        <div className="w-2 h-2 rounded-full bg-catppuccin-mauve" />
      </div>

      <div className="glass rounded-xl p-5 md:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-2">
          <h3 className="text-catppuccin-text font-semibold text-lg">
            {exp.role}
          </h3>
          <span className="text-catppuccin-overlay2 text-sm">{exp.period}</span>
        </div>
        <p className="text-catppuccin-mauve font-medium text-sm mb-3">
          {exp.company}
        </p>
        {exp.description && (
          <p className="text-catppuccin-subtext0 text-sm mb-3 italic">
            {exp.description}
          </p>
        )}
        {exp.projects ? (
          <div>
            {exp.projects.map((project, idx) => (
              <div
                key={project.name}
                className={idx > 0 ? 'border-t border-catppuccin-surface2 pt-5 mt-5' : 'pt-1'}
              >
                <div className="flex items-center gap-2 mb-1">
                  {project.label && (
                    <span className="px-2 py-0.5 text-[11px] font-medium uppercase tracking-wider rounded bg-catppuccin-mauve/15 text-catppuccin-mauve border border-catppuccin-mauve/30">
                      {project.label}
                    </span>
                  )}
                  <h4 className="text-catppuccin-text font-semibold text-base">
                    {project.name}
                  </h4>
                </div>
                {project.description && (
                  <p className="text-catppuccin-subtext0 text-sm mb-3 italic">
                    {project.description}
                  </p>
                )}
                <ExperienceDetails highlights={project.highlights} tech={project.tech} />
              </div>
            ))}
          </div>
        ) : (
          <ExperienceDetails highlights={exp.highlights} tech={exp.tech} />
        )}
      </div>
    </div>
  </OptimizedMotion>
);

const ToggleButton = ({ expanded, onClick, hiddenCount, label }) => (
  <button
    type="button"
    onClick={onClick}
    className="mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-catppuccin-surface0 hover:bg-catppuccin-surface1 border border-catppuccin-surface1 hover:border-catppuccin-mauve/40 text-catppuccin-subtext1 hover:text-catppuccin-text text-sm font-medium transition-colors"
  >
    {expanded ? (
      <>
        <ChevronUp size={16} className="text-catppuccin-mauve" />
        Show fewer {label}
      </>
    ) : (
      <>
        <ChevronDown size={16} className="text-catppuccin-mauve" />
        Show {hiddenCount} earlier {label}
      </>
    )}
  </button>
);

const Experience = () => {
  const [showAllExp, setShowAllExp] = useState(false);
  const [showAllContracts, setShowAllContracts] = useState(false);

  const visibleExp = showAllExp
    ? EXPERIENCE
    : EXPERIENCE.slice(0, INITIAL_EXPERIENCE_COUNT);
  const visibleContracts = showAllContracts
    ? CONTRACTS
    : CONTRACTS.slice(0, INITIAL_CONTRACTS_COUNT);

  return (
    <section id="experience" className="scroll-mt-20 py-12 md:py-20 px-4 md:px-8 lg:px-16">
      <div className="max-w-4xl mx-auto">
        <SectionHeading accent="SERIOUS ABOUT ENGINEERING?" title="MY EXPERIENCE" className="mb-8" />

        <OptimizedMotion
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="glass rounded-xl p-5 md:p-6 mb-10">
            <div className="flex items-center gap-2 mb-3">
              <Briefcase size={18} className="text-catppuccin-mauve" />
              <span className="text-catppuccin-text font-semibold">Key Highlights</span>
            </div>
            <ul className="space-y-2">
              {HIGHLIGHTS.map((h) => (
                <li key={h} className="flex gap-2 text-catppuccin-subtext0 text-sm">
                  <ChevronRight size={14} className="mt-0.5 flex-shrink-0 text-catppuccin-mauve" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>
        </OptimizedMotion>

        <OptimizedMotion
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-catppuccin-text font-semibold text-xl mb-6 flex items-center gap-2">
            <Briefcase size={20} className="text-catppuccin-mauve" />
            Employment
          </h3>
        </OptimizedMotion>

        <div className="mb-12">
          {visibleExp.map((exp, i) => (
            <ExperienceCard
              key={`${exp.company}-${exp.period}`}
              exp={exp}
              index={i}
              isLast={i === visibleExp.length - 1}
            />
          ))}
          {EXPERIENCE.length > INITIAL_EXPERIENCE_COUNT && (
            <div className="pl-8">
              <ToggleButton
                expanded={showAllExp}
                onClick={() => setShowAllExp((v) => !v)}
                hiddenCount={EXPERIENCE.length - INITIAL_EXPERIENCE_COUNT}
                label="roles"
              />
            </div>
          )}
        </div>

        <OptimizedMotion
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-catppuccin-text font-semibold text-xl mb-6 flex items-center gap-2">
            <Briefcase size={20} className="text-catppuccin-mauve" />
            Contracts &amp; Freelance Work
          </h3>
        </OptimizedMotion>

        <div>
          {visibleContracts.map((exp, i) => (
            <ExperienceCard
              key={`${exp.company}-${exp.period}`}
              exp={exp}
              index={i}
              isLast={i === visibleContracts.length - 1}
            />
          ))}
          {CONTRACTS.length > INITIAL_CONTRACTS_COUNT && (
            <div className="pl-8">
              <ToggleButton
                expanded={showAllContracts}
                onClick={() => setShowAllContracts((v) => !v)}
                hiddenCount={CONTRACTS.length - INITIAL_CONTRACTS_COUNT}
                label="contracts"
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Experience;
