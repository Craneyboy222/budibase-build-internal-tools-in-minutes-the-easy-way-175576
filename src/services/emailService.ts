import nodemailer from 'nodemailer';
import { logger } from '../utils/logger';

export class EmailService {
  constructor() {
    this.transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: process.env.SMTP_PORT,
      secure: false, // true for 465, false for other ports
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS
      }
    });
  }

  async sendEmail(to, subject, text) {
    const mailOptions = {
      from: process.env.EMAIL_FROM,
      to,
      subject,
      text
    };
    try {
      await this.transporter.sendMail(mailOptions);
      logger.info(`Email sent to ${to}`);
    } catch (error) {
      logger.error('Error sending email:', error);
      throw new ErrorHandler(500, 'Internal Server Error');
    }
  }
}