import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Code2, Server, Layout, BrainCircuit, Database, Wrench } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import SpotlightCard from './SpotlightCard';
import SkillLogo from './SkillLogo';

const categoryIcons = {
  languages: Code2,
  backend: Server,
  frontend: Layout,
  aiml: BrainCircuit,
  databases: Database,
  tools: Wrench,
};

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const { skillCategories } = portfolioData;

  const visibleCategories =
    selectedCategory === 'all'
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === selectedCategory);

  return (
    <section
      id="skills"
      className="py-20 sm:py-24 border-t border-[#E4DACB]/80 dark:border-[#342E28]/80 bg-[#F2ECE1]/40 dark:bg-[#201D1A]/35"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="space-y-3">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#C85A32] dark:text-[#E07348]">
              02 · Technical Toolkit
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1F1C18] dark:text-[#F5EFE6]">
              Skills &amp; Technologies
            </h2>
            <p className="text-base text-[#6B6257] dark:text-[#A69C8E] max-w-xl">
              A full-stack foundation spanning Python APIs, modern React interfaces, relational
              databases, and applied machine learning.
            </p>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap gap-2 mb-8">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
              selectedCategory === 'all'
                ? 'bg-[#C85A32] dark:bg-[#E07348] text-[#FAF7F2] dark:text-[#161412]'
                : 'bg-[#FAF7F2] dark:bg-[#161412] text-[#6B6257] dark:text-[#A69C8E] border border-[#E4DACB] dark:border-[#342E28] hover:border-[#C85A32] dark:hover:border-[#E07348]'
            }`}
          >
            All Categories
          </button>
          {skillCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-[#C85A32] dark:bg-[#E07348] text-[#FAF7F2] dark:text-[#161412]'
                  : 'bg-[#FAF7F2] dark:bg-[#161412] text-[#6B6257] dark:text-[#A69C8E] border border-[#E4DACB] dark:border-[#342E28] hover:border-[#C85A32] dark:hover:border-[#E07348]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {visibleCategories.map((category, idx) => {
            const Icon = categoryIcons[category.id] || Code2;
            return (
              <motion.div
                key={category.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
              >
                <SpotlightCard className="h-full rounded-3xl bg-[#FAF7F2] dark:bg-[#161412] border border-[#E4DACB] dark:border-[#342E28] p-6 hover:border-[#C85A32]/60 dark:hover:border-[#E07348]/60 transition-colors">
                  <div className="h-full flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 rounded-xl bg-[#F2ECE1] dark:bg-[#201D1A] border border-[#E4DACB] dark:border-[#342E28] flex items-center justify-center text-[#C85A32] dark:text-[#E07348]">
                          <Icon className="w-5 h-5" />
                        </div>
                        <h3 className="font-serif text-xl font-medium text-[#1F1C18] dark:text-[#F5EFE6]">
                          {category.label}
                        </h3>
                      </div>
                      <p className="text-xs sm:text-sm text-[#6B6257] dark:text-[#A69C8E] mb-5 leading-relaxed">
                        {category.description}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2.5">
                      {category.items.map((skill) => (
                        <span
                          key={skill}
                          className="inline-flex items-center gap-2 font-mono text-xs px-3 py-2 rounded-xl bg-[#F2ECE1] dark:bg-[#201D1A] text-[#1F1C18] dark:text-[#F5EFE6] border border-[#E4DACB]/90 dark:border-[#342E28] hover:border-[#C85A32]/70 dark:hover:border-[#E07348]/70 transition-colors"
                        >
                          <SkillLogo name={skill} className="w-4 h-4 shrink-0" />
                          <span>{skill}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
