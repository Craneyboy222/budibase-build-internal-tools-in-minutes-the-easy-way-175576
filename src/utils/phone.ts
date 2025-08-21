/* Phone utilities */

/**
 * Formats a phone number to a standard format.
 * @param phone - The phone number string.
 * @returns {string} - Formatted phone number.
 */
export function formatPhoneNumber(phone: string): string {
  const clean = ('' + phone).replace(/\D/g, '');
  const match = clean.match(/^(\d{3})(\d{3})(\d{4})$/);
  if (match) {
    return '(' + match[1] + ') ' + match[2] + '-' + match[3];
  }
  throw new Error('Invalid phone number format');
}

/**
 * Validates a phone number.
 * @param phone - The phone number string.
 * @returns {boolean} - True if valid, false otherwise.
 */
export function isValidPhoneNumber(phone: string): boolean {
  const phoneRegex = /^\(\d{3}\) \d{3}-\d{4}$/;
  return phoneRegex.test(phone);
}