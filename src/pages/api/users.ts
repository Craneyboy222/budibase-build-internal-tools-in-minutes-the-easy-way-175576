import { Request, Response } from 'express';
import { getUsersService } from '../../services/userService';

const usersHandler = async (req: Request, res: Response): Promise<void> => {
  try {
    const users = await getUsersService();
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch users' });
  }
};

export default usersHandler;
