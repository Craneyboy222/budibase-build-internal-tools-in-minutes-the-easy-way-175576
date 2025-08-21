/* Object utilities */

/**
 * Deeply merges two objects.
 * @param target - The target object.
 * @param source - The source object.
 * @returns {object} - Merged object.
 */
export function deepMerge(target: any, source: any): any {
  if (typeof target !== 'object' || typeof source !== 'object') {
    throw new Error('Both target and source must be objects');
  }
  for (const key in source) {
    if (source[key] instanceof Object) {
      target[key] = deepMerge(target[key] || {}, source[key]);
    } else {
      target[key] = source[key];
    }
  }
  return target;
}

/**
 * Safely access nested properties of an object.
 * @param obj - The object to query.
 * @param path - The path of the property to get.
 * @returns {*|undefined} - Returns the resolved value or undefined if path doesn't exist.
 */
export function getNestedProperty(obj: any, path: string): any {
  return path.split('.').reduce((acc, part) => acc && acc[part], obj);
}