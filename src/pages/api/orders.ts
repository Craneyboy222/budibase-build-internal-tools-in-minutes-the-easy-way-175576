import { Request, Response } from 'express';
import { getOrdersService } from '../../services/orderService';

const ordersHandler = async (req: Request, res: Response): Promise<void> => {
  try {
    const orders = await getOrdersService();
    res.status(200).json(orders);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch orders' });
  }
};

export default ordersHandler;
