import React from 'react';

export default function SkillLogo({ name, className = 'w-4 h-4' }) {
  const key = name.toLowerCase();

  // Python
  if (key.includes('python')) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <path
          fill="#3776AB"
          d="M11.9 2C7.8 2 8.1 3.8 8.1 3.8v1.9h4v.6H6.5S4 6 4 9.9c0 3.9 2.2 3.8 2.2 3.8h1.3v-1.8s-.1-2.2 2.2-2.2h3.7s2.1 0 2.1-2V4.1S15.8 2 11.9 2zm-2 1.2a.7.7 0 1 1 0 1.4.7.7 0 0 1 0-1.4z"
        />
        <path
          fill="#FFD43B"
          d="M12.1 22c4.1 0 3.8-1.8 3.8-1.8v-1.9h-4v-.6h5.6S20 18 20 14.1c0-3.9-2.2-3.8-2.2-3.8h-1.3v1.8s.1 2.2-2.2 2.2h-3.7s-2.1 0-2.1 2v3.6S8.2 22 12.1 22zm2-1.2a.7.7 0 1 1 0-1.4.7.7 0 0 1 0 1.4z"
        />
      </svg>
    );
  }

  // JavaScript
  if (key.includes('javascript')) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <rect width="20" height="20" x="2" y="2" rx="3" fill="#F7DF1E" />
        <path
          fill="#1F1C18"
          d="M10.7 16.9c0 1.3-.8 2-2 2-.9 0-1.5-.4-1.9-1.1l1-.6c.2.4.5.6.9.6.4 0 .7-.2.7-.9v-4.6h1.3v4.6zm3.8 2c-1.2 0-2.1-.6-2.5-1.4l1-.6c.3.5.7.8 1.4.8.6 0 1-.3 1-.7 0-.5-.4-.7-1.1-1l-.4-.2c-1-.4-1.7-1-1.7-2.1 0-1.1.8-1.9 2.1-1.9.9 0 1.6.3 2 1.1l-1.1.7c-.2-.4-.5-.6-.9-.6-.4 0-.7.3-.7.6 0 .4.3.6 1 .9l.4.2c1.2.5 1.9 1 1.9 2.2 0 1.3-1 2-2.4 2z"
        />
      </svg>
    );
  }

  // SQL
  if (key === 'sql') {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <ellipse cx="12" cy="6" rx="7" ry="2.8" fill="#0EA5E9" />
        <path fill="#0284C7" d="M5 6v4.5c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8V6c0 1.5-3.1 2.8-7 2.8S5 7.5 5 6z" />
        <path fill="#0369A1" d="M5 12v5c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8v-5c0 1.5-3.1 2.8-7 2.8s-7-1.3-7-2.8z" />
      </svg>
    );
  }

  // Django / DRF
  if (key.includes('django')) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <rect width="20" height="20" x="2" y="2" rx="4" fill="#092E20" />
        <text
          x="12"
          y="15.5"
          textAnchor="middle"
          fill="#44B78B"
          fontSize="10.5"
          fontWeight="700"
          fontFamily="monospace"
        >
          {key.includes('rest') ? 'DRF' : 'dj'}
        </text>
      </svg>
    );
  }

  // Flask
  if (key.includes('flask')) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <path
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9 3h6m-5 0v5.2L5.2 16.5A2 2 0 0 0 7 19.5h10a2 2 0 0 0 1.8-3L14 8.2V3"
        />
        <path fill="#C85A32" d="M7.6 14.5h8.8l1.2 2.2a1 1 0 0 1-.9 1.5H7.3a1 1 0 0 1-.9-1.5l1.2-2.2z" />
      </svg>
    );
  }

  // FastAPI
  if (key.includes('fastapi')) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <circle cx="12" cy="12" r="10" fill="#009688" />
        <path fill="#FFFFFF" d="M13 5.5 7.5 13h4l-1 5.5L16.5 11h-4l.5-5.5z" />
      </svg>
    );
  }

  // RESTful APIs
  if (key.includes('rest')) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <circle cx="6" cy="12" r="2.5" fill="#C85A32" />
        <circle cx="18" cy="6.5" r="2.5" fill="#3D6B58" />
        <circle cx="18" cy="17.5" r="2.5" fill="#0EA5E9" />
        <path stroke="currentColor" strokeWidth="1.7" d="M8.3 10.9 15.7 7.6M8.3 13.1l7.4 3.3" />
      </svg>
    );
  }

  // JWT Authentication
  if (key.includes('jwt')) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <circle cx="12" cy="12" r="10" fill="#1F1C18" />
        <path stroke="#FB015B" strokeWidth="2" strokeLinecap="round" d="M12 4v5M12 15v5" />
        <path stroke="#00F2E6" strokeWidth="2" strokeLinecap="round" d="M5.1 8l4.3 2.5M14.6 13.5l4.3 2.5" />
        <path stroke="#D63AFF" strokeWidth="2" strokeLinecap="round" d="M18.9 8l-4.3 2.5M9.4 13.5 5.1 16" />
      </svg>
    );
  }

  // React
  if (key.includes('react')) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <circle cx="12" cy="12" r="2.1" fill="#00D8FF" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" fill="none" stroke="#00D8FF" strokeWidth="1.5" />
        <ellipse
          cx="12"
          cy="12"
          rx="9.5"
          ry="3.8"
          transform="rotate(60 12 12)"
          fill="none"
          stroke="#00D8FF"
          strokeWidth="1.5"
        />
        <ellipse
          cx="12"
          cy="12"
          rx="9.5"
          ry="3.8"
          transform="rotate(120 12 12)"
          fill="none"
          stroke="#00D8FF"
          strokeWidth="1.5"
        />
      </svg>
    );
  }

  // Tailwind CSS
  if (key.includes('tailwind')) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <path
          fill="#38BDF8"
          d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.12 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.61 7.15 14.47 6 12 6zM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.12 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.61 13.15 9.47 12 7 12z"
        />
      </svg>
    );
  }

  // HTML5
  if (key.includes('html')) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <path fill="#E34F26" d="M4 3h16l-1.5 16.2L12 21l-6.5-1.8L4 3z" />
        <path fill="#EF652A" d="M12 4.3v15.3l5.2-1.4L18.4 4.3H12z" />
        <path fill="#FFFFFF" d="M7.5 7.5h9l-.3 2.2H9.9l.2 2.1h5.8l-.6 5.2-3.3.9-3.3-.9-.2-2.4h2.1l.1 1.1 1.3.4 1.3-.4.2-2H7.9l-.4-6.2z" />
      </svg>
    );
  }

  // CSS3
  if (key.includes('css')) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <path fill="#1572B6" d="M4 3h16l-1.5 16.2L12 21l-6.5-1.8L4 3z" />
        <path fill="#33A9DC" d="M12 4.3v15.3l5.2-1.4L18.4 4.3H12z" />
        <path fill="#FFFFFF" d="M7.5 7.5h9l-.3 2.2H9.9l.2 2h5.7l-.5 5.3-3.3.9-3.3-.9-.2-2.3h2.1l.1 1 1.3.4 1.3-.4.2-2.1H7.9l-.4-6.1z" />
      </svg>
    );
  }

  // Scikit-Learn
  if (key.includes('scikit')) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <circle cx="9.5" cy="13" r="6" fill="#F89939" opacity="0.9" />
        <circle cx="15.5" cy="10" r="4.5" fill="#3499CD" opacity="0.9" />
      </svg>
    );
  }

  // Pandas
  if (key.includes('pandas')) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <rect x="6" y="4" width="2.6" height="6" rx="0.8" fill="#150458" />
        <rect x="6" y="11.5" width="2.6" height="8.5" rx="0.8" fill="#E70488" />
        <rect x="10.7" y="6" width="2.6" height="14" rx="0.8" fill="#FFCA00" />
        <rect x="15.4" y="4" width="2.6" height="10" rx="0.8" fill="#150458" />
        <rect x="15.4" y="15.5" width="2.6" height="4.5" rx="0.8" fill="#150458" />
      </svg>
    );
  }

  // Statsmodels / ARIMA
  if (key.includes('arima') || key.includes('statsmodels')) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <path
          fill="none"
          stroke="#C85A32"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3 17l5-5 4 3 5-7 4 2"
        />
        <circle cx="17" cy="8" r="2" fill="#3D6B58" />
      </svg>
    );
  }

  // NLP
  if (key.includes('nlp')) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <rect x="3" y="4" width="18" height="13" rx="3.5" fill="#3D6B58" />
        <path fill="#3D6B58" d="M8 17v3.5L12.5 17H8z" />
        <path stroke="#FAF7F2" strokeWidth="1.8" strokeLinecap="round" d="M7 9h10M7 12.5h6.5" />
      </svg>
    );
  }

  // PostgreSQL
  if (key.includes('postgres')) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <circle cx="12" cy="11" r="7.5" fill="#336791" />
        <path
          fill="#FFFFFF"
          d="M9.5 10.5c0-1.4 1.1-2.5 2.5-2.5s2.5 1.1 2.5 2.5v3.5c0 1.4.8 2.2 1.8 2.2.4 0 .7-.1.7-.1v1.4s-.6.3-1.2.3c-1.4 0-2.4-.9-2.7-2.2-.4.2-.8.3-1.1.3-1.4 0-2.5-1.1-2.5-2.5v-3z"
        />
      </svg>
    );
  }

  // MySQL
  if (key.includes('mysql')) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <path
          fill="#00758F"
          d="M4 16c2-5.5 6.5-9 11.5-9 2.2 0 3.8 1 4.5 2.4-2.2-.3-3.6.5-4.4 2.1 1.2.2 2.2 1 2.6 2.1-1.8-.3-3.1.4-3.9 1.9-.6-1.2-1.9-1.9-3.4-1.7-2 .3-3.9 1.3-6.9 2.2z"
        />
        <circle cx="15.8" cy="9.5" r="0.9" fill="#F29111" />
      </svg>
    );
  }

  // MongoDB
  if (key.includes('mongo')) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <path
          fill="#47A248"
          d="M12 2.5s5.2 4.6 5.2 10.3c0 4.2-2.7 7-4.6 8.2V22h-1.2v-1c-1.9-1.2-4.6-4-4.6-8.2C6.8 7.1 12 2.5 12 2.5z"
        />
        <path fill="#83CD7D" d="M12 2.5v18.5c-1.9-1.2-4.6-4-4.6-8.2C7.4 7.1 12 2.5 12 2.5z" />
      </svg>
    );
  }

  // SQLite
  if (key.includes('sqlite')) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <rect x="4" y="3" width="16" height="18" rx="3" fill="#0F80CC" />
        <path fill="#FFFFFF" d="M16.5 6.5c-3.8 1.5-6.6 5.2-7.5 10l1.4.4c.9-3.2 2.7-6 5.4-8.1l.7-2.3z" />
      </svg>
    );
  }

  // Git
  if (key === 'git') {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <path
          fill="#F05032"
          d="M21.2 11.1 12.9 2.8a1.3 1.3 0 0 0-1.8 0L9.4 4.5l2.2 2.2a1.5 1.5 0 0 1 1.9 1.9l2.1 2.1a1.5 1.5 0 1 1-.9.9l-2-2v5.2a1.5 1.5 0 1 1-1.2 0V9.5a1.5 1.5 0 0 1-.8-2L8.5 5.4 2.8 11.1a1.3 1.3 0 0 0 0 1.8l8.3 8.3a1.3 1.3 0 0 0 1.8 0l8.3-8.3a1.3 1.3 0 0 0 0-1.8z"
        />
      </svg>
    );
  }

  // GitHub
  if (key.includes('github')) {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
        <path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.09.68-.22.68-.49 0-.24-.01-.88-.01-1.73-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.89 1.57 2.34 1.12 2.91.85.09-.66.35-1.12.63-1.37-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.04 1.03-2.76-.1-.26-.45-1.31.1-2.72 0 0 .84-.27 2.75 1.05A9.3 9.3 0 0 1 12 6.84c.85 0 1.71.12 2.51.34 1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.46.1 2.72.64.72 1.03 1.64 1.03 2.76 0 3.94-2.34 4.8-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.59.69.49A10.22 10.22 0 0 0 22 12.23C22 6.58 17.52 2 12 2z" />
      </svg>
    );
  }

  // Vite
  if (key.includes('vite')) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <path fill="#646CFF" d="M21 5 12.5 20.5a.6.6 0 0 1-1 0L3 5a.6.6 0 0 1 .6-.9L12 5.7l8.4-1.6A.6.6 0 0 1 21 5z" />
        <path fill="#FFCA28" d="M16.5 3 10.6 4.2l-.4 6.5 2.5-.6-.7 3.7 2.1-.6-1.2 4.3 4.8-8.1-2.4.5.8-6.9z" />
      </svg>
    );
  }

  // AntiGravity
  if (key.includes('antigravity')) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <circle cx="12" cy="12" r="9.5" fill="#4F46E5" />
        <path
          fill="#FAF7F2"
          d="M12 5.5 16.8 17h-2.3l-1-2.5h-3L9.5 17H7.2L12 5.5zm0 4.3-1 2.6h2l-1-2.6z"
        />
      </svg>
    );
  }

  // Claude
  if (key.includes('claude')) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <circle cx="12" cy="12" r="9.5" fill="#D97757" />
        <path
          stroke="#FAF7F2"
          strokeWidth="1.8"
          strokeLinecap="round"
          d="M12 6v12M6 12h12M7.8 7.8l8.4 8.4M16.2 7.8l-8.4 8.4"
        />
      </svg>
    );
  }

  // Fallback badge
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="8" fill="#C85A32" />
    </svg>
  );
}
