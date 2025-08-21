import { Request, Response } from 'express';
import { ActivityLogService } from '../services/activityLogService';
import { logger } from '../utils/logger';

const activityLogService = new ActivityLogService();

export class ActivityLogController {
  public async getActivityLogs(req: Request, res: Response): Promise<void> {
    try {
      const activityLogs = await activityLogService.getAllActivityLogs();
      res.status(200).json(activityLogs);
    } catch (error) {
      logger.error('Error fetching activity logs:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }
}