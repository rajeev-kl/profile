import React from 'react';
import OptimizedMotion from '../components/OptimizedMotion';
import { ArrowDown, FileText, Mail } from 'lucide-react';
import { BANNER_TAGLINE } from '../data/skills';
import { SITE } from '../data/site';

const Banner = () => {
  return (
    <section className="relative min-h-[68vh] flex flex-col lg:flex-row items-center gap-10 lg:gap-14 px-5 md:px-10 lg:px-16 py-12 md:py-20 mb-12 rounded-3xl bg-gradient-to-br from-catppuccin-mantle to-catppuccin-crust border border-catppuccin-surface0 overflow-hidden">
      <div className="absolute top-20 left-10 w-72 h-72 bg-catppuccin-mauve/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-catppuccin-blue/10 rounded-full blur-3xl pointer-events-none" />

      <div className="flex-1 z-10">
        <OptimizedMotion
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-catppuccin-mauve font-medium tracking-wider text-sm md:text-base uppercase mb-4">
            {SITE.role} &middot; {SITE.company}
          </p>
        </OptimizedMotion>

        <OptimizedMotion
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight mb-6">
            <span className="stroke-text">Hey, I'm Rajeev.</span>
            <br />
            I build <span className="text-catppuccin-mauve">AI-native</span>
            <br />
            &amp; distributed systems.
          </h1>
        </OptimizedMotion>

        <OptimizedMotion
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <p className="text-catppuccin-subtext0 text-base md:text-lg leading-relaxed max-w-2xl mb-8">
            {BANNER_TAGLINE}
          </p>
        </OptimizedMotion>

        <OptimizedMotion
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-wrap items-center gap-3"
        >
          <a
            href="#experience"
            className="inline-flex items-center gap-2 px-6 py-3 bg-catppuccin-mauve hover:bg-catppuccin-mauve/85 text-catppuccin-base font-semibold rounded-xl transition-colors group"
          >
            Explore my work
            <ArrowDown size={18} className="group-hover:translate-y-0.5 transition-transform" />
          </a>
          <a
            href={SITE.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 bg-catppuccin-surface0 hover:bg-catppuccin-surface1 border border-catppuccin-surface2 rounded-xl text-catppuccin-text font-medium transition-colors"
          >
            <FileText size={18} className="text-catppuccin-mauve" />
            Resume
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-5 py-3 bg-transparent hover:bg-catppuccin-surface0 border border-catppuccin-surface1 rounded-xl text-catppuccin-subtext1 hover:text-catppuccin-text font-medium transition-colors"
          >
            <Mail size={18} className="text-catppuccin-blue" />
            Get in touch
          </a>
        </OptimizedMotion>
      </div>

      <OptimizedMotion
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
        className="w-full max-w-sm lg:w-80 xl:w-96 flex-shrink-0 z-10"
      >
        <div className="rounded-2xl bg-catppuccin-base/90 border border-catppuccin-surface1 shadow-2xl overflow-hidden backdrop-blur-md">
          <div className="flex items-center justify-between px-4 py-3 bg-catppuccin-crust/80 border-b border-catppuccin-surface0">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-catppuccin-red/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-catppuccin-yellow/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-catppuccin-green/80" />
            </div>
            <span className="text-xs font-mono text-catppuccin-overlay2">profile.json</span>
          </div>
          <div className="p-5 font-mono text-xs sm:text-sm space-y-2.5 text-catppuccin-subtext0">
            <div className="flex items-center gap-3 pb-3 mb-3 border-b border-catppuccin-surface0 font-sans">
              <img
                src="/favicon.png"
                alt="prodot logo"
                width={44}
                height={44}
                className="w-11 h-11 rounded-full border border-catppuccin-surface2"
              />
              <div>
                <p className="text-catppuccin-text font-semibold text-sm">{SITE.name}</p>
                <p className="text-catppuccin-overlay2 text-xs">{SITE.location}</p>
              </div>
            </div>
            <p>
              <span className="text-catppuccin-mauve">role</span>
              <span className="text-catppuccin-overlay2">: </span>
              <span className="text-catppuccin-green">"{SITE.role}"</span>
            </p>
            <p>
              <span className="text-catppuccin-mauve">company</span>
              <span className="text-catppuccin-overlay2">: </span>
              <span className="text-catppuccin-green">"{SITE.company}"</span>
            </p>
            <p>
              <span className="text-catppuccin-mauve">experience</span>
              <span className="text-catppuccin-overlay2">: </span>
              <span className="text-catppuccin-peach">"8+ years"</span>
            </p>
            <p>
              <span className="text-catppuccin-mauve">teamLed</span>
              <span className="text-catppuccin-overlay2">: </span>
              <span className="text-catppuccin-peach">10</span>
            </p>
            <p>
              <span className="text-catppuccin-mauve">focus</span>
              <span className="text-catppuccin-overlay2">: [</span>
              <span className="text-catppuccin-sky">"AI Platforms"</span>
              <span className="text-catppuccin-overlay2">, </span>
              <span className="text-catppuccin-sky">"Backend"</span>
              <span className="text-catppuccin-overlay2">, </span>
              <span className="text-catppuccin-sky">"Cloud"</span>
              <span className="text-catppuccin-overlay2">]</span>
            </p>
            <p>
              <span className="text-catppuccin-mauve">coreStack</span>
              <span className="text-catppuccin-overlay2">: [</span>
              <span className="text-catppuccin-yellow">"Python"</span>
              <span className="text-catppuccin-overlay2">, </span>
              <span className="text-catppuccin-yellow">"TS"</span>
              <span className="text-catppuccin-overlay2">, </span>
              <span className="text-catppuccin-yellow">"Java"</span>
              <span className="text-catppuccin-overlay2">]</span>
            </p>
          </div>
        </div>
      </OptimizedMotion>
    </section>
  );
};

export default Banner;
