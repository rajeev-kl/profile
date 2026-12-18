import React, { useState } from 'react';
import { FileText, Menu, X } from 'lucide-react';
import { SITE } from '../data/site';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-3 z-50 mb-6">
      <nav
        aria-label="Primary"
        className="glass rounded-2xl px-4 md:px-6 py-3 flex items-center justify-between"
      >
        <a
          href="#"
          className="flex items-center gap-2.5 text-catppuccin-text font-semibold tracking-tight hover:text-catppuccin-mauve transition-colors"
        >
          <img
            src="/favicon.png"
            alt=""
            width={24}
            height={24}
            className="w-6 h-6 rounded-full"
          />
          <span>{SITE.name}</span>
        </a>

        <div className="hidden md:flex items-center gap-6">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-catppuccin-subtext0 hover:text-catppuccin-text transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href={SITE.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-catppuccin-mauve/15 border border-catppuccin-mauve/40 text-catppuccin-mauve hover:bg-catppuccin-mauve hover:text-catppuccin-base text-sm font-medium transition-colors"
          >
            <FileText size={15} />
            Resume
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          className="md:hidden p-2 rounded-lg text-catppuccin-subtext0 hover:text-catppuccin-text hover:bg-catppuccin-surface0 transition-colors"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {open && (
        <div className="md:hidden mt-2 glass rounded-2xl p-4 flex flex-col gap-2">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="px-3 py-2 rounded-lg text-catppuccin-subtext0 hover:text-catppuccin-text hover:bg-catppuccin-surface0 transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href={SITE.resume}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="mt-1 inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-catppuccin-mauve text-catppuccin-base font-medium text-sm"
          >
            <FileText size={15} />
            Resume
          </a>
        </div>
      )}
    </header>
  );
};

export default Navbar;
