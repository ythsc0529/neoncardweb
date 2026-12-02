'use strict';
const fs = require('node:fs');
const path = require('node:path');
const { createHash } = require('node:crypto');
const root = path.resolve(__dirname, '..');
function verifyDownload(directory = path.join(root, 'downloads')) {
  const metadata = JSON.parse(fs.readFileSync(path.join(directory, 'metadata.json'), 'utf8'));
  if (!/^UptoyouStudio-Setup-[\d.]+\.exe$/.test(metadata.filename) || !/^\d+\.\d+\.\d+$/.test(metadata.version) || metadata.filename !== `UptoyouStudio-Setup-${metadata.version}.exe` || !/^[a-f0-9]{64}$/.test(metadata.sha256) || !Number.isSafeInteger(metadata.size) || metadata.size <= 0) throw new Error('Invalid launcher download metadata.');
  const file = path.join(directory, metadata.filename);
  const bytes = fs.readFileSync(file);
  if (bytes.length !== metadata.size || createHash('sha256').update(bytes).digest('hex') !== metadata.sha256) throw new Error('Installer size or SHA-256 does not match metadata.');
  if (bytes[0] !== 0x4d || bytes[1] !== 0x5a) throw new Error('Not a Windows executable.');
  return { metadata, file };
}
function renderDownloadInfo(html, metadata) {
  const slots = [
    [/(<a\b[^>]*\bid="windows-download"[^>]*\bhref=")[^"]*(")/, `/downloads/${metadata.filename}`],
    [/(<span data-launcher-version>)[^<]*(<\/span>)/, metadata.version],
    [/(<span data-launcher-size>)[^<]*(<\/span>)/, `${(metadata.size / 1024 / 1024).toFixed(2)} MiB`]
  ];
  for (const [pattern, value] of slots) {
    if (!pattern.test(html)) throw new Error('Missing launcher information slot in index.html.');
    html = html.replace(pattern, (_, before, after) => before + value + after);
  }
  return html;
}
module.exports = { verifyDownload, renderDownloadInfo };
