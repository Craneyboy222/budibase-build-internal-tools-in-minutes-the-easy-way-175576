import { Request, Response } from 'express';
import { getProductsService } from '../../services/productService';

const productsHandler = async (req: Request, res: Response): Promise<void> => {
  try {
    const products = await getProductsService();
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch products' });
  }
};

export default productsHandler;
