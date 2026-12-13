# Institutional Investment Research

An independent research portfolio analysing five major investments by large institutional
investors (BlackRock, Blackstone, KKR, Apollo and Berkshire Hathaway), one per tab. Each tab
answers the same six questions (Snapshot, Competitive advantage, Viability, Expected returns,
Risks, Verdict) with charts and interactive tools, and cites its sources in MLA (8th edition).

Built with [Astro](https://astro.build) as a static site and deployed to GitHub Pages.

## Commands

| Command | Action |
| --- | --- |
| `npm install` | Install dependencies |
| `npm run dev` | Local development server at `localhost:4321/Investment-Research/` |
| `npm run build` | Validate content, then build the static site into `dist/` |
| `npm run preview` | Serve the built site locally |
| `npm run validate` | Run the editorial content checks only |
| `npm run check` | Type-check the project |

## Project structure

```
src/
  content/
    case-studies/*.mdx   One file per case study (frontmatter + analysis)
    investors/*.json     Investor profiles
  content.config.ts      Content schema: required fields, controlled vocabularies
  components/            Fact sheet, citations, Works Cited, charts, risk matrix, timeline…
  layouts/               Base page layout
  pages/                 Home, Research, case-study template, Methodology, Sources, About
  lib/                   MLA formatting, taxonomy, analytical framework, helpers
  styles/                Design tokens, global typography, print stylesheet
  site.config.ts         Site title, author details (placeholders), planned studies
scripts/validate-content.mjs   Build-time editorial checks
docs/SOURCE-VERIFICATION.md    Checklist of sources to confirm before sharing
```

## Adding a case study

1. Create `src/content/case-studies/<slug>.mdx`. Copy the frontmatter structure of the existing study.
2. Add the investor to `src/content/investors/` if it is new.
3. Write the body with these `##` sections, in this order: Snapshot, Competitive advantage,
   Viability, Expected returns, Risks, Verdict (defined in `src/lib/framework.ts`). The Sources
   list is generated from the `sources` frontmatter. Set `verdict.rating` to one of Overpaid,
   Expensive, Fair, Good, Excellent.
4. Cite with `<Cite id="source-id" />`. Mark the author’s own reasoning with
   `<Callout type="interpretation">…</Callout>`.
5. Run `npm run build`. The build fails if a section is missing, a citation does not resolve, a
   listed source is never cited, or fewer than three Tier 1 sources are used.
6. Add `study: '<slug>'` to the matching entry in `TABS` in `src/site.config.ts`. The tab then
   shows the full analysis instead of the “In preparation” outline.

Available components in MDX: `Cite`, `Callout`, `RiskMatrix`, `BarChart`, `ColumnChart`,
`StackedBar`, `Timeline`, `Assessment`, `MoatScorecard`, `ReturnsCalculator`, `FeeCalculator`.
The returns model lives in `src/lib/returns.ts`; animations in `src/scripts/motion.ts` (switched
off automatically for visitors who prefer reduced motion).

## Personal details

The author’s name, school, intended course, email and LinkedIn URL are placeholders in
`src/site.config.ts` (search for `[`). They appear in the header byline, footer, About page and
“Cite this case study” box.

## Deployment

`.github/workflows/deploy.yml` builds the site on every pull request and deploys `main` to GitHub
Pages. To enable deployment, go to the repository’s **Settings → Pages** and set **Source** to
**GitHub Actions**. The site will then be served at
`https://vashishthbhandari05-ux.github.io/Investment-Research/`.
