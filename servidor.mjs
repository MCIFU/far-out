// Servidor mínimo para jugar en el ordenador sin instalar nada más: node servidor.mjs [puerto]
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { join, normalize, extname } from 'node:path';
import { fileURLToPath } from 'node:url';
const RAIZ = fileURLToPath(new URL('.', import.meta.url)), PUERTO = +process.argv[2] || 8123;
const TIPO = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript', '.png': 'image/png', '.jpg': 'image/jpeg', '.ico': 'image/x-icon', '.webmanifest': 'application/manifest+json', '.json': 'application/json' };
createServer(async (q, r) => {
  const p = decodeURIComponent(q.url.split('?')[0]), f = normalize(join(RAIZ, p === '/' ? 'index.html' : p));
  try { if (!f.startsWith(RAIZ)) throw 0; const d = await readFile(f); r.writeHead(200, { 'content-type': TIPO[extname(f)] || 'application/octet-stream' }); r.end(d); }
  catch { r.writeHead(404); r.end('No existe'); }
}).listen(PUERTO, '127.0.0.1', () => console.log(`Far Out en http://localhost:${PUERTO}`));
