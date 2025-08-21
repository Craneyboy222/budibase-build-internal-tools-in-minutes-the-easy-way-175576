/* Authentication types */

/**
 * Represents the login request payload.
 */
export interface LoginRequest {
  username: string;
  password: string;
}

/**
 * Represents the response from the login API.
 */
export interface LoginResponse {
  token: string;
  user: User;
}

/**
 * Represents the authentication token payload.
 */
export interface AuthTokenPayload {
  userId: string;
  username: string;
  roles: string[];
}
