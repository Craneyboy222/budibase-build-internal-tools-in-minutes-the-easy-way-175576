import { schedule } from 'node-cron';
import { exec } from 'child_process';

/**
 * Backup Service: Automates database backups.
 */
export class BackupService {
  constructor() {
    this.scheduleBackups();
  }

  scheduleBackups() {
    schedule('0 0 * * *', () => {
      this.performBackup();
    });
  }

  performBackup() {
    const backupCommand = 'pg_dump -U postgres -d yourdatabase -F c -b -v -f /backups/dbBackup.tar';

    exec(backupCommand, (error, stdout, stderr) => {
      if (error) {
        console.error('Backup error:', error);
        return;
      }
      console.log('Backup success:', stdout);
    });
  }
}