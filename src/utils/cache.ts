import NodeCache from 'node-cache';
import { Logger } from './logger';

const cache = new NodeCache();

export const setCache = (key: string, value: any, ttl: number = 60) => {
  try {
    cache.set(key, value, ttl);
    Logger.info(`Cache set for key: ${key}`);
  } catch (error) {
    Logger.error(`Error setting cache for key ${key}: ${error.message}`);
  }
};

export const getCache = (key: string) => {
  try {
    const value = cache.get(key);
    if (value) {
      Logger.info(`Cache hit for key: ${key}`);
    } else {
      Logger.info(`Cache miss for key: ${key}`);
    }
    return value;
  } catch (error) {
    Logger.error(`Error getting cache for key ${key}: ${error.message}`);
    return null;
  }
};

export const clearCache = (key: string) => {
  try {
    cache.del(key);
    Logger.info(`Cache cleared for key: ${key}`);
  } catch (error) {
    Logger.error(`Error clearing cache for key ${key}: ${error.message}`);
  }
};