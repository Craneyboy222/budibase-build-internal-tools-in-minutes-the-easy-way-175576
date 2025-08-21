/* Error types */

/**
 * Represents a standard error response from the API.
 */
export interface ApiError {
  status: number;
  message: string;
  errors?: ValidationErrors;
}

/**
 * Represents an error encountered during authentication.
 */
export interface AuthError {
  status: number;
  message: string;
}
