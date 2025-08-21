import { Request } from 'express';
import { logEvent } from '../utils/security';

export const logSecurityEvent = (req: Request, event: string) => {
  const log = {
    userId: req.user?.id,
    event,
    ip: req.ip,
    timestamp: new Date().toISOString(),
  };
  logEvent(log);
};