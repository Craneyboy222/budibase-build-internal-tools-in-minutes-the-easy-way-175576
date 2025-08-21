/* Configuration */

import * as dotenv from 'dotenv';
dotenv.config();

/**
 * Gets the configuration value for a given key.
 * @param key - The configuration key.
 * @returns {string | undefined} - The configuration value.
 */
export function getConfig(key: string): string | undefined {
  return process.env[key];
}

// Example usage
export const DATABASE_URL = getConfig('DATABASE_URL') || 'postgres://localhost:5432/mydb';
export const JWT_SECRET = getConfig('JWT_SECRET') || 'default_secret';