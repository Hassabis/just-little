// 零依赖本地预览：npm run dev
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
const root = join(import.meta.dirname, '..', 'public'), first = +process.env.PORT || 5173;
const T = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.png': 'image/png', '.woff2': 'font/woff2', '.txt': 'text/plain' };
const server = createServer(async (q, s) => {
  const p = normalize(decodeURIComponent(new URL(q.url, 'http://x').pathname));
  try { const f = join(root, p.endsWith('/') ? p + 'index.html' : p), b = await readFile(f); s.writeHead(200, { 'content-type': T[extname(f)] || 'application/octet-stream', 'cache-control': 'no-store' }); s.end(b); } catch { s.writeHead(404); s.end('404'); }
});
let port = first; // 端口被占用就往后找
server.on('error', (e) => { if (e.code === 'EADDRINUSE' && port < first + 20) server.listen(++port); else throw e; });
server.on('listening', () => console.log(`http://localhost:${port}`));
server.listen(port);
