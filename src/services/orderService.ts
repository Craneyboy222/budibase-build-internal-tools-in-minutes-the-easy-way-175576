import { Request, Response, NextFunction } from 'express';
import { Order } from '../models/order';
import { User } from '../models/user';
import { validateOrder, validateOrderUpdate } from '../validators/orderValidator';
import { getLogger } from '../utils/logger';
import { authorizeUser, authenticateToken } from '../middleware/auth';

const logger = getLogger('OrderService');

export class OrderService {
  async createOrder(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      authenticateToken(req, res, () => {});
      authorizeUser(req.user, ['create_order']);

      const { error } = validateOrder(req.body);
      if (error) {
        logger.error(`Validation Error: ${error.details[0].message}`);
        return res.status(400).json({ error: error.details[0].message });
      }

      const order = new Order({
        ...req.body,
        userId: req.user.id
      });
      await order.save();

      logger.info(`Order created with ID: ${order.id}`);
      res.status(201).json(order);
    } catch (err) {
      logger.error(`Error creating order: ${err.message}`);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }

  async getOrder(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      authenticateToken(req, res, () => {});

      const orderId = req.params.id;
      const order = await Order.findById(orderId);

      if (!order) {
        logger.warn(`Order not found with ID: ${orderId}`);
        return res.status(404).json({ error: 'Order not found' });
      }

      logger.info(`Order retrieved with ID: ${order.id}`);
      res.status(200).json(order);
    } catch (err) {
      logger.error(`Error retrieving order: ${err.message}`);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }

  async updateOrder(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      authenticateToken(req, res, () => {});
      authorizeUser(req.user, ['update_order']);

      const { error } = validateOrderUpdate(req.body);
      if (error) {
        logger.error(`Validation Error: ${error.details[0].message}`);
        return res.status(400).json({ error: error.details[0].message });
      }

      const orderId = req.params.id;
      const order = await Order.findByIdAndUpdate(orderId, req.body, { new: true });

      if (!order) {
        logger.warn(`Order not found with ID: ${orderId}`);
        return res.status(404).json({ error: 'Order not found' });
      }

      logger.info(`Order updated with ID: ${order.id}`);
      res.status(200).json(order);
    } catch (err) {
      logger.error(`Error updating order: ${err.message}`);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }

  async deleteOrder(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      authenticateToken(req, res, () => {});
      authorizeUser(req.user, ['delete_order']);

      const orderId = req.params.id;
      const order = await Order.findByIdAndDelete(orderId);

      if (!order) {
        logger.warn(`Order not found with ID: ${orderId}`);
        return res.status(404).json({ error: 'Order not found' });
      }

      logger.info(`Order deleted with ID: ${order.id}`);
      res.status(200).json({ message: 'Order deleted successfully' });
    } catch (err) {
      logger.error(`Error deleting order: ${err.message}`);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }
}

export const orderService = new OrderService();
