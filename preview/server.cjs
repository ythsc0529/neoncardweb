'use strict';
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const { verifyDownload, renderDownloadInfo } = require('../scripts/downloads.cjs');
const { metadata } = verifyDownload();
const allowedRoot = new Set(['index.html', 'styles.css', 'hero.css', 'app.js', 'robots.txt', '404.html']);
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.json': 'application/json; charset=utf-8', '.exe': 'application/octet-stream', '.txt': 'text/plain; charset=utf-8' };
function mobilePreview() {
  return '<!doctype html><html lang="zh-Hant"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>霓虹牌官網 · 390px 手機預覽</title><style>body{margin:0;background:#ddd8cf;font:14px system-ui;color:#171717}header{padding:12px;text-align:center}iframe{display:block;margin:0 auto;border:0;width:390px;max-width:100%;height:calc(100dvh - 43px);background:#fffdf7}</style></head><body><header>霓虹牌官網 · 390px 手機預覽</header><iframe title="官網手機版" src="/index.html"></iframe></body></html>';
}
function handler(req, res) {
  const url = new URL(req.url, 'http://127.0.0.1');
  if (!['GET', 'HEAD'].includes(req.method)) { res.writeHead(405, { Allow: 'GET, HEAD' }); res.end(); return; }
  if (url.pathname === '/preview/index.html' && url.searchParams.has('mobile')) { res.writeHead(200, { 'Content-Type': types['.html'], 'Cache-Control': 'no-store' }); res.end(req.method === 'HEAD' ? '' : mobilePreview()); return; }
  let name;
  try { name = decodeURIComponent(url.pathname).replace(/^\//, ''); } catch { res.writeHead(400); res.end(); return; }
  if (name === '' || name === 'preview/index.html') name = 'index.html';
  const isAsset = /^assets\/[a-z0-9-]+\.(svg|png)$/.test(name);
  const isDownload = name === `downloads/${metadata.filename}`;
  if (!allowedRoot.has(name) && !isAsset && !isDownload) { res.writeHead(404); res.end('找不到頁面'); return; }
  const target = path.resolve(root, name);
  if (!target.startsWith(root + path.sep) || !fs.existsSync(target)) { res.writeHead(404); res.end(); return; }
  if (name === 'index.html') {
    const html = Buffer.from(renderDownloadInfo(fs.readFileSync(target, 'utf8'), metadata));
    res.writeHead(200, { 'Content-Type': types['.html'], 'Cache-Control': 'no-store', 'Content-Length': html.length });
    res.end(req.method === 'HEAD' ? undefined : html);
    return;
  }
  const size = fs.statSync(target).size;
  const headers = { 'Content-Type': types[path.extname(target)] || 'application/octet-stream', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff', 'Accept-Ranges': 'bytes' };
  if (path.extname(target) === '.exe') headers['Content-Disposition'] = `attachment; filename="${metadata.filename}"`;
  let start = 0, end = size - 1, status = 200;
  if (req.headers.range) {
    const match = /^bytes=(\d+)-(\d*)$/.exec(req.headers.range);
    if (!match) { res.writeHead(416, { 'Content-Range': `bytes */${size}` }); res.end(); return; }
    start = Number(match[1]); end = match[2] ? Number(match[2]) : size - 1;
    if (start > end || end >= size || !Number.isSafeInteger(start) || !Number.isSafeInteger(end)) { res.writeHead(416, { 'Content-Range': `bytes */${size}` }); res.end(); return; }
    status = 206; headers['Content-Range'] = `bytes ${start}-${end}/${size}`;
  }
  headers['Content-Length'] = end - start + 1;
  res.writeHead(status, headers);
  if (req.method === 'HEAD') { res.end(); return; }
  fs.createReadStream(target, { start, end }).pipe(res);
}
if (require.main === module) http.createServer(handler).listen(4175, '127.0.0.1', () => console.log('NeonCard official site: http://127.0.0.1:4175/preview/index.html | mobile: /preview/index.html?mobile'));
module.exports = { handler };
