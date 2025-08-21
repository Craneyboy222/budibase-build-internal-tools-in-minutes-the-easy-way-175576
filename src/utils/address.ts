/* Address utilities */

/**
 * Validates an address object.
 * @param address - The address object.
 * @returns {boolean} - True if valid, false otherwise.
 */
export function isValidAddress(address: { street: string; city: string; state: string; zip: string }): boolean {
  const zipRegex = /^\d{5}(?:[-\s]\d{4})?$/;
  return !!address.street && !!address.city && !!address.state && zipRegex.test(address.zip);
}

/**
 * Formats an address object into a single string.
 * @param address - The address object.
 * @returns {string} - Formatted address string.
 */
export function formatAddress(address: { street: string; city: string; state: string; zip: string }): string {
  return `${address.street}, ${address.city}, ${address.state} ${address.zip}`;
}