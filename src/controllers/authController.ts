import { Request, Response } from 'express';
import { validationResult } from 'express-validator';
import { AuthService } from '../services/authService';
import { logger } from '../utils/logger';

const authService = new AuthService();

export class AuthController {
  public async login(req: Request, res: Response): Promise<void> {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const token = await authService.login(req.body);
      res.status(200).json({ token });
    } catch (error) {
      logger.error('Error logging in:', error);
      res.status(401).json({ message: 'Unauthorized' });
    }
  }
}