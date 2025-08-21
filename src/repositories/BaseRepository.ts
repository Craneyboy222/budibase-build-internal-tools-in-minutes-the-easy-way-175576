import { Pool } from 'pg';

class BaseRepository {
  protected pool: Pool;
  protected tableName: string;

  constructor(pool: Pool, tableName: string) {
    this.pool = pool;
    this.tableName = tableName;
  }

  async findAll() {
    try {
      const result = await this.pool.query(`SELECT * FROM ${this.tableName}`);
      return result.rows;
    } catch (error) {
      console.error(`Error fetching all from ${this.tableName}:`, error);
      throw error;
    }
  }

  async findById(id: string) {
    try {
      const result = await this.pool.query(`SELECT * FROM ${this.tableName} WHERE id = $1`, [id]);
      return result.rows[0];
    } catch (error) {
      console.error(`Error fetching by ID from ${this.tableName}:`, error);
      throw error;
    }
  }

  async create(data: any) {
    // Implementation depends on the structure of data
  }

  async update(id: string, data: any) {
    // Implementation depends on the structure of data
  }

  async delete(id: string) {
    try {
      await this.pool.query(`DELETE FROM ${this.tableName} WHERE id = $1`, [id]);
    } catch (error) {
      console.error(`Error deleting from ${this.tableName}:`, error);
      throw error;
    }
  }
}

export { BaseRepository };