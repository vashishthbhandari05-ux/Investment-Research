import { inTextHtml, type Source } from './mla';

/**
 * Sources for the page currently being rendered. Case-study pages register
 * their source list in `Astro.locals` before rendering MDX content, so that
 * <Cite /> can resolve ids without the author repeating the list.
 */
export function pageSources(locals: App.Locals): Source[] {
  const sources = locals.sources;
  if (!sources) throw new Error('<Cite> used on a page that has not registered its sources.');
  return sources;
}

export function resolve(sources: Source[], id: string): Source {
  const source = sources.find((s) => s.id === id);
  if (!source) throw new Error(`Unknown source id "${id}". Add it to the case study's \`sources\` list.`);
  return source;
}

export function sourceAnchor(id: string): string {
  return `src-${id}`;
}

/** Parenthetical MLA citation as HTML, linking to the Works Cited entry. */
export function citationHtml(sources: Source[], ids: string[], locator?: string): string {
  const inner = ids
    .map((id) => {
      const source = resolve(sources, id);
      return `<a href="#${sourceAnchor(id)}">${inTextHtml(source, sources, locator)}</a>`;
    })
    .join('; ');
  return `<span class="cite">(${inner})</span>`;
}
