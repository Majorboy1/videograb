# API Implementation Guide

This document explains the backend API structure and how to integrate actual video downloading functionality.

## Architecture

The backend follows a standard MVC-like pattern:

```
server.js (Express setup & middleware)
  ├── routes/videoRoutes.js (Route definitions)
  │   └── POST /api/videos/detect
  │   └── POST /api/videos/info
  │   └── POST /api/videos/download
  │   └── GET /api/videos/supported-platforms
  │
  ├── controllers/videoController.js (Request handling)
  │   ├── detectPlatform()
  │   ├── getVideoInfo()
  │   └── downloadVideo()
  │
  ├── services/videoService.js (Business logic)
  │   ├── fetchVideoInfo()
  │   └── extractDownloadLink()
  │
  ├── middleware/ (Custom middleware)
  │   ├── errorHandler.js
  │   └── requestLogger.js
  │
  └── utils/ (Utility functions)
      └── validators.js
```

## Next Steps for Integration

### 1. Install Video Download Library

The project is set up to use `yt-dlp`. To integrate:

```bash
# Install Python-based video downloader bindings
npm install yt-dlp-exec
# or
npm install youtube-dl-exec
```

### 2. Update videoService.js

Add actual video downloading logic:

```javascript
import { exec } from 'youtube-dl-exec';

export const fetchVideoInfo = async (url) => {
  const info = await exec(url, {
    dumpJson: true,
    quiet: true,
  });

  return {
    title: info.title,
    duration: info.duration,
    thumbnail: info.thumbnail,
    formats: info.formats || [],
  };
};
```

### 3. Configure Download Directory

Add to `.env`:
```
DOWNLOADS_DIR=./downloads
MAX_VIDEO_SIZE_MB=500
```

### 4. Implement Streaming/Direct Download

Update `downloadVideo` to either:
- Stream the file directly
- Return a download URL
- Queue for background processing

### 5. Add Error Handling

Implement specific error handlers for:
- Network errors
- Unsupported platforms
- Video restrictions (geo-blocking, age verification)
- Size limit exceeded
- Invalid URLs

## Common Integration Libraries

| Library | Platform | Pros | Cons |
|---------|----------|------|------|
| yt-dlp-exec | All | Works offline, newest | Requires Python |
| youtube-dl | YouTube, TikTok, etc | Popular, maintained | May be outdated |
| Puppeteer | All | Full browser control | Heavy, slow |
| Fluent-ffmpeg | All (converter) | Video processing | Requires ffmpeg binary |

## API Error Responses

All errors follow this format:

```json
{
  "error": "Error message",
  "status": 400,
  "timestamp": "2024-01-15T10:30:00Z"
}
```

## Testing the API

Use cURL or Postman:

```bash
# Detect platform
curl -X POST http://localhost:5000/api/videos/detect \
  -H "Content-Type: application/json" \
  -d '{"url":"https://youtube.com/watch?v=dQw4w9WgXcQ"}'

# Get video info
curl -X POST http://localhost:5000/api/videos/info \
  -H "Content-Type: application/json" \
  -d '{"url":"https://youtube.com/watch?v=dQw4w9WgXcQ","quality":"1080p"}'
```

## Performance Optimization

- Cache video metadata (already implemented with Node-Cache)
- Implement request rate limiting
- Add video download queue management
- Use CDN for serving large files
- Implement compression for API responses

## Security Considerations

- Validate all URLs before processing
- Implement CORS properly
- Add request size limits
- Sanitize user input
- Add rate limiting per IP
- Implement authentication for premium features
- Store downloads securely
