import React from 'react';
import SectionHeading from '../components/SectionHeading';
import OptimizedMotion from '../components/OptimizedMotion';
import { SKILL_GROUPS, OVERVIEW } from '../data/skills';

const AboutMe = () => {
  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.06, ease: 'easeInOut' },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.45 } },
  };

  return (
    <section id="about" className="scroll-mt-20 py-12 md:py-20 px-4 md:px-8 lg:px-16">
      <SectionHeading accent="WANT TO KNOW MORE?" title="ABOUT ME" className="mb-8" />

      <OptimizedMotion
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="text-catppuccin-subtext0 text-base md:text-lg leading-relaxed max-w-4xl mb-8 whitespace-pre-line">
          {OVERVIEW}
        </div>
      </OptimizedMotion>

      <OptimizedMotion
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <p className="text-catppuccin-subtext0 text-base md:text-lg mb-6">
          Tools and platforms I lean on most in day-to-day delivery:
        </p>
      </OptimizedMotion>

      <OptimizedMotion
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
      >
        {SKILL_GROUPS.map((group) => (
          <OptimizedMotion key={group.category} variants={item} className="h-full">
            <div className="h-full rounded-2xl bg-catppuccin-surface0 border border-catppuccin-surface1 hover:border-catppuccin-mauve/30 transition-colors p-5">
              <h3 className="text-catppuccin-mauve text-xs font-semibold uppercase tracking-wider mb-3">
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="px-2.5 py-1 text-xs sm:text-sm rounded-lg bg-catppuccin-mantle text-catppuccin-text border border-catppuccin-surface1"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </OptimizedMotion>
        ))}
      </OptimizedMotion>
    </section>
  );
};

export default AboutMe;
