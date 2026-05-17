import { scrapeJobFromUrl } from '../services/scraperService.js';

// @desc    Fetch job details from URL
// @route   POST /api/scraper/fetch
export const fetchJobFromUrl = async (req, res, next) => {
  try {
    const { url } = req.body;
    
    if (!url) {
      return res.status(400).json({ error: 'URL is required' });
    }

    // Basic URL validation
    try {
      new URL(url);
    } catch {
      return res.status(400).json({ error: 'Invalid URL format' });
    }

    const jobData = await scrapeJobFromUrl(url);
    
    res.json({
      company: jobData.company,
      role: jobData.title,
      location: jobData.location,
      jobType: jobData.jobType,
      description: jobData.description,
      salary: jobData.salary,
    });
  } catch (error) {
    next(error);
  }
};
