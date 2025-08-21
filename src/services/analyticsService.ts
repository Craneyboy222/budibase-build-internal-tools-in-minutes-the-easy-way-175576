import { Request, Response } from 'express';
import { getRepository } from 'typeorm';
import { ActivityLog } from '../entities/ActivityLog';

/**
 * Analytics Service: Tracks and analyzes user interactions and system events.
 */
export class AnalyticsService {
  async logActivity(userId: number, action: string, details: string) {
    const activityLogRepository = getRepository(ActivityLog);

    try {
      const log = activityLogRepository.create({ userId, action, details });
      await activityLogRepository.save(log);
    } catch (error) {
      console.error('Error logging activity:', error);
      throw new Error('Logging failed');
    }
  }

  async getActivityLogs(req: Request, res: Response) {
    try {
      const activityLogRepository = getRepository(ActivityLog);
      const logs = await activityLogRepository.find();
      res.status(200).json(logs);
    } catch (error) {
      console.error('Error fetching logs:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }
}