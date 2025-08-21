import { Request, Response } from 'express';
import { validationResult } from 'express-validator';
import { ProjectService } from '../services/projectService';
import { logger } from '../utils/logger';

const projectService = new ProjectService();

export class ProjectController {
  public async getProjects(req: Request, res: Response): Promise<void> {
    try {
      const projects = await projectService.getAllProjects();
      res.status(200).json(projects);
    } catch (error) {
      logger.error('Error fetching projects:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }

  public async createProject(req: Request, res: Response): Promise<void> {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const project = await projectService.createProject(req.body);
      res.status(201).json(project);
    } catch (error) {
      logger.error('Error creating project:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }
}