/**
 * Controlled vocabularies used by the content schema. Keeping these fixed
 * means every case study is classified the same way, and the Methodology
 * page can explain each term.
 */

export const STRATEGIES = {
  'Platform acquisition':
    'An investment manager acquires another manager to add capabilities, fee-earning assets and investment teams, rather than buying an operating business.',
  Infrastructure:
    'Long-life physical assets providing essential services (energy, transport, utilities, digital networks), typically with contracted or regulated cash flows.',
  'Digital infrastructure':
    'Data centres, fibre networks, towers and related power assets that support data storage, cloud computing and artificial intelligence workloads.',
  'Leveraged buyout':
    'Acquisition of a controlling stake funded substantially with debt, with returns generated through operational improvement, cash generation and exit.',
  'Corporate carve-out':
    'Acquisition of a division or asset separated from a larger parent company, often accompanied by a transitional services arrangement.',
  'Structured / hybrid capital':
    'Bespoke financing that sits between conventional debt and equity, such as joint-venture equity or preferred instruments, tailored to a counterparty’s balance-sheet needs.',
  'Long-term strategic acquisition':
    'Purchase of a whole business intended to be held indefinitely, valued for durable cash generation rather than a planned exit.',
  'Private credit':
    'Direct lending and other non-bank credit provided by investment funds rather than through public bond or syndicated loan markets.',
} as const;

export type Strategy = keyof typeof STRATEGIES;
export const STRATEGY_NAMES = Object.keys(STRATEGIES) as [Strategy, ...Strategy[]];

export const TRANSACTION_TYPES = [
  'Acquisition of 100%',
  'Majority acquisition',
  'Minority stake',
  'Joint venture',
  'Take-private',
  'Carve-out acquisition',
] as const;

export const SECTORS = [
  'Asset management',
  'Data centres',
  'Telecommunications',
  'Semiconductors',
  'Chemicals',
  'Energy',
  'Consumer',
  'Transport',
] as const;

export const SOURCE_KINDS = {
  'Regulatory filing': 1,
  'Company release': 1,
  'Investor presentation': 1,
  'Official statement': 1,
  'Earnings call transcript': 2,
  'News report': 2,
  'Industry press': 2,
  'Commentary / advocacy': 3,
} as const;

export const SOURCE_TIERS = {
  1: {
    label: 'Tier 1 — Primary',
    description:
      'Regulatory filings, company press releases, investor presentations and official statements. Used for transaction terms and anything the parties themselves state.',
  },
  2: {
    label: 'Tier 2 — Reputable secondary',
    description:
      'Established financial and industry press, and earnings-call transcripts. Used for context, market reaction and developments not covered by primary documents.',
  },
  3: {
    label: 'Tier 3 — Commentary',
    description:
      'Advocacy groups, opinion and independent analysis. Used only to represent a viewpoint, never as sole support for a factual claim.',
  },
} as const;

/** Qualitative scale used in every risk assessment. */
export const RISK_SCALE = {
  1: 'Low',
  2: 'Moderate',
  3: 'High',
} as const;

/** Five-point scale for the overall verdict on each investment. */
export const VERDICT_SCALE = ['Overpaid', 'Expensive', 'Fair', 'Good', 'Excellent'] as const;
export type VerdictRating = (typeof VERDICT_SCALE)[number];
