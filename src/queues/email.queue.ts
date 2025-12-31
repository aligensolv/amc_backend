// src/queues/email.queue.ts
import { Queue } from "bullmq";
import { EmailJob } from "../@types/jobs/email";
import redisConfig from "../core/config/redis.config";

const emailQueue = new Queue<EmailJob>("emails", redisConfig);

export const sendEmailJob = async (data: EmailJob) => {
  await emailQueue.add("send-email", data);
};
