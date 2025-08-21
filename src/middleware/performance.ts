import { Request, Response, NextFunction } from 'express';

export const apiResponseCaching = (req: Request, res: Response, next: NextFunction) => {
  // Implement API response caching logic here
  next();
};

export const requestLogger = (req: Request, res: Response, next: NextFunction) => {
  console.log(`${req.method} ${req.url}`);
  next();
};

export const performanceMetrics = (req: Request, res: Response, next: NextFunction) => {
  const startHrTime = process.hrtime();
  res.on('finish', () => {
    const elapsedHrTime = process.hrtime(startHrTime);
    const elapsedTimeInMs = elapsedHrTime[0] * 1000 + elapsedHrTime[1] / 1e6;
    console.log(`Elapsed time: ${elapsedTimeInMs}ms`);
  });
  next();
};