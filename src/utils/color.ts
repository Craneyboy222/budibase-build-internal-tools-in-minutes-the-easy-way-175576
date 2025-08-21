/* Color utilities */

/**
 * Converts a hex color to an RGB object.
 * @param hex - The hex color string.
 * @returns {object} - RGB representation.
 */
export function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const match = hex.match(/^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i);
  if (!match) {
    throw new Error('Invalid hex color');
  }
  return {
    r: parseInt(match[1], 16),
    g: parseInt(match[2], 16),
    b: parseInt(match[3], 16)
  };
}

/**
 * Converts an RGB object to a hex color string.
 * @param rgb - The RGB object.
 * @returns {string} - Hex color string.
 */
export function rgbToHex(rgb: { r: number; g: number; b: number }): string {
  return '#' + ((1 << 24) + (rgb.r << 16) + (rgb.g << 8) + rgb.b).toString(16).slice(1);
}