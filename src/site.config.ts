/**
 * Site-wide settings. Personal details are placeholders until the author
 * supplies final information — search for "[" to find every placeholder.
 */
export const SITE = {
  title: 'Institutional Investment Research',
  tagline: 'Independent case studies of major institutional investments',
  description:
    'An independent research portfolio analysing major recent investments and acquisitions by large institutional investors: the transaction, the strategic rationale, the risks, and an evidence-based assessment.',
  lang: 'en-GB',
};

export const AUTHOR = {
  name: '[Your Name]',
  school: '[School Name]',
  level: 'Grade 12',
  intendedCourse: '[Intended Course]',
  email: '[email@example.com]',
  links: [
    { label: 'LinkedIn', href: '[https://www.linkedin.com/in/your-profile]' },
    { label: 'GitHub', href: 'https://github.com/vashishthbhandari05-ux' },
  ],
};

/** Case studies planned for the research programme but not yet published. */
export const PLANNED_STUDIES = [
  { investor: 'Blackstone', target: 'AirTrunk', theme: 'Digital infrastructure' },
  { investor: 'KKR', target: 'FiberCop (Telecom Italia NetCo)', theme: 'Infrastructure carve-out' },
  { investor: 'Apollo', target: 'Intel Fab 34 joint venture', theme: 'Structured capital' },
  { investor: 'Berkshire Hathaway', target: 'OxyChem', theme: 'Conglomerate acquisition' },
];
