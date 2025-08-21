/* Validation types */

/**
 * Represents a validation error for a specific field.
 */
export interface ValidationError {
  field: string;
  message: string;
}

/**
 * Represents a collection of validation errors.
 */
export interface ValidationErrors {
  [field: string]: string[];
}
