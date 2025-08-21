import { Review } from '../models';
import { ErrorHandler } from '../utils/errorHandler';
import { logger } from '../utils/logger';

export class ReviewService {
  async createReview(reviewData) {
    try {
      const review = await Review.create(reviewData);
      return review;
    } catch (error) {
      logger.error('Error creating review:', error);
      throw new ErrorHandler(500, 'Internal Server Error');
    }
  }

  async getReviewById(reviewId) {
    try {
      const review = await Review.findByPk(reviewId);
      if (!review) {
        throw new ErrorHandler(404, 'Review not found');
      }
      return review;
    } catch (error) {
      logger.error('Error fetching review:', error);
      throw error instanceof ErrorHandler ? error : new ErrorHandler(500, 'Internal Server Error');
    }
  }

  async updateReview(reviewId, updateData) {
    try {
      const review = await Review.findByPk(reviewId);
      if (!review) {
        throw new ErrorHandler(404, 'Review not found');
      }
      await review.update(updateData);
      return review;
    } catch (error) {
      logger.error('Error updating review:', error);
      throw error instanceof ErrorHandler ? error : new ErrorHandler(500, 'Internal Server Error');
    }
  }

  async deleteReview(reviewId) {
    try {
      const review = await Review.findByPk(reviewId);
      if (!review) {
        throw new ErrorHandler(404, 'Review not found');
      }
      await review.destroy();
    } catch (error) {
      logger.error('Error deleting review:', error);
      throw error instanceof ErrorHandler ? error : new ErrorHandler(500, 'Internal Server Error');
    }
  }
}