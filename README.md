# VideoGrab - Full Stack Video Downloader

A modern, full-stack web application for downloading videos from multiple platforms including YouTube, TikTok, Instagram, Facebook, and Twitter/X.

## Features

- ✨ **Multi-Platform Support**: Download from YouTube, TikTok, Instagram, Facebook, and Twitter/X
- 🎬 **Quality Selection**: Choose from multiple quality options including 1080p, 720p, 480p, 360p, and audio-only
- 🚀 **Fast & Efficient**: Optimized download speeds with progress tracking
- 🎨 **Modern UI**: Beautiful glassmorphism design with dark theme
- 📱 **Responsive Design**: Works perfectly on desktop and mobile devices
- ⚡ **Real-time Detection**: Automatically detects video platform from URL

## Project Structure

```
videograb/
├── backend/                 # Node.js/Express API server
│   ├── src/
│   │   ├── server.js       # Main server entry point
│   │   ├── routes/         # API route definitions
│   │   ├── controllers/    # Request handlers
│   │   ├── services/       # Business logic
│   │   ├── middleware/     # Custom middleware
│   │   └── utils/          # Utility functions
│   └── package.json
│
├── frontend/               # React + Vite application
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── utils/          # Helper functions & API calls
│   │   ├── hooks/          # Custom React hooks
│   │   ├── App.jsx         # Main App component
│   │   └── main.jsx        # Entry point
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
├── package.json            # Root package.json for monorepo scripts
├── docker-compose.yml      # Docker setup for easy deployment
└── README.md
```

## Tech Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **Axios** - HTTP client
- **yt-dlp** - Video extraction (can be integrated)
- **Node-Cache** - In-memory caching

### Frontend
- **React 18** - UI library
- **Vite** - Build tool & dev server
- **Axios** - HTTP client

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd videograb
   ```

2. **Install all dependencies**
   ```bash
   npm run install-all
   ```

   Or manually:
   ```bash
   npm install
   cd backend && npm install
   cd ../frontend && npm install
   cd ..
   ```

### Running the Application

#### Development Mode (Both Frontend & Backend)
```bash
npm run dev
```

This will start:
- Frontend: http://localhost:5173
- Backend API: http://localhost:5000

#### Backend Only
```bash
npm run backend
```

#### Frontend Only
```bash
npm run frontend
```

### Environment Setup

1. **Backend Configuration**
   ```bash
   cd backend
   cp .env.example .env
   ```

   Edit `.env` with your settings:
   ```
   PORT=5000
   NODE_ENV=development
   FRONTEND_URL=http://localhost:5173
   MAX_VIDEO_SIZE_MB=500
   ALLOWED_PLATFORMS=youtube,tiktok,instagram,facebook,twitter
   ```

2. **Frontend Configuration (Optional)**
   ```bash
   cd frontend
   cp .env.example .env.local
   ```

## API Documentation

### Available Endpoints

#### 1. Detect Platform
```
POST /api/videos/detect
Body: { url: "https://youtube.com/watch?v=..." }
Response: { platform: "youtube", url: "..." }
```

#### 2. Get Video Info
```
POST /api/videos/info
Body: { url: "https://youtube.com/watch?v=...", quality: "1080p" }
Response: { 
  success: true,
  data: { 
    title: "...", 
    duration: "3:42", 
    platform: "youtube",
    thumbnail: "...",
    formats: ["1080p", "720p", ...]
  }
}
```

#### 3. Download Video
```
POST /api/videos/download
Body: { url: "https://youtube.com/watch?v=...", quality: "1080p" }
Response: { 
  success: true,
  downloadUrl: "...",
  filename: "video.mp4",
  size: "50MB",
  format: "1080p"
}
```

#### 4. Get Supported Platforms
```
GET /api/videos/supported-platforms
Response: { 
  platforms: [
    { id: "youtube", label: "YouTube" },
    ...
  ]
}
```

#### 5. Health Check
```
GET /api/health
Response: { status: "Server is running", timestamp: "..." }
```

## Docker Setup

To run with Docker:

```bash
docker-compose up
```

This will start both frontend and backend services.

## Build for Production

```bash
npm run build
```

This creates optimized builds for both frontend and backend.

## Project Roadmap

- [ ] Integrate actual video downloading library (youtube-dlp)
- [ ] Add user accounts and download history
- [ ] Implement queue management for multiple downloads
- [ ] Add playlist support
- [ ] Video format conversion
- [ ] Database integration (MongoDB/PostgreSQL)
- [ ] Authentication & authorization
- [ ] Rate limiting
- [ ] Advanced scheduling

## Contributing

Pull requests are welcome. For major changes, please open an issue first to discuss what you would like to change.

## License

MIT

## Support

For issues, questions, or suggestions, please open an issue in the repository.

---

Made with ❤️ by VideoGrab Team
