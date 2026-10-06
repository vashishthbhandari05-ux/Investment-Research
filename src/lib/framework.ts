/**
 * The twelve-point analytical framework applied to every case study, and
 * where each point appears on a case-study page.
 */
export const FRAMEWORK = [
  {
    group: 'The transaction',
    items: [
      { n: 1, title: 'Investor', where: 'Fact sheet', text: 'Who is investing, their scale and their existing business model.' },
      { n: 2, title: 'Target', where: 'Fact sheet', text: 'The company or asset acquired, and the stake taken.' },
      { n: 3, title: 'Date and transaction type', where: 'Fact sheet', text: 'Announcement and completion dates, and the form of the transaction.' },
      { n: 4, title: 'Size', where: 'Fact sheet · §2', text: 'Headline value, consideration and how the price was paid.' },
      { n: 5, title: 'What the target does', where: '§1', text: 'Business model, revenue drivers and competitive position.' },
    ],
  },
  {
    group: 'The reasoning',
    items: [
      { n: 6, title: 'Why the investor acted', where: '§3', text: 'The investor’s own motives: returns, capabilities, timing.' },
      { n: 7, title: 'Strategic rationale', where: '§4', text: 'Industry context and how the deal changes the investor’s position.' },
      { n: 8, title: 'Strategy represented', where: '§5', text: 'Classification against a fixed strategy taxonomy.' },
    ],
  },
  {
    group: 'The judgement',
    items: [
      { n: 9, title: 'Opportunities', where: '§6', text: 'Sources of upside, separating disclosed facts from potential synergies.' },
      { n: 10, title: 'Key risks', where: '§7', text: 'A rated risk register with likelihood and impact.' },
      { n: 11, title: 'Independent analysis', where: '§8', text: 'Valuation, thesis-versus-evidence, counter-argument and conclusion.' },
      { n: 12, title: 'Sources and evidence', where: '§10', text: 'MLA Works Cited with source tier and annotation for every entry.' },
    ],
  },
] as const;
