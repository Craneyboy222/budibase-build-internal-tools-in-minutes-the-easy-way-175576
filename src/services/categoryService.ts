import { Category } from '../models';
import { ErrorHandler } from '../utils/errorHandler';
import { logger } from '../utils/logger';

export class CategoryService {
  async createCategory(categoryData) {
    try {
      const category = await Category.create(categoryData);
      return category;
    } catch (error) {
      logger.error('Error creating category:', error);
      throw new ErrorHandler(500, 'Internal Server Error');
    }
  }

  async getCategoryById(categoryId) {
    try {
      const category = await Category.findByPk(categoryId);
      if (!category) {
        throw new ErrorHandler(404, 'Category not found');
      }
      return category;
    } catch (error) {
      logger.error('Error fetching category:', error);
      throw error instanceof ErrorHandler ? error : new ErrorHandler(500, 'Internal Server Error');
    }
  }

  async updateCategory(categoryId, updateData) {
    try {
      const category = await Category.findByPk(categoryId);
      if (!category) {
        throw new ErrorHandler(404, 'Category not found');
      }
      await category.update(updateData);
      return category;
    } catch (error) {
      logger.error('Error updating category:', error);
      throw error instanceof ErrorHandler ? error : new ErrorHandler(500, 'Internal Server Error');
    }
  }

  async deleteCategory(categoryId) {
    try {
      const category = await Category.findByPk(categoryId);
      if (!category) {
        throw new ErrorHandler(404, 'Category not found');
      }
      await category.destroy();
    } catch (error) {
      logger.error('Error deleting category:', error);
      throw error instanceof ErrorHandler ? error : new ErrorHandler(500, 'Internal Server Error');
    }
  }
}