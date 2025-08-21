import { Request, Response } from 'express';
import { validationResult } from 'express-validator';
import { ComponentService } from '../services/componentService';
import { logger } from '../utils/logger';

const componentService = new ComponentService();

export class ComponentController {
  public async getComponents(req: Request, res: Response): Promise<void> {
    try {
      const components = await componentService.getAllComponents();
      res.status(200).json(components);
    } catch (error) {
      logger.error('Error fetching components:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }

  public async createComponent(req: Request, res: Response): Promise<void> {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const component = await componentService.createComponent(req.body);
      res.status(201).json(component);
    } catch (error) {
      logger.error('Error creating component:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }
}