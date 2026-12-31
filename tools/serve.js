// Serves the app at http://localhost:8123 so you can try it in a browser.
const http = require('node:http'),
  fs = require('node:fs'),
  path = require('node:path');
const root = path.join(__dirname, '..', 'app'),
  types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2' };
http
  .createServer((req, res) => {
    const url = new URL(req.url, 'http://localhost').pathname,
      file = path.join(root, url === '/' ? 'index.html' : url);
    if (!file.startsWith(root) || !fs.existsSync(file) || fs.statSync(file).isDirectory())
      return res.writeHead(404).end();
    res.writeHead(200, { 'content-type': types[path.extname(file)] || 'text/plain' });
    fs.createReadStream(file).pipe(res);
  })
  .listen(8123, '127.0.0.1', () => console.log('Caloriely is at http://localhost:8123'));
