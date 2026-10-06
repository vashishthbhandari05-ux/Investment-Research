import { getCollection, getEntry, type CollectionEntry } from 'astro:content';

export type Study = CollectionEntry<'caseStudies'>;
export type Investor = CollectionEntry<'investors'>;
export type StudyWithInvestor = Study & { investor: Investor['data'] };

/** Published case studies, most recently announced transaction first. */
export async function getStudies(): Promise<StudyWithInvestor[]> {
  const all = await getCollection('caseStudies', ({ data }) => import.meta.env.DEV || !data.draft);
  const withInvestors = await Promise.all(
    all.map(async (study) => {
      const investor = await getEntry(study.data.investor);
      if (!investor) throw new Error(`Case study "${study.id}" references an unknown investor.`);
      return Object.assign(study, { investor: investor.data });
    }),
  );
  return withInvestors.sort((a, b) => b.data.deal.announced.getTime() - a.data.deal.announced.getTime());
}
