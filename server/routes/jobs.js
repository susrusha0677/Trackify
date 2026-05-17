import { Router } from 'express';
import { getJobs, getJob, createJob, updateJob, deleteJob, updateJobStatus, getJobStats } from '../controllers/jobController.js';
import { protect } from '../middleware/auth.js';

const router = Router();

// Stats must come before :id to avoid conflict
router.get('/stats/summary', protect, getJobStats);

router.route('/')
  .get(protect, getJobs)
  .post(protect, createJob);

router.route('/:id')
  .get(protect, getJob)
  .put(protect, updateJob)
  .delete(protect, deleteJob);

router.patch('/:id/status', protect, updateJobStatus);

export default router;
