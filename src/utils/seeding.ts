import { query } from './database';

export const seedDatabase = async () => {
  try {
    // Example seed
    await query(`INSERT INTO roles (name) VALUES ($1) ON CONFLICT DO NOTHING;`, ['Admin']);
    // Add more seeds here
  } catch (err) {
    console.error('Seeding error:', err);
    throw err;
  }
};