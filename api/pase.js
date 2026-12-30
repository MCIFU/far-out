// Código corto para pasar la partida a otro aparato: seis letras que valen quince minutos y apuntan al código largo.
import { createHash, randomInt } from 'node:crypto';

const URL_ = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
const LETRAS = '23456789ABCDEFGHJKMNPQRSTVWXYZ', DURA = 15 * 60;   // sin 0, O, 1, I, L ni U: nada que se confunda al copiarlo a mano
const json = (o, status = 200) => Response.json(o, { status, headers: { 'cache-control': 'no-store' } });
const huella = s => createHash('sha256').update('far-out-pase:' + s).digest('hex').slice(0, 40);
const redis = async (...cmd) => {
  const r = await fetch(URL_, { method: 'POST', headers: { authorization: `Bearer ${TOKEN}` }, body: JSON.stringify(cmd) });
  const o = await r.json();
  if (!r.ok || o.error) throw new Error('almacen');
  return o.result;
};
const cuenta = async (k, max) => { const n = await redis('INCR', k); if (n === 1) await redis('EXPIRE', k, 60); return n <= max; };

export async function POST(req) {
  if (!URL_ || !TOKEN) return json({ error: 'sin almacén' }, 503);
  const de = req.headers.get('origin');
  if (de && new URL(de).host !== req.headers.get('host')) return json({ error: 'origen' }, 403);
  let o;
  try { const t = await req.text(); if (t.length > 200) throw 0; o = JSON.parse(t); } catch { return json({ error: 'json' }, 400); }
  try {
    // freno contra quien pruebe códigos al azar: por conexión y en total
    const ip = huella((req.headers.get('x-forwarded-for') || '').split(',')[0].trim() || 'x');
    if (!await cuenta('i:' + ip, 12) || !await cuenta('i:todos', 600)) return json({ error: 'despacio' }, 429);
    if (typeof o.c === 'string') {
      if (!/^[0-9A-HJKMNP-TV-Z]{12}$/.test(o.c)) return json({ error: 'código' }, 400);
      for (let i = 0; i < 5; i++) {
        const p = Array.from({ length: 6 }, () => LETRAS[randomInt(LETRAS.length)]).join('');
        if (await redis('SET', 's:' + huella(p), o.c, 'EX', String(DURA), 'NX')) return json({ p, dura: DURA });
      }
      return json({ error: 'almacén' }, 502);
    }
    if (typeof o.p === 'string' && /^[2-9A-HJKMNP-TV-Z]{6}$/.test(o.p)) {
      const c = await redis('GET', 's:' + huella(o.p));
      return c ? json({ c }) : json({ error: 'no existe' }, 404);
    }
    return json({ error: 'código' }, 400);
  } catch { return json({ error: 'almacén' }, 502); }
}
