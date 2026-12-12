import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Github, Layers, TrendingUp, Cpu } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import SpotlightCard from './SpotlightCard';

const bakeryForecastDays = [
  { day: 'Mon', val: 62, acc: '94%' },
  { day: 'Tue', val: 58, acc: '95%' },
  { day: 'Wed', val: 68, acc: '92%' },
  { day: 'Thu', val: 75, acc: '93%' },
  { day: 'Fri', val: 88, acc: '91%' },
  { day: 'Sat', val: 112, acc: '94%' },
  { day: 'Sun', val: 120, acc: '95%' },
];

const careerTracks = [
  { name: 'Full-Stack Dev', ats: '92%', prob: '88%' },
  { name: 'Backend / API', ats: '90%', prob: '85%' },
  { name: 'Data / ML Eng', ats: '87%', prob: '82%' },
];

function ProjectVisualPreview({ project }) {
  const [hoveredDay, setHoveredDay] = useState(5);
  const [selectedTrack, setSelectedTrack] = useState(0);

  if (project.id === 'bakeryflow') {
    const active = bakeryForecastDays[hoveredDay];
    return (
      <div className="relative rounded-2xl bg-[#1F1C18] dark:bg-[#12100E] p-5 flex flex-col justify-between border border-[#342E28] space-y-4">
        <div className="flex items-center justify-between text-xs font-mono text-[#A69C8E]">
          <span className="inline-flex items-center gap-1.5 text-[#E07348]">
            <TrendingUp className="w-3.5 h-3.5" />
            ARIMA(3,1,1) · Hover 7-Day Forecast
          </span>
          <span className="px-2 py-0.5 rounded bg-[#E07348]/15 text-[#E07348]">&lt;45 ms</span>
        </div>

        {/* Interactive 7-day bar forecast */}
        <div className="flex items-end justify-between gap-2 h-24 pt-2">
          {bakeryForecastDays.map((item, idx) => {
            const isSelected = idx === hoveredDay;
            return (
              <button
                key={item.day}
                type="button"
                onMouseEnter={() => setHoveredDay(idx)}
                onClick={() => setHoveredDay(idx)}
                className="flex-1 flex flex-col items-center gap-1.5 group cursor-pointer focus:outline-none"
              >
                <div className="w-full h-16 flex items-end justify-center">
                  <div
                    className={`w-full max-w-[26px] rounded-t-md transition-all duration-200 ${
                      isSelected
                        ? 'bg-[#E07348]'
                        : 'bg-[#3B342E] group-hover:bg-[#E07348]/60'
                    }`}
                    style={{ height: `${Math.round((item.val / 120) * 100)}%` }}
                  />
                </div>
                <span
                  className={`font-mono text-[10px] ${
                    isSelected ? 'text-[#FAF7F2] font-semibold' : 'text-[#A69C8E]'
                  }`}
                >
                  {item.day}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center justify-between text-[11px] font-mono text-[#F5EFE6]/85 pt-2 border-t border-[#342E28]">
          <span>
            {active.day}: <strong className="text-[#E07348]">{active.val} units</strong> ({active.acc} acc)
          </span>
          <span>11% MAPE · Voice-to-Cart</span>
        </div>
      </div>
    );
  }

  const track = careerTracks[selectedTrack];
  return (
    <div className="relative rounded-2xl bg-[#1F1C18] dark:bg-[#12100E] p-5 flex flex-col justify-between border border-[#342E28] space-y-4">
      <div className="flex items-center justify-between text-xs font-mono text-[#A69C8E]">
        <span className="inline-flex items-center gap-1.5 text-[#7CC0A3]">
          <Cpu className="w-3.5 h-3.5" />
          ML Track Simulator
        </span>
        <span className="px-2 py-0.5 rounded bg-[#7CC0A3]/15 text-[#7CC0A3]">85% Accuracy</span>
      </div>

      {/* Interactive Career Track Selector */}
      <div className="flex gap-1.5">
        {careerTracks.map((t, idx) => (
          <button
            key={t.name}
            type="button"
            onClick={() => setSelectedTrack(idx)}
            className={`flex-1 py-1.5 px-2 rounded-lg font-mono text-[10px] transition-colors cursor-pointer ${
              selectedTrack === idx
                ? 'bg-[#7CC0A3] text-[#161412] font-semibold'
                : 'bg-[#2A2521] text-[#A69C8E] hover:text-[#F5EFE6]'
            }`}
          >
            {t.name}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-2.5">
        <div className="rounded-xl bg-[#2A2521] p-2.5 border border-[#3B342E]">
          <p className="text-[10px] font-mono text-[#A69C8E]">ATS Score</p>
          <p className="text-lg font-serif text-[#F5EFE6] mt-0.5">{track.ats}</p>
        </div>
        <div className="rounded-xl bg-[#2A2521] p-2.5 border border-[#3B342E]">
          <p className="text-[10px] font-mono text-[#A69C8E]">Fit Prob.</p>
          <p className="text-lg font-serif text-[#7CC0A3] mt-0.5">{track.prob}</p>
        </div>
        <div className="rounded-xl bg-[#2A2521] p-2.5 border border-[#3B342E]">
          <p className="text-[10px] font-mono text-[#A69C8E]">Tracks</p>
          <p className="text-lg font-serif text-[#F5EFE6] mt-0.5">25+</p>
        </div>
      </div>

      <div className="flex items-center justify-between text-[11px] font-mono text-[#F5EFE6]/85 pt-2 border-t border-[#342E28]">
        <span>Random Forest + TF-IDF</span>
        <span>Flask Timed DSA Portal</span>
      </div>
    </div>
  );
}

export default function Projects({ onSelectProject }) {
  const [filter, setFilter] = useState('All');
  const { projects, profile } = portfolioData;

  const categories = ['All', 'Full-Stack', 'AI / ML'];
  const filteredProjects =
    filter === 'All' ? projects : projects.filter((p) => p.category === filter);

  return (
    <section
      id="projects"
      className="py-20 sm:py-24 border-t border-[#E4DACB]/80 dark:border-[#342E28]/80"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="space-y-3">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#C85A32] dark:text-[#E07348]">
              03 · Featured Work
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1F1C18] dark:text-[#F5EFE6]">
              Selected Engineering Projects
            </h2>
            <p className="text-base text-[#6B6257] dark:text-[#A69C8E] max-w-xl">
              End-to-end systems built to solve real workflow and student-readiness problems.
              Interact with the previews or open any case study.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="inline-flex p-1 rounded-full bg-[#F2ECE1] dark:bg-[#201D1A] border border-[#E4DACB] dark:border-[#342E28] self-start">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  filter === cat
                    ? 'bg-[#1F1C18] dark:bg-[#F5EFE6] text-[#FAF7F2] dark:text-[#161412]'
                    : 'text-[#6B6257] dark:text-[#A69C8E] hover:text-[#1F1C18] dark:hover:text-[#F5EFE6]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Project Cards */}
        <div className="grid md:grid-cols-2 gap-7">
          {filteredProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
            >
              <SpotlightCard className="h-full rounded-3xl bg-[#F2ECE1]/75 dark:bg-[#201D1A] border border-[#E4DACB] dark:border-[#342E28] p-5 sm:p-6 hover:border-[#C85A32]/60 dark:hover:border-[#E07348]/60 transition-all hover:-translate-y-0.5">
                <article className="h-full flex flex-col justify-between">
                  <div>
                    <ProjectVisualPreview project={project} />

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs uppercase tracking-wider text-[#C85A32] dark:text-[#E07348] font-semibold">
                        {project.category}
                      </span>
                      <span className="font-mono text-[11px] text-[#3D6B58] dark:text-[#7CC0A3]">
                        {project.metricHighlight}
                      </span>
                    </div>

                    <h3 className="mt-2 font-serif text-2xl font-medium text-[#1F1C18] dark:text-[#F5EFE6]">
                      {project.title}
                    </h3>
                    <p className="text-sm font-medium text-[#6B6257] dark:text-[#A69C8E]">
                      {project.subtitle}
                    </p>

                    <p className="mt-3 text-sm text-[#6B6257] dark:text-[#A69C8E] leading-relaxed">
                      {project.shortDescription}
                    </p>

                    {/* Tech Pills */}
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="font-mono text-[11px] px-2.5 py-1 rounded-md bg-[#FAF7F2] dark:bg-[#161412] text-[#1F1C18] dark:text-[#F5EFE6] border border-[#E4DACB] dark:border-[#342E28]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Card Actions */}
                  <div className="mt-6 pt-5 border-t border-[#E4DACB] dark:border-[#342E28] flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C85A32] dark:text-[#E07348] hover:underline underline-offset-4 cursor-pointer"
                    >
                      <Layers className="w-4 h-4" />
                      <span>View Architecture &amp; Case Study</span>
                    </button>

                    <div className="flex items-center gap-2">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${project.title} on GitHub`}
                          className="w-9 h-9 rounded-full flex items-center justify-center bg-[#FAF7F2] dark:bg-[#161412] border border-[#E4DACB] dark:border-[#342E28] text-[#1F1C18] dark:text-[#F5EFE6] hover:border-[#C85A32] dark:hover:border-[#E07348] transition-colors"
                        >
                          <Github className="w-4 h-4" />
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${project.title} Live Demo`}
                          className="w-9 h-9 rounded-full flex items-center justify-center bg-[#C85A32] dark:bg-[#E07348] text-[#FAF7F2] dark:text-[#161412]"
                        >
                          <ArrowUpRight className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>

        {/* GitHub Banner */}
        <div className="mt-10 rounded-3xl bg-[#F2ECE1]/70 dark:bg-[#201D1A] border border-[#E4DACB] dark:border-[#342E28] p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h3 className="font-serif text-xl font-medium text-[#1F1C18] dark:text-[#F5EFE6]">
              Want to inspect code, commits &amp; experiments?
            </h3>
            <p className="text-sm text-[#6B6257] dark:text-[#A69C8E] mt-1">
              Explore repositories and ongoing builds directly on my GitHub profile.
            </p>
          </div>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold bg-[#1F1C18] dark:bg-[#F5EFE6] text-[#FAF7F2] dark:text-[#161412] hover:opacity-90 transition-opacity shrink-0"
          >
            <Github className="w-4 h-4" />
            <span>{profile.githubHandle}</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
