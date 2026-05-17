import { Router } from 'express';
import { analyzeResumeController, upload } from '../controllers/aiController.js';
import { protect } from '../middleware/auth.js';
import { aiLimiter } from '../middleware/rateLimiter.js';

const router = Router();

router.post('/analyze', protect, aiLimiter, upload.single('resume'), analyzeResumeController);

export default router;
