/* Common types */

/**
 * Represents a paginated response.
 */
export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
}

/**
 * Common ID type for entities.
 */
export type EntityId = string;
