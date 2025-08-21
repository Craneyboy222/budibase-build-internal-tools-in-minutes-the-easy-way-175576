import { Request, Response } from 'express';
import { getCategoriesService } from '../../services/categoryService';

const categoriesHandler = async (req: Request, res: Response): Promise<void> => {
  try {
    const categories = await getCategoriesService();
    res.status(200).json(categories);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch categories' });
  }
};

export default categoriesHandler;
