import { Request, Response } from 'express';
import { validationResult } from 'express-validator';
import { TemplateService } from '../services/templateService';
import { logger } from '../utils/logger';

const templateService = new TemplateService();

export class TemplateController {
  public async getTemplates(req: Request, res: Response): Promise<void> {
    try {
      const templates = await templateService.getAllTemplates();
      res.status(200).json(templates);
    } catch (error) {
      logger.error('Error fetching templates:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }

  public async createTemplate(req: Request, res: Response): Promise<void> {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const template = await templateService.createTemplate(req.body);
      res.status(201).json(template);
    } catch (error) {
      logger.error('Error creating template:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }
}