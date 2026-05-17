import { Router } from 'express';
import { fetchJobFromUrl } from '../controllers/scraperController.js';
import { protect } from '../middleware/auth.js';

const router = Router();

router.post('/fetch', protect, fetchJobFromUrl);

export default router;
