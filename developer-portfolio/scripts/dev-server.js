import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { extname, resolve, sep } from 'node:path';
import * as chat from '../api/chat.js';
import * as contact from '../api/contact.js';

const root = resolve(fileURLToPath(new URL('..', import.meta.url)));
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.pdf': 'application/pdf', '.json': 'application/json; charset=utf-8' };
const port = Number(process.env.PORT || 8000);

createServer(async (incoming, outgoing) => {
  try {
    const url = new URL(incoming.url, `http://${incoming.headers.host || `localhost:${port}`}`);
    if (url.pathname === '/api/chat' || url.pathname === '/api/contact') {
      const init = { method: incoming.method, headers: incoming.headers };
      if (!['GET', 'HEAD'].includes(incoming.method)) { init.body = incoming; init.duplex = 'half'; }
      const request = new Request(url, init);
      const isContact = url.pathname === '/api/contact';
      const handler = (isContact ? contact : chat)[incoming.method];
      const response = typeof handler === 'function'
        ? await handler(request)
        : Response.json({ error: 'Method not allowed.' }, { status: 405, headers: { Allow: isContact ? 'POST' : 'GET, POST' } });
      outgoing.writeHead(response.status, Object.fromEntries(response.headers));
      outgoing.end(Buffer.from(await response.arrayBuffer()));
      return;
    }
    if (!['GET', 'HEAD'].includes(incoming.method)) {
      outgoing.writeHead(405); outgoing.end('Method not allowed'); return;
    }
    const pathname = decodeURIComponent(url.pathname);
    const relative = pathname === '/' ? '/index.html' : pathname;
    const file = resolve(root, `.${relative}`);
    if (!file.startsWith(root + sep) || pathname.split('/').some(part => part.startsWith('.'))
      || /^\/(?:api|tests|scripts)\//.test(pathname) || /\/(?:package(?:-lock)?|vercel)\.json$/.test(pathname)) {
      outgoing.writeHead(404); outgoing.end('Not found'); return;
    }
    const bytes = await readFile(file);
    outgoing.writeHead(200, { 'Content-Type': types[extname(file)] || 'application/octet-stream', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' });
    outgoing.end(incoming.method === 'HEAD' ? undefined : bytes);
  } catch (error) {
    outgoing.writeHead(error?.code === 'ENOENT' ? 404 : 500);
    outgoing.end(error?.code === 'ENOENT' ? 'Not found' : 'Unable to serve request');
  }
}).listen(port, '0.0.0.0', () => console.log(`Portfolio preview: http://localhost:${port}`));
