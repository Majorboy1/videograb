import fs from 'fs/promises';
import path from 'path';
import { execFile } from 'child_process';
import NodeCache from 'node-cache';
import { fileURLToPath } from 'url';

const cache = new NodeCache({ stdTTL: 60 * (process.env.CACHE_EXPIRY_MINUTES || 30) });

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const backendRoot = path.resolve(__dirname, '..', '..');
const ytDlpPath = path.join(backendRoot, 'bin', 'yt-dlp.exe');
const downloadsDir = path.join(backendRoot, 'downloads');

const qualityFormats = {
  '1080p': 'best[height<=1080]/best',
  '720p': 'best[height<=720]/best',
  '480p': 'best[height<=480]/best',
  '360p': 'best[height<=360]/best',
  'audio': 'bestaudio/best',
  'Audio Only': 'bestaudio/best'
};

const supportedFormats = ['1080p', '720p', '480p', '360p', 'Audio Only'];

const runYtDlp = (args) =>
  new Promise((resolve, reject) => {
    execFile(ytDlpPath, args, { windowsHide: true, maxBuffer: 1024 * 1024 * 20 }, (error, stdout, stderr) => {
      if (error) {
        reject(new Error(stderr?.trim() || error.message || 'yt-dlp command failed'));
        return;
      }

      resolve(stdout.trim());
    });
  });

const ensureDownloader = async () => {
  try {
    await fs.access(ytDlpPath);
  } catch {
    throw new Error('yt-dlp binary is missing. Expected file at backend/bin/yt-dlp.exe');
  }
};

const formatDuration = (durationInSeconds) => {
  if (!durationInSeconds || Number.isNaN(durationInSeconds)) {
    return 'Unknown';
  }

  const hours = Math.floor(durationInSeconds / 3600);
  const minutes = Math.floor((durationInSeconds % 3600) / 60);
  const seconds = Math.floor(durationInSeconds % 60);

  if (hours > 0) {
    return [hours, minutes, seconds].map((value) => String(value).padStart(2, '0')).join(':');
  }

  return [minutes, seconds].map((value) => String(value).padStart(2, '0')).join(':');
};

export const getDownloadsDir = () => downloadsDir;

export const fetchVideoInfo = async (url) => {
  const cached = cache.get(url);
  if (cached) {
    return cached;
  }

  await ensureDownloader();

  const rawOutput = await runYtDlp([
    '--dump-single-json',
    '--skip-download',
    '--no-playlist',
    '--no-warnings',
    url
  ]);

  const parsed = JSON.parse(rawOutput);
  const videoInfo = {
    title: parsed.title || 'Untitled video',
    duration: parsed.duration_string || formatDuration(parsed.duration),
    thumbnail: parsed.thumbnail || null,
    formats: supportedFormats,
    url
  };

  cache.set(url, videoInfo);
  return videoInfo;
};

export const extractDownloadLink = async (url, quality) => {
  await ensureDownloader();
  await fs.mkdir(downloadsDir, { recursive: true });

  const selectedQuality = qualityFormats[quality] || qualityFormats['1080p'];
  const outputTemplate = '%(title).120B-%(id)s.%(ext)s';

  const rawOutput = await runYtDlp([
    '--no-playlist',
    '--no-warnings',
    '--restrict-filenames',
    '--paths',
    downloadsDir,
    '-o',
    outputTemplate,
    '-f',
    selectedQuality,
    '--print',
    'after_move:filepath',
    url
  ]);

  const savedFilePath = rawOutput
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .pop();

  if (!savedFilePath) {
    throw new Error('Download completed but no saved file path was returned.');
  }

  const fileName = path.basename(savedFilePath);
  const stats = await fs.stat(savedFilePath);

  return {
    url: `http://localhost:${process.env.PORT || 5000}/downloads/${encodeURIComponent(fileName)}`,
    filename: fileName,
    size: `${(stats.size / (1024 * 1024)).toFixed(2)} MB`,
    format: path.extname(fileName).replace('.', '') || quality
  };
};
