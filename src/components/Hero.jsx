import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Github,
  Linkedin,
  Mail,
  MapPin,
  FileText,
  Copy,
  Check,
  Terminal,
  BarChart3,
  Briefcase,
  Sparkles,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const workbenchTabs = [
  { id: 'impact', label: 'Key Metrics', icon: BarChart3 },
  { id: 'simulator', label: 'Live Architecture', icon: Terminal },
  { id: 'hire', label: 'Recruiter Brief', icon: Briefcase },
];

export default function Hero({ onOpenResume }) {
  const { profile } = portfolioData;
  const [activeTab, setActiveTab] = useState('impact');
  const [activeDemo, setActiveDemo] = useState('bakeryflow');
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section id="top" className="relative pt-10 pb-16 sm:pt-16 sm:pb-24 overflow-hidden">
      {/* Warm Atmospheric Studio Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-[420px] h-[420px] rounded-full bg-[#C85A32]/12 dark:bg-[#E07348]/12 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-36 -left-24 w-[340px] h-[340px] rounded-full bg-[#3D6B58]/10 dark:bg-[#629E85]/10 blur-3xl"
      />

      <div className="max-w-6xl mx-auto px-5 sm:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Editorial Intro */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="lg:col-span-6 space-y-6"
          >
            {/* Availability Status Badge */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#3D6B58]/10 dark:bg-[#629E85]/15 border border-[#3D6B58]/25 dark:border-[#629E85]/30 text-[#3D6B58] dark:text-[#7CC0A3] text-xs font-semibold tracking-wide">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#3D6B58] dark:bg-[#7CC0A3] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#3D6B58] dark:bg-[#7CC0A3]" />
              </span>
              <span>{profile.availability}</span>
            </div>

            <div className="space-y-4">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#C85A32] dark:text-[#E07348] font-semibold">
                {profile.name} · {profile.role}
              </p>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.35rem] font-medium leading-[1.08] tracking-tight text-[#1F1C18] dark:text-[#F5EFE6]">
                Building{' '}
                <span className="italic text-[#C85A32] dark:text-[#E07348] font-normal">
                  fast, intelligent
                </span>{' '}
                web systems that solve real problems.
              </h1>
              <p className="text-base sm:text-lg text-[#6B6257] dark:text-[#A69C8E] leading-relaxed">
                MCA candidate (<span className="font-semibold text-[#1F1C18] dark:text-[#F5EFE6]">8.6 SGPA</span>)
                building end-to-end products with{' '}
                <span className="font-medium text-[#1F1C18] dark:text-[#F5EFE6]">
                  React, Django REST, Flask, PostgreSQL
                </span>
                , and{' '}
                <span className="font-medium text-[#1F1C18] dark:text-[#F5EFE6]">
                  Applied Machine Learning
                </span>
                .
              </p>
            </div>

            {/* Recruiter Action Bar */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold bg-[#C85A32] dark:bg-[#E07348] text-[#FAF7F2] dark:text-[#161412] hover:bg-[#B04A25] dark:hover:bg-[#EB855C] transition-all shadow-sm hover:shadow-md hover:-translate-y-0.5"
              >
                <span>Explore Case Studies</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-sm font-semibold bg-[#F2ECE1] dark:bg-[#201D1A] text-[#1F1C18] dark:text-[#F5EFE6] border border-[#E4DACB] dark:border-[#342E28] hover:border-[#C85A32] dark:hover:border-[#E07348] transition-all cursor-pointer"
              >
                <FileText className="w-4 h-4 text-[#C85A32] dark:text-[#E07348]" />
                <span>View / Save CV</span>
              </button>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 px-4 py-3 rounded-full text-xs font-mono font-medium bg-transparent border border-[#E4DACB] dark:border-[#342E28] text-[#6B6257] dark:text-[#A69C8E] hover:text-[#1F1C18] dark:hover:text-[#F5EFE6] hover:border-[#C85A32] dark:hover:border-[#E07348] transition-colors cursor-pointer"
                title="Copy email address"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#3D6B58] dark:text-[#7CC0A3]" />
                    <span className="text-[#3D6B58] dark:text-[#7CC0A3]">Copied Email</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>

            {/* Social & Location Row */}
            <div className="flex flex-wrap items-center gap-4 pt-3 border-t border-[#E4DACB]/80 dark:border-[#342E28]/80 text-xs sm:text-sm text-[#6B6257] dark:text-[#A69C8E]">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-[#C85A32] dark:text-[#E07348]" />
                {profile.location}
              </span>
              <span className="text-[#E4DACB] dark:text-[#342E28]">•</span>
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-medium hover:text-[#1F1C18] dark:hover:text-[#F5EFE6] transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-medium hover:text-[#1F1C18] dark:hover:text-[#F5EFE6] transition-colors"
              >
                <Linkedin className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-1.5 font-medium hover:text-[#1F1C18] dark:hover:text-[#F5EFE6] transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>{profile.email}</span>
              </a>
            </div>
          </motion.div>

          {/* Right Interactive Recruiter Workbench */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12, ease: 'easeOut' }}
            className="lg:col-span-6"
          >
            <div className="rounded-3xl bg-[#F2ECE1]/90 dark:bg-[#201D1A]/95 border border-[#E4DACB] dark:border-[#342E28] shadow-xl shadow-[#1F1C18]/5 dark:shadow-black/30 overflow-hidden">
              {/* Studio Window Header + Tabs */}
              <div className="px-5 pt-4 pb-3 bg-[#FAF7F2]/80 dark:bg-[#161412]/80 border-b border-[#E4DACB] dark:border-[#342E28] flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#C85A32]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#D9A441]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#3D6B58]" />
                  <span className="ml-2 font-mono text-[11px] text-[#6B6257] dark:text-[#A69C8E]">
                    ranjith-workbench.dev
                  </span>
                </div>

                <div className="flex items-center gap-1 bg-[#F2ECE1] dark:bg-[#201D1A] p-1 rounded-full border border-[#E4DACB] dark:border-[#342E28]">
                  {workbenchTabs.map((tab) => {
                    const Icon = tab.icon;
                    const active = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setActiveTab(tab.id)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold transition-all cursor-pointer ${
                          active
                            ? 'bg-[#1F1C18] dark:bg-[#F5EFE6] text-[#FAF7F2] dark:text-[#161412]'
                            : 'text-[#6B6257] dark:text-[#A69C8E] hover:text-[#1F1C18] dark:hover:text-[#F5EFE6]'
                        }`}
                      >
                        <Icon className="w-3 h-3" />
                        <span>{tab.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Tab Content Area */}
              <div className="p-5 sm:p-6 min-h-[300px] flex flex-col justify-between">
                <AnimatePresence mode="wait">
                  {activeTab === 'impact' && (
                    <motion.div
                      key="impact"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-4"
                    >
                      <div className="flex items-center justify-between">
                        <p className="font-mono text-xs uppercase tracking-wider text-[#C85A32] dark:text-[#E07348] font-semibold">
                          Verified Engineering Outcomes
                        </p>
                        <Sparkles className="w-4 h-4 text-[#C85A32] dark:text-[#E07348]" />
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div className="rounded-2xl bg-[#FAF7F2] dark:bg-[#161412] border border-[#E4DACB] dark:border-[#342E28] p-4">
                          <p className="font-serif text-2xl sm:text-3xl font-medium text-[#C85A32] dark:text-[#E07348]">
                            91–95%
                          </p>
                          <p className="text-xs font-semibold text-[#1F1C18] dark:text-[#F5EFE6] mt-1">
                            Day-1 Demand Accuracy
                          </p>
                          <p className="text-[11px] font-mono text-[#6B6257] dark:text-[#A69C8E] mt-0.5">
                            ARIMA(3,1,1) in &lt;45 ms
                          </p>
                        </div>

                        <div className="rounded-2xl bg-[#FAF7F2] dark:bg-[#161412] border border-[#E4DACB] dark:border-[#342E28] p-4">
                          <p className="font-serif text-2xl sm:text-3xl font-medium text-[#3D6B58] dark:text-[#7CC0A3]">
                            85%
                          </p>
                          <p className="text-xs font-semibold text-[#1F1C18] dark:text-[#F5EFE6] mt-1">
                            ML Career Routing
                          </p>
                          <p className="text-[11px] font-mono text-[#6B6257] dark:text-[#A69C8E] mt-0.5">
                            Random Forest + 25+ tracks
                          </p>
                        </div>

                        <div className="rounded-2xl bg-[#FAF7F2] dark:bg-[#161412] border border-[#E4DACB] dark:border-[#342E28] p-4">
                          <p className="font-serif text-2xl sm:text-3xl font-medium text-[#1F1C18] dark:text-[#F5EFE6]">
                            8.6<span className="text-base text-[#6B6257] dark:text-[#A69C8E]">/10</span>
                          </p>
                          <p className="text-xs font-semibold text-[#1F1C18] dark:text-[#F5EFE6] mt-1">
                            MCA Academic SGPA
                          </p>
                          <p className="text-[11px] font-mono text-[#6B6257] dark:text-[#A69C8E] mt-0.5">
                            VCET Puttur (2025–2027)
                          </p>
                        </div>

                        <div className="rounded-2xl bg-[#FAF7F2] dark:bg-[#161412] border border-[#E4DACB] dark:border-[#342E28] p-4">
                          <p className="font-serif text-2xl sm:text-3xl font-medium text-[#1F1C18] dark:text-[#F5EFE6]">
                            5
                          </p>
                          <p className="text-xs font-semibold text-[#1F1C18] dark:text-[#F5EFE6] mt-1">
                            Verified Certifications
                          </p>
                          <p className="text-[11px] font-mono text-[#6B6257] dark:text-[#A69C8E] mt-0.5">
                            Google AI · VTU Gold · Python
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {activeTab === 'simulator' && (
                    <motion.div
                      key="simulator"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-4"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <p className="font-mono text-xs uppercase tracking-wider text-[#C85A32] dark:text-[#E07348] font-semibold">
                          Interactive Pipeline Inspector
                        </p>
                        <div className="flex gap-1.5">
                          <button
                            type="button"
                            onClick={() => setActiveDemo('bakeryflow')}
                            className={`px-2.5 py-1 rounded-md font-mono text-[11px] cursor-pointer transition-colors ${
                              activeDemo === 'bakeryflow'
                                ? 'bg-[#C85A32] dark:bg-[#E07348] text-[#FAF7F2] dark:text-[#161412]'
                                : 'bg-[#FAF7F2] dark:bg-[#161412] text-[#6B6257] dark:text-[#A69C8E]'
                            }`}
                          >
                            BakeryFlow
                          </button>
                          <button
                            type="button"
                            onClick={() => setActiveDemo('careerchance')}
                            className={`px-2.5 py-1 rounded-md font-mono text-[11px] cursor-pointer transition-colors ${
                              activeDemo === 'careerchance'
                                ? 'bg-[#3D6B58] dark:bg-[#7CC0A3] text-[#FAF7F2] dark:text-[#161412]'
                                : 'bg-[#FAF7F2] dark:bg-[#161412] text-[#6B6257] dark:text-[#A69C8E]'
                            }`}
                          >
                            CareerChance
                          </button>
                        </div>
                      </div>

                      {activeDemo === 'bakeryflow' ? (
                        <div className="rounded-2xl bg-[#1F1C18] dark:bg-[#12100E] text-[#F5EFE6] p-4 font-mono text-xs space-y-2.5 border border-[#342E28]">
                          <p className="text-[#A69C8E]">
                            <span className="text-[#E07348]">$ voice_input:</span> &quot;Order 25
                            sourdough loaves &amp; 40 croissants for Sunday&quot;
                          </p>
                          <div className="border-t border-[#342E28] pt-2.5 space-y-1 text-[11px]">
                            <p className="text-[#7CC0A3]">✓ Web Speech NLP parsed 2 SKU items</p>
                            <p className="text-[#F5EFE6]">
                              → ARIMA(3,1,1) Weekend Surge: <span className="text-[#E07348]">+45% demand</span>
                            </p>
                            <p className="text-[#F5EFE6]">
                              → Forecast Confidence: <span className="text-[#7CC0A3]">93.4% (11% MAPE · 38ms)</span>
                            </p>
                            <p className="text-[#A69C8E]">
                              → PostgreSQL SELECT FOR UPDATE: Atomic stock lock committed
                            </p>
                          </div>
                        </div>
                      ) : (
                        <div className="rounded-2xl bg-[#1F1C18] dark:bg-[#12100E] text-[#F5EFE6] p-4 font-mono text-xs space-y-2.5 border border-[#342E28]">
                          <p className="text-[#A69C8E]">
                            <span className="text-[#7CC0A3]">$ analyze_candidate:</span> skills=[Python,
                            React, SQL], cgpa=8.6
                          </p>
                          <div className="border-t border-[#342E28] pt-2.5 space-y-1 text-[11px]">
                            <p className="text-[#7CC0A3]">✓ TF-IDF Resume Parser: ATS Score 92/100</p>
                            <p className="text-[#F5EFE6]">
                              → Random Forest Route: <span className="text-[#7CC0A3]">IT / Full-Stack (85% acc)</span>
                            </p>
                            <p className="text-[#F5EFE6]">
                              → Timed Flask Sandbox: <span className="text-[#E07348]">Aptitude + Multi-lang DSA</span>
                            </p>
                            <p className="text-[#A69C8E]">
                              → Output: Personalized roadmap across 25+ career tracks
                            </p>
                          </div>
                        </div>
                      )}

                      <p className="text-xs text-[#6B6257] dark:text-[#A69C8E]">
                        Click <span className="font-semibold text-[#1F1C18] dark:text-[#F5EFE6]">Explore Case Studies</span> below to inspect full architecture details.
                      </p>
                    </motion.div>
                  )}

                  {activeTab === 'hire' && (
                    <motion.div
                      key="hire"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-4"
                    >
                      <p className="font-mono text-xs uppercase tracking-wider text-[#C85A32] dark:text-[#E07348] font-semibold">
                        Why Ranjith Fits Your Engineering Team
                      </p>
                      <ul className="space-y-2.5 text-sm text-[#1F1C18] dark:text-[#F5EFE6]">
                        <li className="rounded-xl bg-[#FAF7F2] dark:bg-[#161412] border border-[#E4DACB] dark:border-[#342E28] p-3">
                          <span className="font-semibold text-[#C85A32] dark:text-[#E07348]">
                            Full-Stack Ownership:
                          </span>{' '}
                          Ships complete systems—JWT auth, atomic SQL transactions, REST APIs, and responsive React UIs.
                        </li>
                        <li className="rounded-xl bg-[#FAF7F2] dark:bg-[#161412] border border-[#E4DACB] dark:border-[#342E28] p-3">
                          <span className="font-semibold text-[#3D6B58] dark:text-[#7CC0A3]">
                            Applied AI Builder:
                          </span>{' '}
                          Integrates ARIMA forecasting, Scikit-Learn models, and TF-IDF NLP directly into web products.
                        </li>
                        <li className="rounded-xl bg-[#FAF7F2] dark:bg-[#161412] border border-[#E4DACB] dark:border-[#342E28] p-3">
                          <span className="font-semibold text-[#1F1C18] dark:text-[#F5EFE6]">
                            Fast, Clean Execution:
                          </span>{' '}
                          Eager problem solver focused on fast student &amp; business tools with maintainable code.
                        </li>
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
