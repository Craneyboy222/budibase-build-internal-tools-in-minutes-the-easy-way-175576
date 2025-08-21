import { Request, Response, NextFunction } from 'express';
import { getPermissionsForRole } from '../services/auth';

export const authorizeRole = (requiredPermissions: string[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const userPermissions = getPermissionsForRole(req.user.role);
    const hasPermission = requiredPermissions.every(permission => userPermissions.includes(permission));

    if (!hasPermission) {
      return res.sendStatus(403);
    }
    next();
  };
};