/* Analytics utilities */

import { v4 as uuidv4 } from 'uuid';

/**
 * Tracks an analytics event.
 * @param eventName - The name of the event.
 * @param data - Additional event data.
 */
export function trackEvent(eventName: string, data: Record<string, any>): void {
  console.log(`Tracking event: ${eventName}`, data);
  // Here you would send data to an analytics endpoint
}

/**
 * Generates a unique session ID for analytics tracking.
 * @returns {string} - Session ID.
 */
export function generateSessionId(): string {
  return uuidv4();
}