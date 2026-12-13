import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { SECTORS, SOURCE_KINDS, STRATEGY_NAMES, TRANSACTION_TYPES, VERDICT_SCALE } from './lib/taxonomy';

const isoDate = z.string().regex(/^\d{4}(-\d{2}(-\d{2})?)?$/, 'Use YYYY, YYYY-MM or YYYY-MM-DD');

const person = z.object({ first: z.string(), last: z.string() });

const source = z
  .object({
    id: z.string().regex(/^[a-z0-9-]+$/, 'Source ids are lowercase-kebab-case'),
    /** Named individual author(s). */
    authors: z.array(person).min(1).optional(),
    /** Corporate author, only when it differs from the publisher/container. */
    org: z.string().optional(),
    title: z.string(),
    /** Shortened title for in-text citations (MLA). */
    shortTitle: z.string().optional(),
    /** Italicise the title (independent work such as a report or PDF). */
    standalone: z.boolean().default(false),
    /** Website, periodical or database containing the source. */
    container: z.string().optional(),
    publisher: z.string().optional(),
    date: isoDate,
    url: z.url(),
    /** Optional in MLA 8; record once the source has been checked. */
    accessed: isoDate.optional(),
    kind: z.enum(Object.keys(SOURCE_KINDS) as [keyof typeof SOURCE_KINDS, ...(keyof typeof SOURCE_KINDS)[]]),
    /** Annotation: what this source is used to establish. */
    note: z.string(),
  })
  .refine((s) => !(s.authors && s.org), 'Use either authors or org, not both');

const risk = z.object({
  id: z.string().regex(/^R\d+$/),
  title: z.string(),
  likelihood: z.number().int().min(1).max(3),
  impact: z.number().int().min(1).max(3),
  summary: z.string(),
});

const caseStudies = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/case-studies' }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string(),
    abstract: z.string().min(200).max(1200),
    investor: reference('investors'),
    target: z.object({
      name: z.string(),
      shortName: z.string(),
      description: z.string(),
      headquarters: z.string(),
      founded: z.string().optional(),
    }),
    deal: z.object({
      type: z.enum(TRANSACTION_TYPES),
      announced: z.coerce.date(),
      completed: z.coerce.date().optional(),
      /** Shown instead of a date when only the period of completion is known. */
      completedNote: z.string().optional(),
      status: z.enum(['Completed', 'Pending', 'Terminated']),
      stake: z.string(),
      consideration: z.string(),
      /** Headline value in US$ billions, used for comparisons across studies. */
      valueUsdBn: z.number().positive(),
      valueLabel: z.string(),
      valueBasis: z.string(),
    }),
    strategy: z.object({
      primary: z.enum(STRATEGY_NAMES),
      secondary: z.array(z.enum(STRATEGY_NAMES)).default([]),
    }),
    sector: z.enum(SECTORS),
    region: z.string(),
    keyFigures: z
      .array(z.object({ value: z.string(), label: z.string(), source: z.string().optional() }))
      .min(2)
      .max(4),
    risks: z.array(risk).min(3),
    /** Overall judgement shown on the Verdict scale and the home page. */
    verdict: z.object({
      rating: z.enum(VERDICT_SCALE),
      summary: z.string().max(220),
    }),
    /** Overall confidence in the independent assessment. */
    confidence: z.enum(['Low', 'Moderate', 'Moderate–high', 'High']),
    published: z.coerce.date(),
    updated: z.coerce.date().optional(),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
    sources: z.array(source).min(6),
  }),
});

const investors = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/investors' }),
  schema: z.object({
    name: z.string(),
    legalName: z.string(),
    type: z.string(),
    founded: z.string(),
    headquarters: z.string(),
    ticker: z.string().optional(),
    aum: z.object({
      /** What the headline figure measures; asset managers report AUM, others may not. */
      label: z.string().default('Assets under management'),
      value: z.string(),
      asOf: z.string(),
      sourceId: z.string(),
    }),
    summary: z.string(),
  }),
});

export const collections = { caseStudies, investors };
