export const formatPrice = (v) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(v);

export const toTitleCase = (str = '') =>
  str.replace(/\b\w/g, (c) => c.toUpperCase());

export function getPaginationRange(current, total) {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const pages = [];
  const seen  = new Set();
  const add   = (n) => { if (!seen.has(n)) { seen.add(n); pages.push(n); } };
  add(1);
  if (current > 3) pages.push('...');
  for (let i = Math.max(2, current - 1); i <= Math.min(total - 1, current + 1); i++) add(i);
  if (current < total - 2) pages.push('...');
  add(total);
  return pages;
}

export const clamp = (v, min, max) => Math.min(Math.max(v, min), max);
