import { Pool } from 'pg';
import { Env } from './env';

export const pool = new Pool({
  connectionString: Env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false
  }
});