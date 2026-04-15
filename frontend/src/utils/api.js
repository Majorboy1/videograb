const API_BASE_URL = 'http://localhost:5000/api';

const ENDPOINTS = {
  DETECT_PLATFORM: `${API_BASE_URL}/videos/detect`,
  GET_VIDEO_INFO: `${API_BASE_URL}/videos/info`,
  DOWNLOAD_VIDEO: `${API_BASE_URL}/videos/download`,
};

/**
 * Detect platform from URL (compatible with API)
 */
export const detectPlatformAPI = async (url) => {
  try {
    const response = await fetch(ENDPOINTS.DETECT_PLATFORM, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ url })
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to detect platform');
    }

    return await response.json();
  } catch (err) {
    throw new Error(err.message || 'Platform detection failed');
  }
};

/**
 * Fetch video information (compatible with API)
 */
export const fetchVideoInfoAPI = async (url, quality = '1080p') => {
  try {
    const response = await fetch(ENDPOINTS.GET_VIDEO_INFO, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ url, quality })
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to fetch video info');
    }

    return await response.json();
  } catch (err) {
    throw new Error(err.message || 'Fetch video info failed');
  }
};

/**
 * Download video (compatible with API)
 */
export const downloadVideoAPI = async (url, quality) => {
  try {
    const response = await fetch(ENDPOINTS.DOWNLOAD_VIDEO, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ url, quality })
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to download video');
    }

    return await response.json();
  } catch (err) {
    throw new Error(err.message || 'Download failed');
  }
};

// Backward compatible exports
export const detectPlatform = detectPlatformAPI;
export const getVideoInfo = fetchVideoInfoAPI;
export const downloadVideo = downloadVideoAPI;
