import React, { useState } from 'react';
import OptimizedMotion from '../components/OptimizedMotion';
import { Check, Copy, Mail, MapPin } from 'lucide-react';
import { SITE } from '../data/site';

const GetInTouch = () => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(SITE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback: let the user copy via the visible email text / mailto link
    }
  };

  return (
    <section id="contact" className="scroll-mt-20 py-12 md:py-20 px-4 md:px-8 lg:px-16">
      <OptimizedMotion
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
      >
        <div className="relative rounded-3xl glass overflow-hidden text-center px-6 md:px-16 py-12 md:py-20">
          <div className="absolute top-10 left-10 w-48 h-48 bg-catppuccin-mauve/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-10 right-10 w-64 h-64 bg-catppuccin-blue/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 bg-catppuccin-green/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10">
            <p className="text-catppuccin-mauve font-medium tracking-wider text-sm md:text-base uppercase mb-4">
              WHAT'S NEXT?
            </p>
            <h2 className="text-catppuccin-text font-bold text-3xl md:text-5xl mb-6">
              GET IN TOUCH
            </h2>
            <p className="text-catppuccin-subtext0 text-base md:text-lg leading-relaxed max-w-2xl mx-auto mb-6">
              Always happy to connect about system architecture, agentic engineering
              workflows, advisory work, or interesting backend problems. Drop a note
              and I'll get back to you.
            </p>
            <p className="inline-flex items-center gap-1.5 text-catppuccin-overlay2 text-sm mb-8">
              <MapPin size={15} className="text-catppuccin-mauve" />
              {SITE.location}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <a
                href={`mailto:${SITE.email}`}
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-catppuccin-mauve hover:bg-catppuccin-mauve/85 text-catppuccin-base font-bold rounded-xl transition-colors text-base"
              >
                <Mail size={18} />
                Say Hello!
              </a>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-2 px-5 py-3.5 bg-catppuccin-surface0 hover:bg-catppuccin-surface1 border border-catppuccin-surface2 text-catppuccin-text font-medium rounded-xl transition-colors text-sm sm:text-base"
              >
                {copied ? (
                  <>
                    <Check size={18} className="text-catppuccin-green" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy size={18} className="text-catppuccin-mauve" />
                    {SITE.email}
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </OptimizedMotion>
    </section>
  );
};

export default GetInTouch;
