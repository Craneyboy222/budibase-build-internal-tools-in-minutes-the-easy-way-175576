import Queue from 'bull';

/**
 * Queue Service: Manages job processing using Bull.
 */
export class QueueService {
  private jobQueue: Queue.Queue;

  constructor() {
    this.jobQueue = new Queue('jobQueue');
    this.processJobs();
  }

  addJob(data: any) {
    this.jobQueue.add(data);
  }

  processJobs() {
    this.jobQueue.process(async (job) => {
      try {
        console.log('Processing job:', job.data);
        // Job processing logic here
      } catch (error) {
        console.error('Error processing job:', error);
      }
    });
  }
}