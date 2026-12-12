import React, { useState, useEffect } from 'react';
import { Sun, Moon, FileText, Menu, X } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ isDark, onToggleTheme, onOpenResume }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#FAF7F2]/85 dark:bg-[#161412]/85 backdrop-blur-md border-b border-[#E4DACB] dark:border-[#342E28] shadow-xs'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
        {/* Brand Monogram */}
        <a
          href="#top"
          className="flex items-center gap-2.5 group focus:outline-none"
          aria-label="Ranjith E J Home"
        >
          <span className="w-9 h-9 rounded-xl bg-[#C85A32] dark:bg-[#E07348] text-[#FAF7F2] dark:text-[#161412] font-serif font-semibold text-base flex items-center justify-center transition-transform duration-200 group-hover:-rotate-3">
            R
          </span>
          <div className="leading-tight">
            <span className="font-serif font-medium text-lg tracking-tight text-[#1F1C18] dark:text-[#F5EFE6]">
              {portfolioData.profile.name}
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Main navigation">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#6B6257] dark:text-[#A69C8E] hover:text-[#C85A32] dark:hover:text-[#E07348] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenResume}
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold tracking-wide bg-[#F2ECE1] dark:bg-[#201D1A] text-[#1F1C18] dark:text-[#F5EFE6] border border-[#E4DACB] dark:border-[#342E28] hover:border-[#C85A32] dark:hover:border-[#E07348] hover:text-[#C85A32] dark:hover:text-[#E07348] transition-colors cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Resume / CV</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="w-9 h-9 rounded-full flex items-center justify-center bg-[#F2ECE1] dark:bg-[#201D1A] border border-[#E4DACB] dark:border-[#342E28] text-[#1F1C18] dark:text-[#F5EFE6] hover:border-[#C85A32] dark:hover:border-[#E07348] transition-colors cursor-pointer"
          >
            {isDark ? <Sun className="w-4 h-4 text-[#E07348]" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
            className="md:hidden w-9 h-9 rounded-full flex items-center justify-center bg-[#F2ECE1] dark:bg-[#201D1A] border border-[#E4DACB] dark:border-[#342E28] text-[#1F1C18] dark:text-[#F5EFE6] cursor-pointer"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-[#FAF7F2] dark:bg-[#161412] border-b border-[#E4DACB] dark:border-[#342E28] px-5 py-4 space-y-3">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block py-1.5 text-base font-medium text-[#1F1C18] dark:text-[#F5EFE6] hover:text-[#C85A32] dark:hover:text-[#E07348]"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenResume();
            }}
            className="w-full mt-2 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-[#C85A32] dark:bg-[#E07348] text-[#FAF7F2] dark:text-[#161412]"
          >
            <FileText className="w-4 h-4" />
            <span>View / Download Resume</span>
          </button>
        </div>
      )}
    </header>
  );
}
