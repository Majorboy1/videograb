/**
 * Validate if string is a valid URL
 */
export const validateUrl = (url) => {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
};

/**
 * Detect video platform from URL
 */
export const detectVideoplatform = (url) => {
  if (!url) return null;

  const urlLower = url.toLowerCase();

  if (urlLower.includes('youtube.com') || urlLower.includes('youtu.be')) return 'youtube';
  if (urlLower.includes('tiktok.com')) return 'tiktok';
  if (urlLower.includes('instagram.com')) return 'instagram';
  if (urlLower.includes('facebook.com') || urlLower.includes('fb.watch')) return 'facebook';
  if (urlLower.includes('twitter.com') || urlLower.includes('x.com')) return 'twitter';

  return null;
};

/**
 * Validate quality format
 */
export const validateQuality = (quality) => {
  const validQualities = ['1080p', '720p', '480p', '360p', 'audio'];
  return validQualities.includes(quality);
};
