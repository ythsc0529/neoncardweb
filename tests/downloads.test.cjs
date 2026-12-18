'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const http = require('node:http');
const { createHash } = require('node:crypto');
const { verifyDownload } = require('../scripts/downloads.cjs');
test('launcher size, executable signature and SHA-256 match release metadata', () => {
  const { metadata } = verifyDownload();
  assert.equal(metadata.version, '0.2.2');
  assert.equal(metadata.signed, false);
});
test('altered installer bytes cannot be built or published', () => {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'neoncardweb-hash-'));
  try {
    fs.copyFileSync(path.resolve(__dirname, '../downloads/metadata.json'), path.join(directory, 'metadata.json'));
    fs.writeFileSync(path.join(directory, JSON.parse(fs.readFileSync(path.join(directory, 'metadata.json'))).filename), 'MZ invalid installer');
    assert.throws(() => verifyDownload(directory), /SHA-256/);
  } finally { fs.rmSync(directory, { recursive: true, force: true }); }
});
test('download HTTP response, ranges, and private source boundaries work', async t => {
  const { handler } = require('../preview/server.cjs');
  const server = http.createServer(handler);
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  t.after(() => { server.closeAllConnections(); return new Promise(resolve => server.close(resolve)); });
  const base = `http://127.0.0.1:${server.address().port}`;
  const { metadata } = verifyDownload();
  const html = await (await fetch(base + '/')).text();
  assert.ok(html.includes(`href="/downloads/${metadata.filename}"`));
  assert.ok(html.includes(`<span data-launcher-version>${metadata.version}</span>`));
  assert.ok(!html.includes('/downloads/metadata.json'));
  const response = await fetch(`${base}/downloads/${metadata.filename}`);
  assert.equal(response.status, 200);
  assert.match(response.headers.get('content-disposition'), /attachment/);
  assert.equal(Number(response.headers.get('content-length')), metadata.size);
  assert.equal(createHash('sha256').update(Buffer.from(await response.arrayBuffer())).digest('hex'), metadata.sha256);
  const range = await fetch(`${base}/downloads/${metadata.filename}`, { headers: { Range: 'bytes=0-1' } });
  assert.equal(range.status, 206);
  assert.equal(Buffer.from(await range.arrayBuffer()).toString(), 'MZ');
  assert.equal((await fetch(`${base}/downloads/${metadata.filename}`, { headers: { Range: 'bytes=999999999-' } })).status, 416);
  for (const name of ['/AGENTS.md', '/.git/config', '/scripts/build.cjs', '/AI_GUIDE.md', '/downloads/metadata.json', '/downloads/unknown.exe']) assert.equal((await fetch(base + name)).status, 404);
});
