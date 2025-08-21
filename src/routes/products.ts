import express, { Request, Response, NextFunction } from 'express';
import { body, validationResult } from 'express-validator';
import { authenticateToken } from '../middleware/authentication';
import { authorizeRole } from '../middleware/authorization';
import { createProduct, getAllProducts, getProductById, updateProduct, deleteProduct } from '../controllers/productController';
import { Product } from '../models/Product';

const router = express.Router();

// Middleware for logging
function logRequest(req: Request, res: Response, next: NextFunction) {
  console.log(`${req.method} ${req.url}`);
  next();
}

// Middleware for error handling
function errorHandler(err: Error, req: Request, res: Response, next: NextFunction) {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal Server Error' });
}

// Middleware for validation
function validateRequest(req: Request, res: Response, next: NextFunction) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
}

// Route to create a new product
router.post('/',
  authenticateToken,
  authorizeRole(['admin', 'product_manager']),
  body('name').isString().notEmpty(),
  body('description').isString().optional(),
  body('price').isFloat({ gt: 0 }).optional(),
  validateRequest,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const product: Product = await createProduct(req.body);
      res.status(201).json(product);
    } catch (err) {
      next(err);
    }
  }
);

// Route to get all products
router.get('/',
  authenticateToken,
  authorizeRole(['admin', 'product_manager', 'user']),
  logRequest,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const products = await getAllProducts();
      res.status(200).json(products);
    } catch (err) {
      next(err);
    }
  }
);

// Route to get a specific product by ID
router.get('/:id',
  authenticateToken,
  authorizeRole(['admin', 'product_manager', 'user']),
  logRequest,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const product = await getProductById(req.params.id);
      if (product) {
        res.status(200).json(product);
      } else {
        res.status(404).json({ error: 'Product not found' });
      }
    } catch (err) {
      next(err);
    }
  }
);

// Route to update a product
router.put('/:id',
  authenticateToken,
  authorizeRole(['admin', 'product_manager']),
  body('name').isString().optional(),
  body('description').isString().optional(),
  body('price').isFloat({ gt: 0 }).optional(),
  validateRequest,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const updatedProduct = await updateProduct(req.params.id, req.body);
      if (updatedProduct) {
        res.status(200).json(updatedProduct);
      } else {
        res.status(404).json({ error: 'Product not found' });
      }
    } catch (err) {
      next(err);
    }
  }
);

// Route to delete a product
router.delete('/:id',
  authenticateToken,
  authorizeRole(['admin', 'product_manager']),
  logRequest,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const success = await deleteProduct(req.params.id);
      if (success) {
        res.status(200).json({ message: 'Product deleted successfully' });
      } else {
        res.status(404).json({ error: 'Product not found' });
      }
    } catch (err) {
      next(err);
    }
  }
);

// Apply error handling middleware
router.use(errorHandler);

export default router;
