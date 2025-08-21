/* User types */

/**
 * Represents a user in the system.
 */
export interface User {
  id: string;
  username: string;
  email: string;
  roles: Role[];
}

/**
 * Represents a role that can be assigned to a user.
 */
export interface Role {
  id: string;
  name: string;
  permissions: Permission[];
}

/**
 * Represents a permission associated with a role.
 */
export interface Permission {
  id: string;
  action: string;
}
