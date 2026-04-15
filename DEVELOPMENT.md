# VideoGrab - Development Mode

This guide helps you set up and run VideoGrab in development mode.

## Quick Start

### 1. Install Dependencies
```bash
npm run install-all
```

### 2. Configure Environment
```bash
# Backend
cd backend
cp .env.example .env

# Frontend
cd ../frontend
cp .env.example .env.local
cd ..
```

### 3. Run Development Servers
```bash
npm run dev
```

This will start:
- **Frontend**: http://localhost:5173 (Vite dev server with HMR)
- **Backend**: http://localhost:5000 (Express server with nodemon auto-reload)

## Individual Server Commands

### Run Backend Only
```bash
npm run backend
```
- Port: 5000
- Auto-reloads on file changes

### Run Frontend Only
```bash
npm run frontend
```
- Port: 5173
- Hot Module Replacement (HMR) enabled

## File Structure

```
root (http://localhost:5173)
├── backend/ (API: http://localhost:5000/api/*)
│   └── API always runs on port 5000
└── frontend/ (UI runs on port 5173)
    └── Proxies to backend via Vite config
```

## API Proxy

The frontend's Vite dev server automatically proxies `/api` requests to the backend:
- Request: `http://localhost:5173/api/videos/detect`
- Forwards to: `http://localhost:5000/api/videos/detect`

## Stop Servers

Press `Ctrl+C` in the terminal to stop the development servers.

## Troubleshooting

### Port Already in Use
If ports 5000 or 5173 are already in use, update:
- Backend: `backend/.env` - Change `PORT`
- Frontend: `frontend/vite.config.js` - Change `server.port`

### Modules Not Found
```bash
cd backend && npm install
cd ../frontend && npm install
```

### Clear Cache
```bash
cd backend && rm -rf node_modules && npm install
cd ../frontend && rm -rf node_modules && npm install
```

## Next Steps

Once running, you can:
1. Open http://localhost:5173 in your browser
2. Test the video download functionality
3. Check backend logs in the terminal
4. Look at `backend/src/` for API implementation
5. Modify `frontend/src/` for UI changes
