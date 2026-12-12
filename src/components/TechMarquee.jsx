import React from 'react';
import SkillLogo from './SkillLogo';

const stackItems = [
  'Python',
  'Django REST Framework',
  'React.js',
  'Flask',
  'FastAPI',
  'PostgreSQL',
  'Tailwind CSS',
  'Scikit-Learn',
  'Statsmodels (ARIMA)',
  'JWT Authentication',
  'JavaScript (ES6+)',
  'SQL',
  'Git',
  'GitHub',
];

export default function TechMarquee() {
  const repeated = [...stackItems, ...stackItems];

  return (
    <div className="border-y border-[#E4DACB] dark:border-[#342E28] bg-[#F2ECE1]/60 dark:bg-[#201D1A]/60 py-3.5 overflow-hidden select-none">
      <div className="animate-marquee flex items-center gap-8">
        {repeated.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center gap-8 shrink-0">
            <span className="inline-flex items-center gap-2 font-mono text-xs sm:text-sm font-medium tracking-wide text-[#1F1C18]/85 dark:text-[#F5EFE6]/85">
              <SkillLogo name={item} className="w-4 h-4 shrink-0" />
              <span>{item}</span>
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#C85A32] dark:bg-[#E07348]" />
          </div>
        ))}
      </div>
    </div>
  );
}
