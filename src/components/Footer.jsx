import React from 'react';
import { ArrowUp } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Footer() {
  const { profile } = portfolioData;

  return (
    <footer className="border-t border-[#E4DACB] dark:border-[#342E28] py-8">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-[#6B6257] dark:text-[#A69C8E]">
        <p>
          © {new Date().getFullYear()} <span className="font-medium text-[#1F1C18] dark:text-[#F5EFE6]">{profile.name}</span>. Crafted with React, Tailwind CSS &amp; Warm Studio clarity.
        </p>
        <a
          href="#top"
          className="inline-flex items-center gap-1.5 font-medium hover:text-[#C85A32] dark:hover:text-[#E07348] transition-colors"
        >
          <span>Back to top</span>
          <ArrowUp className="w-3.5 h-3.5" />
        </a>
      </div>
    </footer>
  );
}
