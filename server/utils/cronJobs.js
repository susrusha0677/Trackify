import cron from 'node-cron';
import Job from '../models/Job.js';
import User from '../models/User.js';
import { sendDeadlineReminder } from '../services/emailService.js';

export const initCronJobs = () => {
  // Run every day at 9:00 AM — check for upcoming deadlines
  cron.schedule('0 9 * * *', async () => {
    console.log('⏰ Running deadline reminder cron job...');
    
    try {
      const threeDaysFromNow = new Date();
      threeDaysFromNow.setDate(threeDaysFromNow.getDate() + 3);

      // Find jobs with deadlines in the next 3 days
      const upcomingJobs = await Job.find({
        deadline: {
          $gte: new Date(),
          $lte: threeDaysFromNow,
        },
        status: { $nin: ['Offer', 'Rejected'] },
      });

      // Group jobs by user
      const jobsByUser = {};
      for (const job of upcomingJobs) {
        const userId = job.userId.toString();
        if (!jobsByUser[userId]) jobsByUser[userId] = [];
        jobsByUser[userId].push(job);
      }

      // Send emails to each user
      for (const [userId, jobs] of Object.entries(jobsByUser)) {
        const user = await User.findById(userId);
        if (user && user.notifications?.deadlines) {
          await sendDeadlineReminder(user.email, user.name, jobs);
        }
      }

      console.log(`✅ Sent deadline reminders to ${Object.keys(jobsByUser).length} users`);
    } catch (error) {
      console.error('❌ Cron job error:', error.message);
    }
  });

  console.log('🕐 Cron jobs initialized');
};
