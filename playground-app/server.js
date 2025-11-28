const http = require('http');
const fs = require('fs');
const path = require('path');

const PUBLIC_DIR = path.join(__dirname, 'public');
const port = process.env.PORT || 3000;

function contentType(filePath) {
  if (filePath.endsWith('.html')) return 'text/html; charset=utf-8';
  if (filePath.endsWith('.css')) return 'text/css; charset=utf-8';
  if (filePath.endsWith('.js')) return 'application/javascript; charset=utf-8';
  return 'text/plain; charset=utf-8';
}

const server = http.createServer((req, res) => {
  const method = req.method;
  const url = req.url.split('?')[0];

  if (method === 'POST' && url === '/submit') {
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', () => {
      const params = new URLSearchParams(body);
      const name = params.get('name') || 'friend';
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(`<html><head><title>Thanks</title></head><body><h1>Thanks, ${escapeHtml(name)}!</h1><p>Your form was submitted.</p></body></html>`);
    });
    return;
  }

  // map root to index.html
  let filePath = url === '/' ? '/index.html' : url;
  // prevent directory traversal
  filePath = path.normalize(filePath).replace(/^\.+/, '');
  const abs = path.join(PUBLIC_DIR, filePath);

  fs.readFile(abs, (err, data) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Not found');
      return;
    }
    res.writeHead(200, { 'Content-Type': contentType(filePath) });
    res.end(data);
  });
});

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;','\'':'&#39;'})[c]);
}

server.listen(port, () => {
  console.log(`Playground app running at http://localhost:${port}`);
});

module.exports = server;
