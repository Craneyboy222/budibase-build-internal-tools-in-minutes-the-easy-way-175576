import { seedDatabase } from '../utils/seeding';

export const runSeeding = async () => {
  try {
    console.log('Starting database seeding...');
    await seedDatabase();
    console.log('Seeding completed successfully.');
  } catch (err) {
    console.error('Seeding failed:', err);
  }
};