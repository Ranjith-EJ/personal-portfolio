import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Printer } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import ResumeDocument from './ResumeDocument';

export default function ResumeModal({ isOpen, onClose }) {
  const { profile } = portfolioData;

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  const handlePrint = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 print:hidden"
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#161412]/70 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2 }}
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#FAF7F2] dark:bg-[#161412] border border-[#E4DACB] dark:border-[#342E28] shadow-2xl z-10"
          >
            {/* Top Bar */}
            <div className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-3 px-6 py-4 bg-[#FAF7F2]/95 dark:bg-[#161412]/95 backdrop-blur-md border-b border-[#E4DACB] dark:border-[#342E28]">
              <div>
                <h3
                  id="resume-modal-title"
                  className="font-serif text-xl font-medium text-[#1F1C18] dark:text-[#F5EFE6]"
                >
                  Curriculum Vitae — {profile.name}
                </h3>
                <p className="text-xs text-[#6B6257] dark:text-[#A69C8E]">
                  1-page A4 format — choose &quot;Save as PDF&quot; in the print dialog
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrint}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold bg-[#C85A32] dark:bg-[#E07348] text-[#FAF7F2] dark:text-[#161412] hover:opacity-90 transition-opacity cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Save as PDF / Print</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume preview"
                  className="w-9 h-9 rounded-full flex items-center justify-center bg-[#F2ECE1] dark:bg-[#201D1A] border border-[#E4DACB] dark:border-[#342E28] text-[#1F1C18] dark:text-[#F5EFE6] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Clean 1-Page Sheet Preview */}
            <div className="p-4 sm:p-8 bg-[#E9E2D6] dark:bg-[#110F0D]">
              <div className="rounded-xl overflow-hidden shadow-md border border-[#E4DACB] dark:border-[#342E28]">
                <ResumeDocument />
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
