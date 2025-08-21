import DatabaseService from './DatabaseService';

class SeedingService {
  public async seedDatabase() {
    const seedData = [
      // Define seed data here
    ];

    for (const item of seedData) {
      try {
        await DatabaseService.query(item.insertQuery, item.params);
        console.log('Data seeded successfully.');
      } catch (error) {
        console.error('Error seeding data:', error);
        throw error;
      }
    }
  }
}

export default new SeedingService();