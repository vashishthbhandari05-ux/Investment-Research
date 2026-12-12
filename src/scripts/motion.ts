/**
 * Subtle entrance animations: content fades in as it scrolls into view,
 * chart bars grow, and key numbers count up. Nothing runs when the visitor
 * prefers reduced motion, and everything is visible without JavaScript.
 */
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const REVEAL = [
  '[data-reveal]',
  '.prose > h2',
  '.prose > h3',
  '.prose > .figure',
  '.prose > figure',
  '.prose > .table-wrap',
  '.prose > aside',
  '.prose > .tool',
].join(',');

function countUp(el: HTMLElement) {
  const text = el.textContent ?? '';
  const match = text.match(/(\d[\d,]*\.?\d*)/);
  if (!match || match.index === undefined) return;
  const raw = match[1];
  const target = parseFloat(raw.replace(/,/g, ''));
  const decimals = raw.includes('.') ? raw.split('.')[1].length : 0;
  const before = text.slice(0, match.index);
  const after = text.slice(match.index + raw.length);
  const duration = 1100;
  const start = performance.now();
  el.setAttribute('aria-label', text);
  const frame = (now: number) => {
    const t = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - t, 3);
    const value = (target * eased).toLocaleString('en-GB', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    });
    el.textContent = `${before}${value}${after}`;
    if (t < 1) requestAnimationFrame(frame);
    else el.textContent = text;
  };
  requestAnimationFrame(frame);
}

function init() {
  if (reduce || !('IntersectionObserver' in window)) return;
  const root = document.documentElement;
  root.classList.add('motion');

  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target as HTMLElement;
        el.classList.add('in');
        el.querySelectorAll<HTMLElement>('[data-countup]').forEach(countUp);
        if (el.hasAttribute('data-countup')) countUp(el);
        io.unobserve(el);
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
  );

  document.querySelectorAll<HTMLElement>(REVEAL).forEach((el) => {
    el.classList.add('rv');
    io.observe(el);
  });
}

init();
