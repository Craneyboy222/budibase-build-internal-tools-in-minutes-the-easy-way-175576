import AWS from 'aws-sdk';
import { Logger } from './logger';

const s3 = new AWS.S3();

export const uploadFile = async (bucket: string, key: string, body: Buffer) => {
  try {
    await s3.upload({ Bucket: bucket, Key: key, Body: body }).promise();
    Logger.info(`File uploaded to ${bucket}/${key}`);
  } catch (error) {
    Logger.error(`Error uploading file to ${bucket}/${key}: ${error.message}`);
  }
};

export const deleteFile = async (bucket: string, key: string) => {
  try {
    await s3.deleteObject({ Bucket: bucket, Key: key }).promise();
    Logger.info(`File deleted from ${bucket}/${key}`);
  } catch (error) {
    Logger.error(`Error deleting file from ${bucket}/${key}: ${error.message}`);
  }
};