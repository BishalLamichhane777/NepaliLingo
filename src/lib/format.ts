/**
 * Formats an integer/number amount in Nepali Rupee bill style: "Rs. 2,450".
 * Uses Indian/Nepali grouping or standard comma grouping consistently with Rs. prefix.
 */
export function formatMoney(amount: number): string {
  const rounded = Math.round(amount);
  const formatted = new Intl.NumberFormat('en-IN').format(rounded);
  return `Rs. ${formatted}`;
}

/**
 * Validates Nepali mobile numbers:
 * Accepts 10-digit numbers starting with 98 or 97 (or 96), optional +977 / 977 prefix, spaces or hyphens.
 */
export function isValidNepaliMobile(raw: string): boolean {
  const digits = raw.replace(/[\s\-()]/g, '').replace(/^\+?977/, '');
  return /^(98|97|96)\d{8}$/.test(digits);
}
