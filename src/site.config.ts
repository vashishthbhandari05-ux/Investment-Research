/** Site-wide settings. */
export const SITE = {
  title: 'Institutional Investment Research',
  tagline: 'Five major institutional investments, analysed',
  description:
    'An independent research portfolio analysing five major investments by large institutional investors: the competitive advantage behind each deal, whether it is financially viable, the returns it could plausibly earn, and the risks.',
  lang: 'en-GB',
};

export const AUTHOR = {
  name: 'Vashishth Bhandari',
  level: 'Grade 12',
  email: 'Vashishthbhandari2009@gmail.com',
};

/**
 * The five investments, one per tab, in the order they appear in the
 * navigation. `study` is the id of the case-study file once it is published.
 */
export const TABS = [
  {
    slug: 'blackrock',
    investor: 'BlackRock',
    target: 'Global Infrastructure Partners',
    theme: 'Buying an infrastructure investment firm',
    study: 'blackrock-global-infrastructure-partners',
  },
  {
    slug: 'berkshire',
    investor: 'Berkshire Hathaway',
    target: 'OxyChem',
    theme: 'Buying a whole chemicals business to own indefinitely',
    study: 'berkshire-hathaway-oxychem',
  },
  {
    slug: 'blackstone',
    investor: 'Blackstone',
    target: 'AirTrunk',
    theme: 'Data centres for cloud and AI demand',
    study: 'blackstone-airtrunk',
  },
  {
    slug: 'kkr',
    investor: 'KKR',
    target: 'FiberCop',
    theme: 'Italy’s national fixed-line network',
    study: 'kkr-fibercop',
  },
  {
    slug: 'apollo',
    investor: 'Apollo',
    target: 'Intel Fab 34 joint venture',
    theme: 'Financing a semiconductor factory',
    study: 'apollo-intel-fab34',
  },
] as const satisfies readonly { slug: string; investor: string; target: string; theme: string; study?: string }[];

export type Tab = (typeof TABS)[number];
