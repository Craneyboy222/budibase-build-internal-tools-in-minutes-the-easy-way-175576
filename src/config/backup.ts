export const BACKUP_CONFIG = {
  frequency: 'daily', // Options: hourly, daily, weekly
  time: '02:00', // UTC time for backup execution
  retentionPeriod: 30, // Retain backups for 30 days
  storageLocation: 's3://my-enterprise-backups',
  encryption: true, // Enable encryption for backups
  notificationEmail: 'admin@enterprise.com' // Email to notify on backup status
};