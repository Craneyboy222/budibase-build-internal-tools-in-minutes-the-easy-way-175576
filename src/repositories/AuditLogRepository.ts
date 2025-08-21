import { Pool } from 'pg';
import { BaseRepository } from './BaseRepository';

class AuditLogRepository extends BaseRepository {
  constructor(pool: Pool) {
    super(pool, 'ActivityLogs');
  }

  async logUserAction(userId: string, action: string) {
    try {
      const result = await this.pool.query(
        'INSERT INTO ActivityLogs (user_id, action, timestamp) VALUES ($1, $2, CURRENT_TIMESTAMP) RETURNING *',
        [userId, action]
      );
      return result.rows[0];
    } catch (error) {
      console.error('Error logging user action:', error);
      throw error;
    }
  }
}

export default AuditLogRepository;