import multer from 'multer';
import pdfParse from 'pdf-parse';
import { analyzeResume } from '../services/openaiService.js';
import Job from '../models/Job.js';

// Configure multer for memory storage (no disk writes for PDFs)
const storage = multer.memoryStorage();
export const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB max
  fileFilter: (req, file, cb) => {
    if (file.mimetype === 'application/pdf') {
      cb(null, true);
    } else {
      cb(new Error('Only PDF files are allowed'), false);
    }
  },
});

// @desc    Analyze resume against job description
// @route   POST /api/ai/analyze
export const analyzeResumeController = async (req, res, next) => {
  try {
    const { jobDescription, jobId } = req.body;

    if (!req.file) {
      return res.status(400).json({ error: 'Resume PDF is required' });
    }

    if (!jobDescription) {
      return res.status(400).json({ error: 'Job description is required' });
    }

    // Extract text from PDF
    const pdfData = await pdfParse(req.file.buffer);
    const resumeText = pdfData.text;

    if (!resumeText || resumeText.trim().length < 50) {
      return res.status(400).json({ error: 'Could not extract enough text from the PDF. Please ensure it is not a scanned image.' });
    }

    // Call OpenAI for analysis
    const analysis = await analyzeResume(resumeText, jobDescription);

    // If jobId is provided, save suggestions to the job
    if (jobId) {
      await Job.findOneAndUpdate(
        { _id: jobId, userId: req.user._id },
        {
          aiSuggestions: analysis.suggestions || [],
          matchScore: analysis.matchScore || null,
          keywords: analysis.keywords || [],
        }
      );
    }

    res.json({
      suggestions: analysis.suggestions || [],
      matchScore: analysis.matchScore || 0,
      keywords: analysis.keywords || [],
    });
  } catch (error) {
    next(error);
  }
};
