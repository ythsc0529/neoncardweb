'use strict';
const fs = require('node:fs');
const path = require('node:path');
const { verifyDownload, renderDownloadInfo } = require('./downloads.cjs');
const root = path.resolve(__dirname, '..');
const output = path.join(root, 'dist');
const { metadata, file } = verifyDownload();
// This fixed, repository-owned build directory is the only deletion target.
if (path.dirname(output) !== root || path.basename(output) !== 'dist') throw new Error('Unsafe build directory');
fs.rmSync(output, { recursive: true, force: true });
fs.mkdirSync(path.join(output, 'downloads'), { recursive: true });
fs.writeFileSync(path.join(output, 'index.html'), renderDownloadInfo(fs.readFileSync(path.join(root, 'index.html'), 'utf8'), metadata));
for (const filename of ['styles.css', 'hero.css', 'app.js', '_headers', 'robots.txt', '404.html']) fs.copyFileSync(path.join(root, filename), path.join(output, filename));
fs.cpSync(path.join(root, 'assets'), path.join(output, 'assets'), { recursive: true });
fs.copyFileSync(file, path.join(output, 'downloads', metadata.filename));
console.log(`Built standalone website with verified launcher ${metadata.version} (${metadata.size} bytes).`);
