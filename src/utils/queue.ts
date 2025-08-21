import { Queue, Worker } from 'bull';
import { Logger } from './logger';

const jobQueue = new Queue('jobs');

export const addJobToQueue = async (jobData: any) => {
  try {
    await jobQueue.add(jobData);
    Logger.info('Job added to queue');
  } catch (error) {
    Logger.error(`Error adding job to queue: ${error.message}`);
  }
};

export const processQueue = () => {
  try {
    const worker = new Worker('jobs', async job => {
      // Define job processing logic here
      Logger.info(`Processing job ${job.id}`);
    });

    worker.on('completed', job => {
      Logger.info(`Job ${job.id} completed`);
    });

    worker.on('failed', (job, err) => {
      Logger.error(`Job ${job.id} failed: ${err.message}`);
    });
  } catch (error) {
    Logger.error(`Error processing queue: ${error.message}`);
  }
};