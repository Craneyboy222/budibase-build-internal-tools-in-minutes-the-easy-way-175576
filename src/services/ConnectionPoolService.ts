import { Pool } from 'pg';
import { config } from '../config';

class ConnectionPoolService {
  private pool: Pool;

  constructor() {
    this.pool = new Pool({
      connectionString: config.databaseUrl,
      max: 20,
      idleTimeoutMillis: 30000,
      connectionTimeoutMillis: 2000
    });
  }

  public getPool() {
    return this.pool;
  }
}

export default new ConnectionPoolService();