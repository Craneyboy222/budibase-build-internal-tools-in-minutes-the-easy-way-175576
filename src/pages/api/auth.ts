import { Request, Response } from 'express';
import { loginUserService } from '../../services/authService';

const authHandler = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password } = req.body;
    const token = await loginUserService(email, password);
    res.status(200).json({ token });
  } catch (error) {
    res.status(401).json({ error: 'Authentication failed' });
  }
};

export default authHandler;
