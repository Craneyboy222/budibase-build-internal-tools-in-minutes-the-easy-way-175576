import { Request, Response, NextFunction } from 'express';
import { getRepository } from 'typeorm';
import { User } from '../entities/User';
import { Role } from '../entities/Role';
import { Permission } from '../entities/Permission';

/**
 * Admin Service: Handles role-based access and user management.
 */
export class AdminService {
  async getUsers(req: Request, res: Response, next: NextFunction) {
    try {
      const userRepository = getRepository(User);
      const users = await userRepository.find({ relations: ['roles'] });
      res.status(200).json(users);
    } catch (error) {
      console.error('Error fetching users:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }

  async assignRole(userId: number, roleId: number) {
    const userRepository = getRepository(User);
    const roleRepository = getRepository(Role);

    try {
      const user = await userRepository.findOne(userId);
      const role = await roleRepository.findOne(roleId);

      if (user && role) {
        user.roles.push(role);
        await userRepository.save(user);
        return { message: 'Role assigned successfully' };
      }
      return { message: 'User or Role not found' };
    } catch (error) {
      console.error('Error assigning role:', error);
      throw new Error('Role assignment failed');
    }
  }
}