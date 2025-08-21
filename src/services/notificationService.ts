import { Notification } from '../models';
import { ErrorHandler } from '../utils/errorHandler';
import { logger } from '../utils/logger';
import { WebSocketServer } from '../utils/webSocketServer';

export class NotificationService {
  constructor() {
    this.webSocketServer = new WebSocketServer();
  }

  async sendNotification(notificationData) {
    try {
      const notification = await Notification.create(notificationData);
      this.webSocketServer.broadcast(notification);
      return notification;
    } catch (error) {
      logger.error('Error sending notification:', error);
      throw new ErrorHandler(500, 'Internal Server Error');
    }
  }

  async getNotificationsForUser(userId) {
    try {
      const notifications = await Notification.findAll({ where: { userId } });
      return notifications;
    } catch (error) {
      logger.error('Error fetching notifications:', error);
      throw error instanceof ErrorHandler ? error : new ErrorHandler(500, 'Internal Server Error');
    }
  }
}