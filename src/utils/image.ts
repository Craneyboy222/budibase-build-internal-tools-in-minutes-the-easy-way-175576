/* Image utilities */

/**
 * Async function to load an image.
 * @param src - The image source URL.
 * @returns {Promise<HTMLImageElement>} - Loaded image element.
 */
export function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Failed to load image at ' + src));
    img.src = src;
  });
}

/**
 * Resizes an image to the specified dimensions.
 * @param img - The image element.
 * @param width - Desired width.
 * @param height - Desired height.
 * @returns {HTMLCanvasElement} - Resized image as a canvas.
 */
export function resizeImage(img: HTMLImageElement, width: number, height: number): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Failed to get canvas context');
  ctx.drawImage(img, 0, 0, width, height);
  return canvas;
}