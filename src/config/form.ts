export const FORM_CONFIG = {
  validation: {
    emailRegex: /^[a-zA-Z0-9+_.-]+@[a-zA-Z0-9.-]+$/,
    passwordMinLength: 8,
    passwordMaxLength: 128
  },
  submission: {
    retryAttempts: 3, // Number of retries for form submission
    timeout: 5000 // Timeout for form submission in milliseconds
  }
};