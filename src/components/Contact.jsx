import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Phone,
  Github,
  Linkedin,
  Copy,
  Check,
  Send,
  ArrowUpRight,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Contact() {
  const { profile } = portfolioData;
  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${formState.name}`);
    const body = encodeURIComponent(
      `Hi Ranjith,\n\n${formState.message}\n\nBest regards,\n${formState.name}\n(${formState.email})`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="py-20 sm:py-24 border-t border-[#E4DACB]/80 dark:border-[#342E28]/80 bg-[#F2ECE1]/40 dark:bg-[#201D1A]/35"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Contact Details */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="space-y-3">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#C85A32] dark:text-[#E07348]">
                04 · Let&apos;s Connect
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1F1C18] dark:text-[#F5EFE6]">
                Have a role, project, or idea to discuss?
              </h2>
              <p className="text-base text-[#6B6257] dark:text-[#A69C8E] leading-relaxed">
                I&apos;m actively looking for software engineering internships and full-stack roles
                where I can build fast tools, write clean code, and grow with a team.
              </p>
            </div>

            {/* Direct Contact Cards */}
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-3 rounded-2xl bg-[#FAF7F2] dark:bg-[#161412] border border-[#E4DACB] dark:border-[#342E28] p-4">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-[#F2ECE1] dark:bg-[#201D1A] flex items-center justify-center text-[#C85A32] dark:text-[#E07348] shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-mono uppercase tracking-wider text-[#6B6257] dark:text-[#A69C8E]">
                      Email
                    </p>
                    <a
                      href={`mailto:${profile.email}`}
                      className="text-sm font-semibold text-[#1F1C18] dark:text-[#F5EFE6] truncate block hover:text-[#C85A32] dark:hover:text-[#E07348]"
                    >
                      {profile.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-[#F2ECE1] dark:bg-[#201D1A] border border-[#E4DACB] dark:border-[#342E28] text-[#1F1C18] dark:text-[#F5EFE6] hover:border-[#C85A32] dark:hover:border-[#E07348] cursor-pointer shrink-0"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#3D6B58] dark:text-[#7CC0A3]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <a
                href={`tel:${profile.phone}`}
                className="flex items-center gap-3 rounded-2xl bg-[#FAF7F2] dark:bg-[#161412] border border-[#E4DACB] dark:border-[#342E28] p-4 hover:border-[#C85A32] dark:hover:border-[#E07348] transition-colors"
              >
                <div className="w-10 h-10 rounded-xl bg-[#F2ECE1] dark:bg-[#201D1A] flex items-center justify-center text-[#C85A32] dark:text-[#E07348] shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[11px] font-mono uppercase tracking-wider text-[#6B6257] dark:text-[#A69C8E]">
                    Phone
                  </p>
                  <p className="text-sm font-semibold text-[#1F1C18] dark:text-[#F5EFE6]">
                    {profile.phone}
                  </p>
                </div>
              </a>

              <div className="grid grid-cols-2 gap-3 pt-1">
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-2xl bg-[#FAF7F2] dark:bg-[#161412] border border-[#E4DACB] dark:border-[#342E28] p-4 hover:border-[#C85A32] dark:hover:border-[#E07348] transition-colors"
                >
                  <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#1F1C18] dark:text-[#F5EFE6]">
                    <Linkedin className="w-4 h-4 text-[#C85A32] dark:text-[#E07348]" />
                    LinkedIn
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[#6B6257] dark:text-[#A69C8E]" />
                </a>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-2xl bg-[#FAF7F2] dark:bg-[#161412] border border-[#E4DACB] dark:border-[#342E28] p-4 hover:border-[#C85A32] dark:hover:border-[#E07348] transition-colors"
                >
                  <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#1F1C18] dark:text-[#F5EFE6]">
                    <Github className="w-4 h-4 text-[#C85A32] dark:text-[#E07348]" />
                    GitHub
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[#6B6257] dark:text-[#A69C8E]" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl bg-[#FAF7F2] dark:bg-[#161412] border border-[#E4DACB] dark:border-[#342E28] p-6 sm:p-8 space-y-5 shadow-xs"
            >
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-mono uppercase tracking-wider text-[#6B6257] dark:text-[#A69C8E] mb-2"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    placeholder="Alex Morgan"
                    className="w-full px-4 py-3 rounded-xl bg-[#F2ECE1]/60 dark:bg-[#201D1A] border border-[#E4DACB] dark:border-[#342E28] text-sm text-[#1F1C18] dark:text-[#F5EFE6] placeholder:text-[#6B6257]/60 focus:outline-none focus:border-[#C85A32] dark:focus:border-[#E07348]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-mono uppercase tracking-wider text-[#6B6257] dark:text-[#A69C8E] mb-2"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    placeholder="alex@company.com"
                    className="w-full px-4 py-3 rounded-xl bg-[#F2ECE1]/60 dark:bg-[#201D1A] border border-[#E4DACB] dark:border-[#342E28] text-sm text-[#1F1C18] dark:text-[#F5EFE6] placeholder:text-[#6B6257]/60 focus:outline-none focus:border-[#C85A32] dark:focus:border-[#E07348]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-mono uppercase tracking-wider text-[#6B6257] dark:text-[#A69C8E] mb-2"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  placeholder="Tell me about the opportunity, project, or question..."
                  className="w-full px-4 py-3 rounded-xl bg-[#F2ECE1]/60 dark:bg-[#201D1A] border border-[#E4DACB] dark:border-[#342E28] text-sm text-[#1F1C18] dark:text-[#F5EFE6] placeholder:text-[#6B6257]/60 focus:outline-none focus:border-[#C85A32] dark:focus:border-[#E07348] resize-none"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold bg-[#C85A32] dark:bg-[#E07348] text-[#FAF7F2] dark:text-[#161412] hover:bg-[#B04A25] dark:hover:bg-[#EB855C] transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Message</span>
                </button>

                {submitted && (
                  <p className="text-xs font-medium text-[#3D6B58] dark:text-[#7CC0A3]">
                    Opening your email client to send directly to {profile.email}.
                  </p>
                )}
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
