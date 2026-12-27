import { Router } from 'express';
import { upload } from '../middleware/upload.js';
import {
  uploadResume,
  getResults,
  getResultById,
} from '../controllers/uploadController.js';

const router = Router();

// POST /api/upload — analyze resume
router.post('/upload', upload.single('resume'), uploadResume);

// GET /api/results — list all results
router.get('/results', getResults);

// GET /api/results/:id — get single result
router.get('/results/:id', getResultById);

// Health check
router.get('/health', (req, res) => res.json({ status: 'ok', service: 'nexskill-server' }));

export default router;
