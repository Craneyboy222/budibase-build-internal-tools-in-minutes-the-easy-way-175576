import { Request, Response } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { Pool } from 'pg';
import { validateLoginInput, validateUserInput } from '../validators/userValidators';
import logger from '../utils/logger';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

const SECRET_KEY = process.env.JWT_SECRET || 'your-secret-key';
const SALT_ROUNDS = 10;

export const loginUser = async (req: Request, res: Response) => {
  try {
    const { error } = validateLoginInput(req.body);
    if (error) return res.status(400).json({ error: error.details[0].message });

    const { email, password } = req.body;
    const result = await pool.query('SELECT * FROM Users WHERE email = $1', [email]);

    if (result.rows.length === 0) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    const user = result.rows[0];
    const validPassword = await bcrypt.compare(password, user.password);

    if (!validPassword) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    const token = jwt.sign({ id: user.id, roles: user.roles }, SECRET_KEY, {
      expiresIn: '1h',
    });

    res.status(200).json({ token });
  } catch (err) {
    logger.error('Error logging in user', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const createUser = async (req: Request, res: Response) => {
  try {
    const { error } = validateUserInput(req.body);
    if (error) return res.status(400).json({ error: error.details[0].message });

    const { email, password, roles } = req.body;
    const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);

    const result = await pool.query(
      'INSERT INTO Users (email, password, roles) VALUES ($1, $2, $3) RETURNING *',
      [email, hashedPassword, roles]
    );

    res.status(201).json({ user: result.rows[0] });
  } catch (err) {
    logger.error('Error creating user', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getUsers = async (req: Request, res: Response) => {
  try {
    const result = await pool.query('SELECT id, email, roles FROM Users');
    res.status(200).json({ users: result.rows });
  } catch (err) {
    logger.error('Error fetching users', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getUserById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const result = await pool.query('SELECT id, email, roles FROM Users WHERE id = $1', [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.status(200).json({ user: result.rows[0] });
  } catch (err) {
    logger.error('Error fetching user by ID', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const updateUser = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { email, roles } = req.body;

    const result = await pool.query(
      'UPDATE Users SET email = $1, roles = $2 WHERE id = $3 RETURNING *',
      [email, roles, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.status(200).json({ user: result.rows[0] });
  } catch (err) {
    logger.error('Error updating user', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const deleteUser = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const result = await pool.query('DELETE FROM Users WHERE id = $1 RETURNING *', [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.status(200).json({ message: 'User deleted successfully' });
  } catch (err) {
    logger.error('Error deleting user', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};
