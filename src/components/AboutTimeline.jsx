import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award, CheckCircle2 } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import SpotlightCard from './SpotlightCard';

export default function AboutTimeline() {
  const [activeTab, setActiveTab] = useState('education');
  const { profile, education, certifications } = portfolioData;

  return (
    <section
      id="about"
      className="py-20 sm:py-24 border-t border-[#E4DACB]/80 dark:border-[#342E28]/80"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Left Story Column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5 space-y-5"
          >
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#C85A32] dark:text-[#E07348]">
              01 · About &amp; Background
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1F1C18] dark:text-[#F5EFE6] leading-tight">
              Crafting clean software with curiosity &amp; purpose.
            </h2>
            <p className="text-base text-[#6B6257] dark:text-[#A69C8E] leading-relaxed">
              {profile.summary}
            </p>
            <p className="text-base text-[#6B6257] dark:text-[#A69C8E] leading-relaxed">
              Whether it&apos;s engineering an ARIMA forecasting engine for perishable supply chains
              or building an AI placement readiness platform for students, I enjoy taking ideas
              from database schema to responsive UI.
            </p>

            <div className="pt-2 space-y-2.5">
              {[
                'End-to-end ownership from REST APIs to React UI',
                'Strong foundation in Python, SQL & Applied ML',
                'Eager to collaborate, write clean code & ship fast',
              ].map((point) => (
                <div
                  key={point}
                  className="flex items-center gap-2.5 text-sm font-medium text-[#1F1C18] dark:text-[#F5EFE6]"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#3D6B58] dark:text-[#7CC0A3] shrink-0" />
                  <span>{point}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Tabbed Timeline */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="lg:col-span-7"
          >
            {/* Tabs */}
            <div className="inline-flex p-1 rounded-full bg-[#F2ECE1] dark:bg-[#201D1A] border border-[#E4DACB] dark:border-[#342E28] mb-7">
              <button
                type="button"
                onClick={() => setActiveTab('education')}
                className={`inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm font-semibold transition-all cursor-pointer ${
                  activeTab === 'education'
                    ? 'bg-[#1F1C18] dark:bg-[#F5EFE6] text-[#FAF7F2] dark:text-[#161412] shadow-xs'
                    : 'text-[#6B6257] dark:text-[#A69C8E] hover:text-[#1F1C18] dark:hover:text-[#F5EFE6]'
                }`}
              >
                <GraduationCap className="w-4 h-4" />
                <span>Education</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('certifications')}
                className={`inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm font-semibold transition-all cursor-pointer ${
                  activeTab === 'certifications'
                    ? 'bg-[#1F1C18] dark:bg-[#F5EFE6] text-[#FAF7F2] dark:text-[#161412] shadow-xs'
                    : 'text-[#6B6257] dark:text-[#A69C8E] hover:text-[#1F1C18] dark:hover:text-[#F5EFE6]'
                }`}
              >
                <Award className="w-4 h-4" />
                <span>Certifications ({certifications.length})</span>
              </button>
            </div>

            {/* Tab Content */}
            {activeTab === 'education' ? (
              <div className="relative pl-6 border-l-2 border-[#E4DACB] dark:border-[#342E28] space-y-6">
                {education.map((edu) => (
                  <div
                    key={edu.degree}
                    className="relative rounded-2xl bg-[#F2ECE1]/70 dark:bg-[#201D1A] border border-[#E4DACB] dark:border-[#342E28] p-5 sm:p-6"
                  >
                    <span className="absolute -left-[31px] top-6 w-3.5 h-3.5 rounded-full bg-[#C85A32] dark:bg-[#E07348] ring-4 ring-[#FAF7F2] dark:ring-[#161412]" />
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <span className="font-mono text-xs px-2.5 py-1 rounded-full bg-[#FAF7F2] dark:bg-[#161412] border border-[#E4DACB] dark:border-[#342E28] text-[#6B6257] dark:text-[#A69C8E]">
                        {edu.period}
                      </span>
                      <span className="font-mono text-xs font-semibold text-[#3D6B58] dark:text-[#7CC0A3]">
                        {edu.score}
                      </span>
                    </div>
                    <h3 className="font-serif text-xl font-medium text-[#1F1C18] dark:text-[#F5EFE6]">
                      {edu.degree}
                    </h3>
                    <p className="text-sm font-medium text-[#C85A32] dark:text-[#E07348] mt-0.5">
                      {edu.institution}
                    </p>
                    <p className="text-sm text-[#6B6257] dark:text-[#A69C8E] mt-2.5 leading-relaxed">
                      {edu.description}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 gap-4">
                {certifications.map((cert) => (
                  <SpotlightCard
                    key={cert.title}
                    className="rounded-2xl bg-[#F2ECE1]/70 dark:bg-[#201D1A] border border-[#E4DACB] dark:border-[#342E28] p-5 hover:border-[#C85A32]/60 dark:hover:border-[#E07348]/60 transition-colors"
                  >
                    <div className="flex flex-col justify-between h-full">
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <span className="font-mono text-[11px] uppercase tracking-wider text-[#C85A32] dark:text-[#E07348] font-medium">
                            {cert.year}
                          </span>
                          <Award className="w-4 h-4 text-[#C85A32] dark:text-[#E07348]" />
                        </div>
                        <h3 className="font-serif text-lg font-medium text-[#1F1C18] dark:text-[#F5EFE6] leading-snug">
                          {cert.title}
                        </h3>
                        <p className="text-xs font-medium text-[#3D6B58] dark:text-[#7CC0A3] mt-1">
                          {cert.issuer}
                        </p>
                        <p className="text-xs sm:text-sm text-[#6B6257] dark:text-[#A69C8E] mt-2.5 leading-relaxed">
                          {cert.detail}
                        </p>
                      </div>
                    </div>
                  </SpotlightCard>
                ))}
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
