export const portfolioData = {
  profile: {
    name: 'Ranjith E J',
    monogram: 'REJ',
    role: 'Full-Stack Software Engineer & AI Builder',
    location: 'Karnataka, India',
    availability: 'Open to Full-Stack & AI/ML Roles',
    phone: '+91-6361073742',
    email: 'ranjithej1@gmail.com',
    linkedin: 'https://linkedin.com/in/ranjithej',
    linkedinHandle: 'linkedin.com/in/ranjithej',
    github: 'https://github.com/Ranjith-EJ',
    githubHandle: 'github.com/Ranjith-EJ',
    headline: 'Building complete, fast web systems with intelligent data pipelines.',
    subheadline:
      'MCA candidate and Full-Stack Developer crafting end-to-end React, Django, and Flask applications backed by PostgreSQL and applied machine learning.',
    summary:
      'Dedicated builder with hands-on experience creating complete, production-minded web applications—especially fast, accessible learning and workflow tools. I care deeply about clean code, reliable backend architecture, and continuously sharpening my craft to solve real-world problems.',
    highlights: [
      { label: 'Current Degree', value: 'MCA (8.6 SGPA)' },
      { label: 'Core Stack', value: 'React · Django · Flask' },
      { label: 'ML / Forecasting', value: 'ARIMA · Scikit-Learn' },
      { label: 'Certifications', value: '5 Verified Credentials' },
    ],
  },

  education: [
    {
      degree: 'Master of Computer Applications (MCA)',
      institution: 'Vivekananda College of Engineering and Technology, Puttur',
      period: '2025 – 2027 (Pursuing)',
      score: 'SGPA: 8.6 / 10',
      description:
        'Focusing on full-stack software engineering, database systems, algorithms, and applied artificial intelligence.',
    },
    {
      degree: 'Bachelor of Computer Applications (BCA)',
      institution: 'NDRK First Grade College, Hassan',
      period: '2020 – 2023',
      score: 'CGPA: 7.32 / 10',
      description:
        'Built strong foundations in programming, data structures, relational databases, and web technologies.',
    },
  ],

  skillCategories: [
    {
      id: 'languages',
      label: 'Languages',
      description: 'Core programming & query languages for web and data pipelines.',
      items: ['Python', 'JavaScript (ES6+)', 'SQL'],
    },
    {
      id: 'backend',
      label: 'Backend & APIs',
      description: 'Secure, scalable server frameworks and authentication flows.',
      items: [
        'Django',
        'Django REST Framework',
        'Flask',
        'FastAPI',
        'RESTful APIs',
        'JWT Authentication',
      ],
    },
    {
      id: 'frontend',
      label: 'Frontend',
      description: 'Responsive, accessible, component-driven user interfaces.',
      items: ['React.js', 'Tailwind CSS', 'HTML5', 'CSS3'],
    },
    {
      id: 'aiml',
      label: 'AI / ML & Data',
      description: 'Forecasting, classification, and natural language processing.',
      items: [
        'Scikit-Learn',
        'Pandas',
        'Statsmodels (ARIMA)',
        'NLP (TF-IDF, Text Normalization)',
      ],
    },
    {
      id: 'databases',
      label: 'Databases',
      description: 'Relational integrity, atomic locks, and document stores.',
      items: ['PostgreSQL', 'MySQL', 'MongoDB', 'SQLite'],
    },
    {
      id: 'tools',
      label: 'Developer Tools',
      description: 'Modern workflows, version control, and AI-assisted development.',
      items: ['Git', 'GitHub', 'Vite', 'AntiGravity', 'Claude'],
    },
  ],

  projects: [
    {
      id: 'bakeryflow',
      title: 'BakeryFlow',
      subtitle: 'B2B Supply Chain & Demand Forecasting Platform',
      category: 'Full-Stack',
      accent: 'terracotta',
      metricHighlight: '91%–95% Day-1 Forecast Accuracy · <45 ms inference',
      shortDescription:
        'Replaced manual phone and WhatsApp ordering for 24–48 hr perishable items with an ARIMA demand forecasting engine, dual JWT portals, atomic PostgreSQL stock locks, and voice-to-cart ordering.',
      techStack: [
        'Python',
        'Django REST Framework',
        'React 19',
        'PostgreSQL',
        'ARIMA(3,1,1)',
        'Recharts',
        'Web Speech API',
        'JWT',
      ],
      githubUrl: 'https://github.com/Ranjith-EJ',
      liveUrl: null,
      caseStudy: {
        problem:
          'B2B bakeries handling 24–48 hr perishable inventory relied on manual phone and WhatsApp orders, causing counting errors, billing disputes, and guesswork during 45% weekend demand surges.',
        solution:
          'Engineered a full-stack React 19 + Django REST platform backed by PostgreSQL atomic stock locks and an automated time-series forecasting pipeline.',
        highlights: [
          {
            title: 'Forecasting Engine',
            detail:
              'Built an ARIMA(3,1,1) + festival/weather pipeline trained on 60-day order logs to produce 7-day forecasts at 91%–95% Day-1 accuracy (11% MAPE) in under 45 ms.',
          },
          {
            title: 'Full-Stack & Voice NLP',
            detail:
              'Implemented 2 JWT-authenticated role portals, atomic PostgreSQL stock locks to prevent overselling, and a Web Speech API voice-to-cart parser.',
          },
          {
            title: 'Dashboards & Tracking',
            detail:
              'Created interactive Recharts 7-day demand visuals, immutable checkout price snapshots, and multi-stage order tracking to eliminate billing disputes.',
          },
        ],
      },
    },
    {
      id: 'careerchance',
      title: 'CareerChance',
      subtitle: 'AI Placement & Assessment Platform',
      category: 'AI / ML',
      accent: 'sage',
      metricHighlight: '85% Role Routing Accuracy · 25+ Career Tracks',
      shortDescription:
        'Automated placement readiness checks, ATS resume scoring, timed multi-language DSA coding tests, and ML-powered IT/Non-IT career roadmaps for students.',
      techStack: [
        'Python',
        'Flask',
        'Scikit-Learn',
        'Random Forest',
        'TF-IDF',
        'SQLite',
        'JavaScript',
      ],
      githubUrl: 'https://github.com/Ranjith-EJ',
      liveUrl: null,
      caseStudy: {
        problem:
          'Students faced career guesswork without objective placement readiness feedback, structured skill roadmaps, or unified aptitude and coding practice.',
        solution:
          'Built a Flask-powered assessment and career intelligence portal combining resume parsing, ML classification, and live timed evaluations.',
        highlights: [
          {
            title: 'ML Career Routing',
            detail:
              'Trained Random Forest and TF-IDF models on assessment scores and parsed resumes (skills, CGPA) to route students into IT/Non-IT roles with 85% accuracy across 25+ career tracks.',
          },
          {
            title: 'Live Assessments',
            detail:
              'Engineered a timed Flask testing portal supporting Aptitude tests and multi-language Data Structures & Algorithms code evaluation.',
          },
          {
            title: 'Resume Parser & Dashboards',
            detail:
              'Extracted skills and CGPA for instant ATS scoring and built 2 secure role dashboards displaying personalized roadmaps and placement probability.',
          },
        ],
      },
    },
  ],

  certifications: [
    {
      title: 'Google AI Bootcamp',
      issuer: 'Build with AI Bootcamp',
      year: '2026',
      detail:
        'Hands-on practice building AI agents, architecting workflows, and integrating generative AI into production-ready systems.',
    },
    {
      title: 'Elite Gold Certificate — Research Methodology & IPR',
      issuer: 'Visvesvaraya Technological University (VTU), Belagavi',
      year: 'Academic',
      detail:
        'Awarded Elite Gold certification for excellence in research methodology and intellectual property rights.',
    },
    {
      title: 'Data Science with Python',
      issuer: 'Introduction to Applied Data Science with Python',
      year: 'Certified',
      detail:
        'Gained hands-on experience in industry-aligned data analysis, preprocessing, and predictive modeling skills.',
    },
    {
      title: 'Website UI/UX Designing using ChatGPT',
      issuer: 'Simplilearn Skillup',
      year: 'July 2026',
      detail:
        'Completed professional certification in modern web UI/UX design workflows and rapid prototyping.',
    },
    {
      title: 'Unstop QuizOff 2026',
      issuer: 'CampusCrew & Unstop',
      year: '2026',
      detail:
        "Participated in India's Biggest AI Quiz, testing AI knowledge against a global pool of 5,25,000+ students.",
    },
  ],
};
