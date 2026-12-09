export function cleanBarcode(input: string): string {
  return input.replace(/\D/g, '');
}

/** UPC-A and EAN-13 spell the same product with and without a leading zero, so codes compare as GTIN-14. */
export function sameBarcode(a: string, b: string): boolean {
  return !!a && !!b && a.padStart(14, '0') === b.padStart(14, '0');
}

/** EAN-8, UPC-E (6 to 8 digits), UPC-A, EAN-13 and GTIN-14 all fit in 6 to 14 digits. */
export function isPlausibleBarcode(code: string): boolean {
  return /^\d{6,14}$/.test(code);
}
