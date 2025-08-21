import { Pool } from 'pg';
import { logger } from './logger';

const pool = new Pool({
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
});

export async function query(text: string, params?: any[]): Promise<any> {
  const start = Date.now();
  try {
    const res = await pool.query(text, params);
    const duration = Date.now() - start;
    logger.info('executed query', { text, duration, rows: res.rowCount });
    return res;
  } catch (err) {
    logger.error('query error', err);
    throw err;
  }
}

export function getClient() {
  return pool.connect();
}