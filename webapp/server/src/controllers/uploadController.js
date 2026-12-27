import Analysis from '../models/Analysis.js';
import { analyzeWithFlask } from '../services/aiService.js';

/**
 * POST /api/upload
 * Accepts multipart/form-data: resume (PDF), role, company
 */
export async function uploadResume(req, res, next) {
  try {
    // Validation
    if (!req.file) {
      return res.status(400).json({ error: 'Resume file is required.' });
    }
    const { role, company = '' } = req.body;
    if (!role || !role.trim()) {
      return res.status(400).json({ error: 'Target role is required.' });
    }

    console.log(`📄 Analyzing resume for role: "${role}" | company: "${company || 'N/A'}"`);

    // Forward to Flask AI engine
    let aiResult;
    try {
      aiResult = await analyzeWithFlask({
        fileBuffer: req.file.buffer,
        filename: req.file.originalname,
        role: role.trim(),
        company: company.trim(),
      });
    } catch (flaskErr) {
      console.error('Flask AI error:', flaskErr.message);
      return res.status(502).json({
        error: 'AI engine error: ' + (flaskErr.response?.data?.error || flaskErr.message),
      });
    }

    // Persist to MongoDB (graceful — don't fail if DB is down)
    let savedId = null;
    try {
      const doc = await Analysis.create({
        resumeText: aiResult.resume_text || req.file.originalname,
        role: role.trim(),
        company: company.trim(),
        filename: req.file.originalname,
        analytics: aiResult.analytics,
        learning_path: aiResult.learning_path,
        profile_improvement: aiResult.profile_improvement,
        status: 'completed',
      });
      savedId = doc._id;
    } catch (dbErr) {
      console.warn('MongoDB save skipped:', dbErr.message);
    }

    return res.status(200).json({
      success: true,
      id: savedId,
      result: {
        analytics: aiResult.analytics,
        learning_path: aiResult.learning_path,
        profile_improvement: aiResult.profile_improvement,
      },
    });
  } catch (err) {
    next(err);
  }
}

/**
 * GET /api/results
 * Fetch all past analyses (latest first)
 */
export async function getResults(req, res, next) {
  try {
    const results = await Analysis.find({ status: 'completed' })
      .sort({ createdAt: -1 })
      .limit(20)
      .select('-resumeText');
    res.json({ success: true, results });
  } catch (err) {
    next(err);
  }
}

/**
 * GET /api/results/:id
 * Fetch single analysis by id
 */
export async function getResultById(req, res, next) {
  try {
    const doc = await Analysis.findById(req.params.id).select('-resumeText');
    if (!doc) return res.status(404).json({ error: 'Result not found.' });
    res.json({ success: true, result: doc });
  } catch (err) {
    next(err);
  }
}
