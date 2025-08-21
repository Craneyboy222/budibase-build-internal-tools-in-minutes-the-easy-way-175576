import crypto from 'crypto';

export const encryptData = (data: string, secret: string): string => {
  const cipher = crypto.createCipher('aes-256-ctr', secret);
  let crypted = cipher.update(data, 'utf8', 'hex');
  crypted += cipher.final('hex');
  return crypted;
};

export const decryptData = (data: string, secret: string): string => {
  const decipher = crypto.createDecipher('aes-256-ctr', secret);
  let dec = decipher.update(data, 'hex', 'utf8');
  dec += decipher.final('utf8');
  return dec;
};