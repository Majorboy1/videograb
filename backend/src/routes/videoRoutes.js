import express from 'express';
import { getVideoInfo, downloadVideo, detectPlatform } from '../controllers/videoController.js';

const router = express.Router();

/**
 * POST /api/videos/detect
 * Detect platform from URL and get basic info
 */
router.post('/detect', detectPlatform);

/**
 * POST /api/videos/info
 * Get detailed video information (title, duration, thumbnail, formats)
 */
router.post('/info', getVideoInfo);

/**
 * POST /api/videos/download
 * Download video in specified quality
 */
router.post('/download', downloadVideo);

/**
 * GET /api/videos/supported-platforms
 * Get list of supported platforms
 */
router.get('/supported-platforms', (req, res) => {
  res.json({
    platforms: [
      { id: 'youtube', label: 'YouTube' },
      { id: 'tiktok', label: 'TikTok' },
      { id: 'instagram', label: 'Instagram' },
      { id: 'facebook', label: 'Facebook' },
      { id: 'twitter', label: 'Twitter/X' }
    ]
  });
});

export default router;
