import React from 'react';
import { portfolioData } from '../data/portfolioData';

export default function ResumeDocument() {
  const { profile, education, skillCategories, projects, certifications } = portfolioData;

  return (
    <div className="bg-white text-[#111111] font-sans text-[11px] leading-[1.38] max-w-[794px] mx-auto px-6 py-5 print:px-[14mm] print:py-[11mm] print:max-w-none print:mx-0">
      {/* Header */}
      <header className="text-center pb-2.5 mb-2.5 border-b border-[#111111]/25">
        <h1 className="font-serif text-[22px] font-bold tracking-[0.06em] uppercase text-[#111111]">
          {profile.name}
        </h1>
        <p className="text-[11px] text-[#222222] mt-1">
          Phone: {profile.phone} &nbsp;|&nbsp; Email:{' '}
          <a href={`mailto:${profile.email}`} className="underline decoration-[#999999]">
            {profile.email}
          </a>
        </p>
        <p className="text-[11px] text-[#222222] mt-0.5">
          LinkedIn:{' '}
          <a href={profile.linkedin} className="underline decoration-[#999999]">
            {profile.linkedinHandle}
          </a>{' '}
          &nbsp;|&nbsp; GitHub:{' '}
          <a href={profile.github} className="underline decoration-[#999999]">
            {profile.githubHandle}
          </a>
        </p>
      </header>

      {/* Summary */}
      <section className="mb-2.5">
        <h2 className="font-serif text-[13px] font-bold text-[#111111] border-b border-[#111111]/40 pb-0.5 mb-1">
          Summary
        </h2>
        <p className="text-[10.8px] leading-[1.4] text-[#222222]">
          Dedicated beginner with practice making complete websites seeking a role to help your team
          build fast and easy learning tools for students. Eager to write clean code and work hard
          to grow with the company. Always ready to learn new things and solve problems to make the
          software better and reach new goals.
        </p>
      </section>

      {/* Education */}
      <section className="mb-2.5">
        <h2 className="font-serif text-[13px] font-bold text-[#111111] border-b border-[#111111]/40 pb-0.5 mb-1.5">
          Education
        </h2>
        <div className="space-y-1.5">
          {education.map((edu) => (
            <div key={edu.degree} className="flex justify-between items-start gap-4">
              <div>
                <p className="font-bold text-[11px] text-[#111111]">{edu.degree}</p>
                <p className="italic text-[10.5px] text-[#333333]">{edu.institution}</p>
              </div>
              <div className="text-right shrink-0 text-[10.5px]">
                <p className="text-[#111111]">{edu.period}</p>
                <p className="italic text-[#333333]">{edu.score}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Technical Skills */}
      <section className="mb-2.5">
        <h2 className="font-serif text-[13px] font-bold text-[#111111] border-b border-[#111111]/40 pb-0.5 mb-1">
          Technical Skills
        </h2>
        <div className="space-y-0.5 text-[10.8px] text-[#222222]">
          {skillCategories.map((cat) => (
            <p key={cat.id}>
              <span className="font-bold text-[#111111]">{cat.label}:</span>{' '}
              {cat.items.join(', ')}
            </p>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section className="mb-2.5">
        <h2 className="font-serif text-[13px] font-bold text-[#111111] border-b border-[#111111]/40 pb-0.5 mb-1.5">
          Projects
        </h2>
        <div className="space-y-2">
          {projects.map((proj) => (
            <div key={proj.id} className="break-inside-avoid">
              <p className="text-[11px] font-bold text-[#111111]">
                {proj.title} – {proj.subtitle}{' '}
                <span className="font-normal italic text-[#333333]">
                  | {proj.techStack.slice(0, 5).join(', ')}
                </span>
              </p>
              <ul className="list-disc pl-4 mt-0.5 space-y-0.5 text-[10.5px] text-[#222222]">
                <li>
                  <span className="font-bold text-[#111111]">Problem Solved:</span>{' '}
                  {proj.caseStudy.problem}
                </li>
                {proj.caseStudy.highlights.map((h) => (
                  <li key={h.title}>
                    <span className="font-bold text-[#111111]">{h.title}:</span> {h.detail}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Certifications */}
      <section className="break-inside-avoid">
        <h2 className="font-serif text-[13px] font-bold text-[#111111] border-b border-[#111111]/40 pb-0.5 mb-1">
          Certifications
        </h2>
        <ul className="list-disc pl-4 space-y-0.5 text-[10.5px] text-[#222222]">
          {certifications.map((cert) => (
            <li key={cert.title}>
              <span className="font-bold text-[#111111]">{cert.title}</span>
              {cert.issuer && !cert.title.includes(cert.issuer) ? ` (${cert.issuer})` : ''} –{' '}
              {cert.detail}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
