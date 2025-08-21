import express, { Request, Response, NextFunction } from 'express';
import { body, validationResult } from 'express-validator';
import { authenticateJWT } from '../middleware/authentication';
import { authorizeRole } from '../middleware/authorization';
import { createOrder, getOrderById, updateOrder, deleteOrder } from '../controllers/orderController';
import { Order } from '../models/Order';

const router = express.Router();

// Middleware for logging
const logRequest = (req: Request, res: Response, next: NextFunction) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.originalUrl}`);
  next();
};

router.use(logRequest);

// POST /api/orders - Create a new order
router.post(
  '/',
  authenticateJWT,
  authorizeRole('admin', 'manager'),
  body('productId').isUUID(),
  body('quantity').isInt({ min: 1 }),
  (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    createOrder(req, res, next);
  }
);

// GET /api/orders/:id - Retrieve an order by ID
router.get('/:id', authenticateJWT, (req: Request, res: Response, next: NextFunction) => {
  const { id } = req.params;
  if (!id) {
    return res.status(400).json({ error: 'Order ID is required' });
  }
  getOrderById(req, res, next);
});

// PUT /api/orders/:id - Update an existing order
router.put(
  '/:id',
  authenticateJWT,
  authorizeRole('admin', 'manager'),
  body('quantity').optional().isInt({ min: 1 }),
  (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    updateOrder(req, res, next);
  }
);

// DELETE /api/orders/:id - Delete an order
router.delete('/:id', authenticateJWT, authorizeRole('admin'), (req: Request, res: Response, next: NextFunction) => {
  const { id } = req.params;
  if (!id) {
    return res.status(400).json({ error: 'Order ID is required' });
  }
  deleteOrder(req, res, next);
});

export default router;
