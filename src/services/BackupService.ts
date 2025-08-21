import { exec } from 'child_process';
import { config } from '../config';

class BackupService {
  public async backupDatabase() {
    const command = `pg_dump ${config.databaseUrl} > backup.sql`;
    exec(command, (error, stdout, stderr) => {
      if (error) {
        console.error('Error during database backup:', error);
        return;
      }
      console.log('Database backup completed successfully.');
    });
  }
}

export default new BackupService();