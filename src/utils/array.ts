export const unique = <T>(arr: T[]): T[] => {
  return Array.from(new Set(arr));
};

export const flatten = <T>(arr: T[][]): T[] => {
  return arr.reduce((acc, val) => acc.concat(val), []);
};