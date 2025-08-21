import { exec } from 'child_process';

export const backupDatabase = async () => {
  const backupCommand = `pg_dump -U ${process.env.DB_USER} -h ${process.env.DB_HOST} ${process.env.DB_NAME} > backup.sql`;
  exec(backupCommand, (err, stdout, stderr) => {
    if (err) {
      console.error('Backup error:', stderr);
      throw err;
    }
    console.log('Database backup successful:', stdout);
  });
};