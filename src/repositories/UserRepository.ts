import { Pool } from 'pg';
import { BaseRepository } from './BaseRepository';

class UserRepository extends BaseRepository {
  constructor(pool: Pool) {
    super(pool, 'Users');
  }

  async findByEmail(email: string) {
    try {
      const result = await this.pool.query('SELECT * FROM Users WHERE email = $1', [email]);
      return result.rows[0];
    } catch (error) {
      console.error('Error finding user by email:', error);
      throw error;
    }
  }
}

export default UserRepository;