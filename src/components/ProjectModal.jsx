import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Github, ArrowUpRight, CheckCircle2 } from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#161412]/70 backdrop-blur-xs"
          />

          {/* Modal Panel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2 }}
            className="relative w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-3xl bg-[#FAF7F2] dark:bg-[#161412] border border-[#E4DACB] dark:border-[#342E28] p-6 sm:p-8 shadow-2xl z-10"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#E4DACB] dark:border-[#342E28]">
              <div>
                <span className="font-mono text-xs uppercase tracking-wider text-[#C85A32] dark:text-[#E07348] font-semibold">
                  {project.category} · Case Study
                </span>
                <h3
                  id="project-modal-title"
                  className="mt-1 font-serif text-2xl sm:text-3xl font-medium text-[#1F1C18] dark:text-[#F5EFE6]"
                >
                  {project.title}
                </h3>
                <p className="text-sm text-[#6B6257] dark:text-[#A69C8E] mt-0.5">
                  {project.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="w-9 h-9 rounded-full flex items-center justify-center bg-[#F2ECE1] dark:bg-[#201D1A] border border-[#E4DACB] dark:border-[#342E28] text-[#1F1C18] dark:text-[#F5EFE6] hover:border-[#C85A32] dark:hover:border-[#E07348] cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="py-6 space-y-6">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="rounded-2xl bg-[#F2ECE1]/80 dark:bg-[#201D1A] border border-[#E4DACB] dark:border-[#342E28] p-4">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#C85A32] dark:text-[#E07348] font-semibold mb-1.5">
                    Problem Solved
                  </p>
                  <p className="text-sm text-[#1F1C18] dark:text-[#F5EFE6] leading-relaxed">
                    {project.caseStudy.problem}
                  </p>
                </div>
                <div className="rounded-2xl bg-[#F2ECE1]/80 dark:bg-[#201D1A] border border-[#E4DACB] dark:border-[#342E28] p-4">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#3D6B58] dark:text-[#7CC0A3] font-semibold mb-1.5">
                    Solution Architecture
                  </p>
                  <p className="text-sm text-[#1F1C18] dark:text-[#F5EFE6] leading-relaxed">
                    {project.caseStudy.solution}
                  </p>
                </div>
              </div>

              {/* Technical Highlights */}
              <div>
                <h4 className="font-serif text-lg font-medium text-[#1F1C18] dark:text-[#F5EFE6] mb-3">
                  Key Engineering Highlights
                </h4>
                <div className="space-y-3">
                  {project.caseStudy.highlights.map((item) => (
                    <div
                      key={item.title}
                      className="flex items-start gap-3 rounded-2xl bg-[#F2ECE1]/50 dark:bg-[#201D1A]/70 border border-[#E4DACB]/80 dark:border-[#342E28] p-4"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#C85A32] dark:text-[#E07348] shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm font-semibold text-[#1F1C18] dark:text-[#F5EFE6]">
                          {item.title}
                        </p>
                        <p className="text-sm text-[#6B6257] dark:text-[#A69C8E] mt-1 leading-relaxed">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tech Stack */}
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-[#6B6257] dark:text-[#A69C8E] mb-2.5">
                  Technologies Used
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-xs px-3 py-1.5 rounded-lg bg-[#F2ECE1] dark:bg-[#201D1A] text-[#1F1C18] dark:text-[#F5EFE6] border border-[#E4DACB] dark:border-[#342E28]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer Links */}
            <div className="pt-5 border-t border-[#E4DACB] dark:border-[#342E28] flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold bg-[#1F1C18] dark:bg-[#F5EFE6] text-[#FAF7F2] dark:text-[#161412] hover:opacity-90 transition-opacity"
                  >
                    <Github className="w-4 h-4" />
                    <span>View on GitHub</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold bg-[#C85A32] dark:bg-[#E07348] text-[#FAF7F2] dark:text-[#161412]"
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-sm font-medium text-[#6B6257] dark:text-[#A69C8E] hover:text-[#1F1C18] dark:hover:text-[#F5EFE6] cursor-pointer"
              >
                Close
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
