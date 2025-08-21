import dotenv from 'dotenv';
dotenv.config();

export const Env = {
  PORT: process.env.PORT || 3000,
  NODE_ENV: process.env.NODE_ENV || 'development',
  JWT_SECRET: process.env.JWT_SECRET || 'your-secure-jwt-secret',
  DATABASE_URL: process.env.DATABASE_URL || 'postgres://user:password@localhost:5432/enterpriseapp',
  S3_BUCKET: process.env.S3_BUCKET || 'your-s3-bucket-name',
  AWS_REGION: process.env.AWS_REGION || 'us-east-1',
  EMAIL_SERVICE_API_KEY: process.env.EMAIL_SERVICE_API_KEY || 'your-email-service-key',
  OAUTH_CLIENT_ID: process.env.OAUTH_CLIENT_ID || 'your-oauth-client-id',
  OAUTH_CLIENT_SECRET: process.env.OAUTH_CLIENT_SECRET || 'your-oauth-client-secret',
};