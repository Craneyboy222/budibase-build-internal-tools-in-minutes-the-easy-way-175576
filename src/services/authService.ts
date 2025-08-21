import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import { Request, Response, NextFunction } from 'express';
import { Pool } from 'pg';
import { ValidationError, UnauthorizedError, InternalServerError } from '../errors';

const pool = new Pool();

interface User {
  id: number;
  username: string;
  password: string;
  roles: string[];
}

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

class AuthService {
  public static async login(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { username, password } = req.body;
      if (!username || !password) {
        throw new ValidationError('Username and password are required');
      }

      const user = await AuthService.getUserByUsername(username);
      if (!user) {
        throw new UnauthorizedError('Invalid username or password');
      }

      const isPasswordValid = await bcrypt.compare(password, user.password);
      if (!isPasswordValid) {
        throw new UnauthorizedError('Invalid username or password');
      }

      const token = AuthService.generateToken(user);
      res.status(200).json({ token });
    } catch (error) {
      next(error);
    }
  }

  private static async getUserByUsername(username: string): Promise<User | null> {
    try {
      const result = await pool.query('SELECT * FROM Users WHERE username = $1', [username]);
      if (result.rows.length === 0) {
        return null;
      }

      const user: User = {
        id: result.rows[0].id,
        username: result.rows[0].username,
        password: result.rows[0].password,
        roles: result.rows[0].roles
      };
      return user;
    } catch (error) {
      throw new InternalServerError('Database query failed');
    }
  }

  private static generateToken(user: User): string {
    const payload = {
      userId: user.id,
      roles: user.roles
    };
    return jwt.sign(payload, JWT_SECRET, { expiresIn: '1h' });
  }

  public static authenticateToken(req: Request, res: Response, next: NextFunction): void {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];
    if (!token) {
      return res.status(401).send('Access token is missing');
    }

    jwt.verify(token, JWT_SECRET, (err, user) => {
      if (err) {
        return res.status(403).send('Invalid access token');
      }
      req.user = user;
      next();
    });
  }
}

export default AuthService;
