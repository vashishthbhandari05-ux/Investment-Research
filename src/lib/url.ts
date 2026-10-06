/** Prefix an internal path with the configured base (GitHub Pages sub-path). */
export function url(path = '/'): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const clean = path.startsWith('/') ? path : `/${path}`;
  const withSlash = clean.includes('#') || clean.endsWith('/') ? clean : `${clean}/`;
  return `${base}${withSlash}`;
}

/** True when `current` is `path` or a child of it. */
export function isActive(current: string, path: string): boolean {
  const target = url(path);
  return path === '/' ? current === target : current.startsWith(target);
}
