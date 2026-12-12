/**
 * The six questions every investment tab answers, in order. The headings in
 * each case-study file must match `heading` exactly (checked at build time).
 */
export const FRAMEWORK = [
  {
    n: 1,
    heading: 'Snapshot',
    question: 'What was bought, and why?',
    text: 'The investor, the business acquired, the price and how it was paid, and the investor’s stated reasons.',
    visual: 'Key figures, payment breakdown, timeline',
  },
  {
    n: 2,
    heading: 'Competitive advantage',
    question: 'What protects the business from competitors?',
    text: 'The sources of durable advantage (scale, switching costs, scarce assets, regulation, networks) and what the investor adds.',
    visual: 'Moat scorecard, peer comparison',
  },
  {
    n: 3,
    heading: 'Viability',
    question: 'Can the business pay for itself and grow?',
    text: 'Earnings, growth record, financing and the cost of the deal to the investor’s own balance sheet.',
    visual: 'Financial charts, deal-specific tool',
  },
  {
    n: 4,
    heading: 'Expected returns',
    question: 'How much could the investor make?',
    text: 'A transparent scenario model: price paid, cash earned, value at the end of the period, annual return and money multiple.',
    visual: 'Interactive returns calculator',
  },
  {
    n: 5,
    heading: 'Risks',
    question: 'What could go wrong?',
    text: 'A rated risk register, each risk scored for likelihood and impact over about five years.',
    visual: 'Risk matrix',
  },
  {
    n: 6,
    heading: 'Verdict',
    question: 'Was it a good investment?',
    text: 'A conclusion on a five-point scale, the evidence for and against, and what would change the view.',
    visual: 'Verdict scale, thesis-versus-evidence table',
  },
] as const;
