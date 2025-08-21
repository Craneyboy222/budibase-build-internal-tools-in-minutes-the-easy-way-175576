export const migrations = [
  {
    name: 'create_users_table',
    up: `CREATE TABLE IF NOT EXISTS users (
          id SERIAL PRIMARY KEY,
          username VARCHAR(100) NOT NULL,
          email VARCHAR(100) NOT NULL UNIQUE,
          password VARCHAR(100) NOT NULL
          );`,
    down: 'DROP TABLE IF EXISTS users;'
  },
  {
    name: 'create_roles_table',
    up: `CREATE TABLE IF NOT EXISTS roles (
          id SERIAL PRIMARY KEY,
          role_name VARCHAR(100) NOT NULL
          );`,
    down: 'DROP TABLE IF EXISTS roles;'
  }
  // Add more migrations here
];