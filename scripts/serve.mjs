import { createReadStream, existsSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, normalize } from 'node:path';

const root = process.argv[2] ?? '.';
const port = Number(process.env.PORT ?? 5173);

const contentTypes = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
};

createServer((request, response) => {
  const url = new URL(request.url ?? '/', `http://${request.headers.host}`);
  const safePath = normalize(url.pathname).replace(/^\.\.(?:\/|$)/, '');
  const filePath = join(root, safePath === '/' ? 'index.html' : safePath);
  const fallbackPath = join(root, 'index.html');
  const targetPath = existsSync(filePath) ? filePath : fallbackPath;

  response.setHeader('Content-Type', contentTypes[extname(targetPath)] ?? 'application/octet-stream');
  createReadStream(targetPath).pipe(response);
}).listen(port, '0.0.0.0', () => {
  console.log(`QuillionHQ is running at http://localhost:${port}`);
});
