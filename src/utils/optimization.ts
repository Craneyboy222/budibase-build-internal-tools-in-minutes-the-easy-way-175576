import { Pool } from 'pg';

const pool = new Pool({
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
});

export const queryDatabase = async (query: string, params: any[]) => {
  const client = await pool.connect();
  try {
    const res = await client.query(query, params);
    return res.rows;
  } finally {
    client.release();
  }
};

export const optimizeQuery = (query: string) => {
  // Implement query optimization logic here
  return query;
};