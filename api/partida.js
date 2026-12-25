// Partida compartida entre los aparatos de un mismo jugador. Guarda un JSON pequeño por código.
import { createHash } from 'node:crypto';

const URL_ = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
const ANIO = 60 * 60 * 24 * 400;
const json = (o, status = 200) => Response.json(o, { status, headers: { 'cache-control': 'no-store' } });
const redis = async (...cmd) => {
  const r = await fetch(URL_, { method: 'POST', headers: { authorization: `Bearer ${TOKEN}` }, body: JSON.stringify(cmd) });
  const o = await r.json();
  if (!r.ok || o.error) throw new Error('almacen');
  return o.result;
};
// escribe solo si nadie ha guardado desde la última vez que miraste; si no, devuelve lo que hay
const GUARDA = `local a=redis.call('GET',KEYS[1])
if a then if cjson.decode(a).v~=tonumber(ARGV[1]) then return a end end
redis.call('SET',KEYS[1],ARGV[2],'EX',ARGV[3]) return 'OK'`;
const vale = s => !!s && typeof s === 'object' && !Array.isArray(s) && ['flights', 'coins', 'ship', 'gen'].every(k => Number.isFinite(s[k])) && typeof s.lv === 'object';

export function GET() { return json({ listo: !!(URL_ && TOKEN) }); }

export async function POST(req) {
  if (!URL_ || !TOKEN) return json({ error: 'sin almacén' }, 503);
  const de = req.headers.get('origin');
  if (de && new URL(de).host !== req.headers.get('host')) return json({ error: 'origen' }, 403);
  const txt = await req.text();
  if (txt.length > 24000) return json({ error: 'grande' }, 413);
  let o;
  try { o = JSON.parse(txt); } catch { return json({ error: 'json' }, 400); }
  if (!/^[0-9A-HJKMNP-TV-Z]{12}$/.test(o.c || '')) return json({ error: 'código' }, 400);
  // el código no se guarda: solo su huella
  const id = createHash('sha256').update('far-out:' + o.c).digest('hex').slice(0, 40), k = 'p:' + id;
  try {
    // como mucho 40 peticiones por minuto y código
    const n = await redis('INCR', 'n:' + id); if (n === 1) await redis('EXPIRE', 'n:' + id, 60);
    if (n > 40) return json({ error: 'despacio' }, 429);
    if (!o.s) { const a = await redis('GET', k); return a ? json(JSON.parse(a)) : json({ error: 'no existe' }, 404); }
    if (!vale(o.s)) return json({ error: 'partida' }, 400);
    const v = Math.max(0, Math.floor(+o.v || 0)), d = { v: v + 1, s: o.s, t: Date.now() };
    const r = await redis('EVAL', GUARDA, 1, k, String(v), JSON.stringify(d), String(ANIO));
    return r === 'OK' ? json({ v: d.v, t: d.t }) : json({ choque: 1, ...JSON.parse(r) }, 409);
  } catch { return json({ error: 'almacén' }, 502); }
}
