/** Strips spaces, dashes and the +91 / 91 / 0 prefixes so the 10-digit core number remains. */
export function normalizeIndianMobile(value: string): string {
  let digits = value.replace(/[\s\-()]/g, "");
  if (digits.startsWith("+91")) digits = digits.slice(3);
  else if (digits.startsWith("91") && digits.length === 12) digits = digits.slice(2);
  else if (digits.startsWith("0") && digits.length === 11) digits = digits.slice(1);
  return digits;
}

/** Valid Indian mobile: 10 digits, starting with 6, 7, 8 or 9. */
export function isValidIndianMobile(value: string): boolean {
  return /^[6-9]\d{9}$/.test(normalizeIndianMobile(value));
}
