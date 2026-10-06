/**
 * MLA (8th edition) formatting for in-text citations and Works Cited entries.
 *
 * Core-element order (MLA 8): Author. Title of source. Title of container,
 * Other contributors, Version, Number, Publisher, Publication date, Location.
 *
 * Conventions applied:
 * - When an organisation is both author and publisher, the entry begins with
 *   the title and the organisation is listed once (as publisher/container).
 * - The publisher is omitted when it is the same as the container (website) name.
 * - URLs are shown without the protocol; access dates are optional in MLA 8.
 * - In-text citations use the first element of the entry (author surname,
 *   organisation, or a shortened title) and add a short title when two works
 *   share the same author.
 */
import { SOURCE_KINDS } from './taxonomy';

export interface Person {
  first: string;
  last: string;
}

export interface Source {
  id: string;
  authors?: Person[];
  org?: string;
  title: string;
  shortTitle?: string;
  standalone?: boolean;
  container?: string;
  publisher?: string;
  date: string;
  url: string;
  accessed?: string;
  kind: keyof typeof SOURCE_KINDS;
  note: string;
}

const MONTHS = ['Jan.', 'Feb.', 'Mar.', 'Apr.', 'May', 'June', 'July', 'Aug.', 'Sept.', 'Oct.', 'Nov.', 'Dec.'];

/** "2024-01-12" → "12 Jan. 2024"; "2024-01" → "Jan. 2024"; "2024" → "2024" */
export function mlaDate(value: string): string {
  const [y, m, d] = value.split('-');
  if (!m) return y;
  const month = MONTHS[Number(m) - 1];
  return d ? `${Number(d)} ${month} ${y}` : `${month} ${y}`;
}

export function tierOf(source: Pick<Source, 'kind'>): 1 | 2 | 3 {
  return SOURCE_KINDS[source.kind];
}

function escape(text: string): string {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function displayUrl(href: string): string {
  return href.replace(/^https?:\/\//, '').replace(/\/$/, '');
}

function endsWithPunctuation(text: string): boolean {
  return /[.?!]$/.test(text);
}

function authorElement(authors: Person[]): string {
  const [first, second] = authors;
  const lead = `${first.last}, ${first.first}`;
  if (authors.length === 1) return lead;
  if (authors.length === 2) return `${lead}, and ${second.first} ${second.last}`;
  return `${lead}, et al`;
}

/** The first element of the entry as plain text (used for sorting and in-text). */
function leadElement(source: Source): { kind: 'author' | 'title'; text: string } {
  if (source.authors?.length) {
    const [a, b] = source.authors;
    if (source.authors.length === 1) return { kind: 'author', text: a.last };
    if (source.authors.length === 2) return { kind: 'author', text: `${a.last} and ${b.last}` };
    return { kind: 'author', text: `${a.last} et al.` };
  }
  if (source.org) return { kind: 'author', text: source.org };
  return { kind: 'title', text: source.title };
}

function shortTitleHtml(source: Source): string {
  const short = source.shortTitle ?? source.title.split(/\s+/).slice(0, 4).join(' ');
  return source.standalone ? `<i>${escape(short)}</i>` : `“${escape(short)}”`;
}

/** Sort key: first element, ignoring leading articles and punctuation. */
export function sortKey(source: Source): string {
  return leadElement(source)
    .text.replace(/^[“"'‘(]+/, '')
    .replace(/^(a|an|the)\s+/i, '')
    .toLowerCase();
}

export function sortSources<T extends Source>(sources: T[]): T[] {
  return [...sources].sort((a, b) => sortKey(a).localeCompare(sortKey(b)) || a.date.localeCompare(b.date));
}

/**
 * Parenthetical in-text citation content, e.g. `BlackRock, “Agrees to Acquire”`
 * or `“GIP Closes Fund V”`. `siblings` are the other sources cited in the same
 * document, used to decide whether a short title is needed to disambiguate.
 */
export function inTextHtml(source: Source, siblings: Source[], locator?: string): string {
  const lead = leadElement(source);
  let body: string;
  if (lead.kind === 'title') {
    body = shortTitleHtml(source);
  } else {
    const shared = siblings.filter((s) => s.id !== source.id && leadElement(s).text === lead.text);
    body = shared.length ? `${escape(lead.text)}, ${shortTitleHtml(source)}` : escape(lead.text);
  }
  return locator ? `${body} ${escape(locator)}` : body;
}

/** Full Works Cited entry as HTML. */
export function worksCitedHtml(source: Source): string {
  const parts: string[] = [];

  if (source.authors?.length) {
    const a = authorElement(source.authors);
    parts.push(`${escape(a)}${a.endsWith('.') ? '' : '.'}`);
  } else if (source.org) {
    parts.push(`${escape(source.org)}${source.org.endsWith('.') ? '' : '.'}`);
  }

  const title = escape(source.title);
  if (source.standalone) {
    parts.push(`<i>${title}</i>${endsWithPunctuation(source.title) ? '' : '.'}`);
  } else {
    parts.push(`“${title}${endsWithPunctuation(source.title) ? '' : '.'}”`);
  }

  const container: string[] = [];
  if (source.container) container.push(`<i>${escape(source.container)}</i>`);
  if (source.publisher && source.publisher !== source.container) container.push(escape(source.publisher));
  container.push(mlaDate(source.date));
  container.push(`<a href="${escape(source.url)}" rel="noopener">${escape(displayUrl(source.url))}</a>`);
  parts.push(`${container.join(', ')}.`);

  if (source.accessed) parts.push(`Accessed ${mlaDate(source.accessed)}.`);

  return parts.join(' ');
}

/** Plain-text MLA entry for "Cite this page". */
export function citeThisPage(opts: { author: string; title: string; site: string; date: Date; url: string }): string {
  const d = opts.date.toISOString().slice(0, 10);
  const [first, ...rest] = opts.author.trim().split(/\s+/);
  const author = rest.length ? `${rest.join(' ')}, ${first}` : first;
  return `${author}. “${opts.title}.” <i>${escape(opts.site)}</i>, ${mlaDate(d)}, ${escape(displayUrl(opts.url))}.`;
}
