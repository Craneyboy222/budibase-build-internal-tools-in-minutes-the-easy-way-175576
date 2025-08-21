import Redis from 'ioredis';

/**
 * Cache Service: Integrates Redis for caching.
 */
export class CacheService {
  private redisClient: Redis.Redis;

  constructor() {
    this.redisClient = new Redis();
  }

  async setCache(key: string, value: any, ttl: number) {
    try {
      await this.redisClient.set(key, JSON.stringify(value), 'EX', ttl);
    } catch (error) {
      console.error('Error setting cache:', error);
    }
  }

  async getCache(key: string) {
    try {
      const data = await this.redisClient.get(key);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error('Error getting cache:', error);
      return null;
    }
  }
}