import express from 'express';
import { check, validationResult } from 'express-validator';
import { authenticateAdmin, authorizeAdmin, logActivity } from '../middlewares/auth';
import { createUser, updateUser, deleteUser, listUsers, listActivityLogs } from '../controllers/adminController';

const router = express.Router();

// Middleware for admin authentication and authorization
router.use(authenticateAdmin);
router.use(authorizeAdmin);

// Route to list all users
router.get('/users', async (req, res) => {
  try {
    const users = await listUsers();
    res.status(200).json(users);
  } catch (error) {
    console.error('Error fetching users:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Route to create a new user
router.post('/users',
  [
    check('email').isEmail().withMessage('Valid email is required'),
    check('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters long'),
    check('role').notEmpty().withMessage('Role is required')
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    try {
      const { email, password, role } = req.body;
      const user = await createUser(email, password, role);
      res.status(201).json(user);
    } catch (error) {
      console.error('Error creating user:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
);

// Route to update a user
router.put('/users/:id',
  [
    check('email').optional().isEmail().withMessage('Valid email is required'),
    check('password').optional().isLength({ min: 6 }).withMessage('Password must be at least 6 characters long'),
    check('role').optional().notEmpty().withMessage('Role is required')
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    try {
      const { id } = req.params;
      const updateData = req.body;
      const updatedUser = await updateUser(id, updateData);
      res.status(200).json(updatedUser);
    } catch (error) {
      console.error('Error updating user:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
);

// Route to delete a user
router.delete('/users/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await deleteUser(id);
    res.status(200).json({ message: 'User successfully deleted' });
  } catch (error) {
    console.error('Error deleting user:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Route to list activity logs
router.get('/activity-logs', async (req, res) => {
  try {
    const logs = await listActivityLogs();
    res.status(200).json(logs);
  } catch (error) {
    console.error('Error fetching activity logs:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Middleware for logging admin activities
router.use(logActivity);

export default router;
