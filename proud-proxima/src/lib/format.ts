// Text that depends on data: counts in headings, numbers, plurals (break-ui).

const words = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten'];
const numberFormat = new Intl.NumberFormat('en-IN');
const plurals = new Intl.PluralRules('en-IN');

/** "Six", "Twelve" → "12": a count written for the start of a sentence. */
export function countWord(n: number): string {
  return words[n] ?? numberFormat.format(n);
}

/** Picks the singular or plural form for a count. */
export function plural(n: number, one: string, other: string): string {
  return plurals.select(n) === 'one' ? one : other;
}

export function formatNumber(n: number): string {
  return numberFormat.format(n);
}

/** wa.me link, optionally with a prefilled message. */
export function whatsappLink(number: string, text?: string): string {
  const base = `https://wa.me/${number}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}
