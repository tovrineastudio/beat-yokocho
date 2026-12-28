import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const publicDir = path.join(__dirname, 'public');

const rawPort =
  process.env.DEFAULT_APP_PORT && process.env.PORT === process.env.NGINX_PORT
    ? process.env.DEFAULT_APP_PORT
    : process.env.PORT;
const PORT = Number(rawPort) || 3000;
const HOST = process.env.HOST || '0.0.0.0';

const blockedFiles = new Set([
  '/server.js',
  '/package.json',
  '/package-lock.json',
  '/bun.lock',
  '/metadata.json',
]);

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.mp3': 'audio/mpeg',
  '.wav': 'audio/wav',
  '.ogg': 'audio/ogg',
};

function resolveSafeFile(baseDir, relPath) {
  const fullPath = path.resolve(baseDir, relPath);
  if (fullPath !== baseDir && !fullPath.startsWith(baseDir + path.sep)) {
    return null;
  }
  try {
    const stat = fs.statSync(fullPath);
    if (stat.isFile()) return { fullPath, stat };
  } catch {
    return null;
  }
  return null;
}

const server = http.createServer((req, res) => {
  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Method Not Allowed');
    return;
  }

  let pathname = '/';
  try {
    pathname = decodeURIComponent(new URL(req.url || '/', 'http://localhost').pathname);
  } catch {
    res.writeHead(400);
    res.end('Bad Request');
    return;
  }

  if (
    blockedFiles.has(pathname) ||
    pathname.startsWith('/scripts/') ||
    pathname.split('/').some(seg => seg.startsWith('.'))
  ) {
    res.writeHead(404);
    res.end('Not Found');
    return;
  }

  const relPath = pathname === '/' ? 'index.html' : pathname.replace(/^\/+/, '');
  const found = resolveSafeFile(publicDir, relPath) || resolveSafeFile(__dirname, relPath);

  if (!found) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Not Found');
    return;
  }

  const ext = path.extname(found.fullPath).toLowerCase();
  const contentType = pathname === '/manifest.json'
    ? 'application/manifest+json; charset=utf-8'
    : (MIME_TYPES[ext] || 'application/octet-stream');
  const headers = {
    'Content-Type': contentType,
    'Content-Length': found.stat.size,
  };
  if (
    pathname === '/' ||
    pathname === '/sw.js' ||
    pathname === '/manifest.json' ||
    pathname === '/pwa-assets.json' ||
    /\.(html|js|mjs|css)$/i.test(pathname)
  ) {
    headers['Cache-Control'] = 'no-store';
  }

  res.writeHead(200, headers);
  if (req.method === 'HEAD') {
    res.end();
    return;
  }

  const stream = fs.createReadStream(found.fullPath);
  stream.on('error', () => {
    if (!res.headersSent) res.writeHead(500);
    res.end();
  });
  stream.pipe(res);
});

server.on('error', err => {
  console.error('Server failed to start:', err);
  process.exit(1);
});

server.listen(PORT, HOST, () => {
  console.log(`Server running at http://${HOST}:${PORT}`);
});

for (const signal of ['SIGINT', 'SIGTERM']) {
  process.on(signal, () => {
    const forceExit = setTimeout(() => process.exit(0), 500);
    forceExit.unref?.();
    server.close(() => process.exit(0));
    server.closeAllConnections?.();
  });
}
