import { Request, Response, NextFunction } from 'express';
import { validationResult } from 'express-validator';
import { Product, Template, Component } from '../models';
import { logError } from '../utils/logger';
import { CustomError } from '../utils/error';

class ProductService {
  async getProjects(req: Request, res: Response, next: NextFunction) {
    try {
      const projects = await Product.findAll();
      res.status(200).json(projects);
    } catch (error) {
      logError('getProjects', error);
      next(new CustomError('Failed to retrieve projects', 500));
    }
  }

  async createProject(req: Request, res: Response, next: NextFunction) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const { name, templates } = req.body;
      const project = await Product.create({ name });
      if (templates && templates.length) {
        for (const templateId of templates) {
          const template = await Template.findByPk(templateId);
          if (template) {
            await project.addTemplate(template);
          }
        }
      }
      res.status(201).json(project);
    } catch (error) {
      logError('createProject', error);
      next(new CustomError('Failed to create project', 500));
    }
  }

  async getTemplates(req: Request, res: Response, next: NextFunction) {
    try {
      const templates = await Template.findAll();
      res.status(200).json(templates);
    } catch (error) {
      logError('getTemplates', error);
      next(new CustomError('Failed to retrieve templates', 500));
    }
  }

  async createTemplate(req: Request, res: Response, next: NextFunction) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const { name, components } = req.body;
      const template = await Template.create({ name });
      if (components && components.length) {
        for (const componentId of components) {
          const component = await Component.findByPk(componentId);
          if (component) {
            await template.addComponent(component);
          }
        }
      }
      res.status(201).json(template);
    } catch (error) {
      logError('createTemplate', error);
      next(new CustomError('Failed to create template', 500));
    }
  }
}

export default new ProductService();
