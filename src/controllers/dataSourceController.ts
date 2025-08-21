import { Request, Response } from 'express';
import { validationResult } from 'express-validator';
import { DataSourceService } from '../services/dataSourceService';
import { logger } from '../utils/logger';

const dataSourceService = new DataSourceService();

export class DataSourceController {
  public async getDataSources(req: Request, res: Response): Promise<void> {
    try {
      const dataSources = await dataSourceService.getAllDataSources();
      res.status(200).json(dataSources);
    } catch (error) {
      logger.error('Error fetching data sources:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }

  public async createDataSource(req: Request, res: Response): Promise<void> {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const dataSource = await dataSourceService.createDataSource(req.body);
      res.status(201).json(dataSource);
    } catch (error) {
      logger.error('Error creating data source:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }
}