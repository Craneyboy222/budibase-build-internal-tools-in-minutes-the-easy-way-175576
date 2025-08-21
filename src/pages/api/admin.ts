import { Request, Response } from 'express';

const adminHandler = (req: Request, res: Response): void => {
  try {
    res.status(200).json({ message: 'Admin API' });
  } catch (error) {
    res.status(500).json({ error: 'Admin API error' });
  }
};

export default adminHandler;
