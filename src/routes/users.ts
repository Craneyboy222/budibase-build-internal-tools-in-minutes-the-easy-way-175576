import express, { Request, Response, NextFunction } from 'express';
import { body, validationResult, param } from 'express-validator';
import { authenticateToken, authorizeRoles } from '../middleware/auth';
import { User, Role } from '../models';
import { createUser, getAllUsers, updateUser, deleteUser } from '../controllers/userController';

const router = express.Router();

// Error handling middleware
const errorHandler = (err: Error, req: Request, res: Response, next: NextFunction) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Internal server error' });
};

// Request validation
const validateUser = [
  body('email').isEmail().withMessage('Invalid email'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters long'),
  body('roleId').isInt().withMessage('Invalid role ID')
];

// @route   GET /api/users
// @desc    Get all users
// @access  Private
router.get('/', authenticateToken, authorizeRoles(['admin']), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const users = await getAllUsers();
    res.json(users);
  } catch (err) {
    next(err);
  }
});

// @route   POST /api/users
// @desc    Create a new user
// @access  Private
router.post('/', authenticateToken, authorizeRoles(['admin']), validateUser, async (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const { email, password, roleId } = req.body;
    const user = await createUser(email, password, roleId);
    res.status(201).json(user);
  } catch (err) {
    next(err);
  }
});

// @route   PUT /api/users/:id
// @desc    Update a user
// @access  Private
router.put('/:id', authenticateToken, authorizeRoles(['admin']), validateUser, async (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const { id } = req.params;
    const { email, password, roleId } = req.body;
    const user = await updateUser(Number(id), email, password, roleId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.json(user);
  } catch (err) {
    next(err);
  }
});

// @route   DELETE /api/users/:id
// @desc    Delete a user
// @access  Private
router.delete('/:id', authenticateToken, authorizeRoles(['admin']), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const success = await deleteUser(Number(id));
    if (!success) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.json({ message: 'User deleted successfully' });
  } catch (err) {
    next(err);
  }
});

router.use(errorHandler);

export default router;
