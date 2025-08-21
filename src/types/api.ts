/* API types */

/**
 * Represents a common API response.
 */
export interface ApiResponse<T> {
  status: number;
  data: T;
  message?: string;
}

/**
 * API endpoints enumeration.
 */
export enum ApiEndpoint {
  Login = '/api/login',
  Users = '/api/users',
  Projects = '/api/projects',
  Templates = '/api/templates',
  Components = '/api/components',
  DataSources = '/api/datasources'
}
