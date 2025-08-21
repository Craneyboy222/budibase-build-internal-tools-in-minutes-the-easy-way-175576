import helmet from 'helmet';
import express from 'express';

export const securityMiddleware = (app: express.Application) => {
  app.use(helmet());
  app.disable('x-powered-by');
};