import AWS from 'aws-sdk';
import multer from 'multer';
import multerS3 from 'multer-s3';

AWS.config.update({ region: 'your-region' });
const s3 = new AWS.S3();

/**
 * File Service: Manages file uploads to AWS S3.
 */
export class FileService {
  upload = multer({
    storage: multerS3({
      s3: s3,
      bucket: 'your-bucket-name',
      metadata: function (req, file, cb) {
        cb(null, { fieldName: file.fieldname });
      },
      key: function (req, file, cb) {
        cb(null, Date.now().toString() + '-' + file.originalname);
      }
    })
  });

  async getFileUrl(key: string): Promise<string> {
    try {
      const url = await s3.getSignedUrlPromise('getObject', {
        Bucket: 'your-bucket-name',
        Key: key,
        Expires: 60 * 60
      });
      return url;
    } catch (error) {
      console.error('Error getting file URL:', error);
      throw new Error('Unable to get file URL');
    }
  }
}