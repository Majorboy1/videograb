import { fetchVideoInfo, extractDownloadLink } from '../services/videoService.js';
import { validateUrl, detectVideoplatform } from '../utils/validators.js';

/**
 * Detect platform from URL
 */
export const detectPlatform = async (req, res, next) => {
  try {
    const { url } = req.body;

    if (!url) {
      const error = new Error('URL is required');
      error.statusCode = 400;
      throw error;
    }

    const platform = detectVideoplatform(url);

    if (!platform) {
      const error = new Error('Unsupported platform. Supported platforms: YouTube, TikTok, Instagram, Facebook, Twitter/X');
      error.statusCode = 400;
      throw error;
    }

    res.json({ platform, url });
  } catch (err) {
    next(err);
  }
};

/**
 * Get video information (title, duration, thumbnail, available formats)
 */
export const getVideoInfo = async (req, res, next) => {
  try {
    const { url, quality } = req.body;

    if (!url) {
      const error = new Error('URL is required');
      error.statusCode = 400;
      throw error;
    }

    if (!validateUrl(url)) {
      const error = new Error('Invalid URL format');
      error.statusCode = 400;
      throw error;
    }

    const platform = detectVideoplatform(url);
    if (!platform) {
      const error = new Error('Unsupported platform');
      error.statusCode = 400;
      throw error;
    }

    // Fetch video metadata
    const videoInfo = await fetchVideoInfo(url);

    res.json({
      success: true,
      data: {
        title: videoInfo.title,
        duration: videoInfo.duration,
        platform: platform,
        thumbnail: videoInfo.thumbnail,
        formats: videoInfo.formats || ['1080p', '720p', '480p', '360p', 'audio']
      }
    });
  } catch (err) {
    next(err);
  }
};

/**
 * Download video
 */
export const downloadVideo = async (req, res, next) => {
  try {
    const { url, quality } = req.body;

    if (!url || !quality) {
      const error = new Error('URL and quality are required');
      error.statusCode = 400;
      throw error;
    }

    // Get download link
    const downloadLink = await extractDownloadLink(url, quality);

    res.json({
      success: true,
      downloadUrl: downloadLink.url,
      filename: downloadLink.filename,
      size: downloadLink.size,
      format: downloadLink.format
    });
  } catch (err) {
    next(err);
  }
};
