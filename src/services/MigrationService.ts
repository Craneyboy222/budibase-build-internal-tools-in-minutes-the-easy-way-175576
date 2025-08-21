import DatabaseService from './DatabaseService';
import { migrations } from '../lib/migrations';

class MigrationService {
  public async runMigrations() {
    for (const migration of migrations) {
      try {
        await DatabaseService.query(migration.up);
        console.log(`Migration ${migration.name} applied successfully.`);
      } catch (error) {
        console.error(`Error applying migration ${migration.name}:`, error);
        throw error;
      }
    }
  }
}

export default new MigrationService();