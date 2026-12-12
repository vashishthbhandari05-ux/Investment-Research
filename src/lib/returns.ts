/**
 * A deliberately simple returns model, shared by the build (static figures)
 * and the browser (interactive calculator).
 *
 * The investor pays `price` today. The business earns `earnings` in the base
 * year, growing at `growth` a year. The investor collects each year's
 * earnings, and at the end of `years` the business is valued at
 * `exitMultiple` × final-year earnings (whether or not it is actually sold).
 * `payout` (default 1) is the share of each year's earnings that reaches the
 * owners as cash; the rest is treated as reinvested in the business.
 */
export interface ReturnsInput {
  price: number;
  earnings: number;
  growth: number;
  years: number;
  exitMultiple: number;
  payout?: number;
}

export interface ReturnsResult {
  collected: number;
  endValue: number;
  total: number;
  moic: number;
  irr: number;
  finalEarnings: number;
}

function npv(rate: number, flows: number[]): number {
  return flows.reduce((sum, cf, t) => sum + cf / Math.pow(1 + rate, t), 0);
}

/** Internal rate of return by bisection; flows[0] is the (negative) outlay. */
export function irr(flows: number[]): number {
  let lo = -0.99;
  let hi = 1.5;
  if (npv(lo, flows) * npv(hi, flows) > 0) return NaN;
  for (let i = 0; i < 200; i++) {
    const mid = (lo + hi) / 2;
    if (npv(lo, flows) * npv(mid, flows) <= 0) hi = mid;
    else lo = mid;
  }
  return (lo + hi) / 2;
}

export function runModel({ price, earnings, growth, years, exitMultiple, payout = 1 }: ReturnsInput): ReturnsResult {
  const flows = [-price];
  let e = earnings;
  let collected = 0;
  for (let y = 1; y <= years; y++) {
    e *= 1 + growth;
    const cash = e * payout;
    collected += cash;
    flows.push(y === years ? cash + e * exitMultiple : cash);
  }
  const endValue = e * exitMultiple;
  const total = collected + endValue;
  return { collected, endValue, total, moic: total / price, irr: irr(flows), finalEarnings: e };
}

export const fmtBn = (v: number, prefix = 'US$') => `${prefix}${v >= 10 ? v.toFixed(1) : v.toFixed(2)}bn`;
export const fmtPct = (v: number, dp = 1) => (Number.isFinite(v) ? `${(v * 100).toFixed(dp)}%` : '—');
export const fmtX = (v: number) => `${v.toFixed(1)}×`;
