// GET /api/price?url=<барааны линк> → {ok, price, currency, title, image}
// Хөтөч өөр сайтын хуудсыг CORS-оос болж уншиж чадахгүй тул энэ Vercel функц татаж өгнө.
// Зөвхөн нийтийн интернэт дэх хуудас татна (дотоод сүлжээ, IP хаяг, өөр порт хориотой).
const dns = require('node:dns').promises;
const net = require('node:net');
const extractProduct = require('./_extract.js');

const MAX_BYTES = 4 * 1024 * 1024;
const TIMEOUT_MS = 8000;
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36';

function isPrivate(ip){
  if (net.isIPv4(ip)){
    const [a, b] = ip.split('.').map(Number);
    return a === 0 || a === 10 || a === 127 || a >= 224 || (a === 169 && b === 254) || (a === 172 && b >= 16 && b <= 31)
      || (a === 192 && b === 168) || (a === 100 && b >= 64 && b <= 127) || (a === 198 && (b === 18 || b === 19));
  }
  const s = ip.toLowerCase();
  if (s.startsWith('::ffff:')) return isPrivate(s.slice(7));
  return s === '::' || s === '::1' || /^f[cd]/.test(s) || /^fe[89ab]/.test(s);
}

async function safeUrl(raw){
  let u;
  try { u = new URL(raw); } catch(e){ return null; }
  if (!/^https?:$/.test(u.protocol) || u.username || u.password) return null;
  if (u.port && u.port !== '80' && u.port !== '443') return null;
  const host = u.hostname.replace(/^\[|\]$/g, '');
  if (net.isIP(host) || !/\.[a-z]{2,}$/i.test(host) || /(^|\.)(localhost|local|internal)$/i.test(host)) return null;
  const addrs = await dns.lookup(host, {all:true}).catch(() => []);
  if (!addrs.length || addrs.some(a => isPrivate(a.address))) return null;
  return u;
}

module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  if (req.method === 'OPTIONS'){ res.statusCode = 204; return res.end(); }
  const send = (code, body, cache) => {
    res.statusCode = code;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    // Олдсон үнийг Vercel CDN 1 цаг хадгална
    res.setHeader('Cache-Control', cache ? 'public, s-maxage=3600, stale-while-revalidate=86400' : 'no-store');
    res.end(JSON.stringify(body));
  };
  if (req.method !== 'GET') return send(405, {ok:false, err:'method'});

  const raw = String(new URL(req.url, 'http://localhost').searchParams.get('url') || '').trim().slice(0, 2000);
  let u = await safeUrl(raw);
  if (!u) return send(400, {ok:false, err:'bad-url'});

  const signal = AbortSignal.timeout(TIMEOUT_MS);
  try {
    let r;
    for (let hop = 0; ; hop++){
      r = await fetch(u, {redirect:'manual', signal, headers:{'User-Agent':UA, 'Accept':'text/html,application/xhtml+xml', 'Accept-Language':'en-US,en;q=0.9'}});
      const loc = r.headers.get('location');
      if (r.status >= 300 && r.status < 400 && loc){
        if (hop >= 4) return send(200, {ok:false, err:'redirects'});
        u = await safeUrl(new URL(loc, u).href);
        if (!u) return send(200, {ok:false, err:'bad-redirect'});
        continue;
      }
      break;
    }
    if (!r.ok) return send(200, {ok:false, err:'http-' + r.status, blocked:r.status === 403 || r.status === 429 || r.status === 503});
    if (!/html|xml/i.test(r.headers.get('content-type') || 'text/html')) return send(200, {ok:false, err:'not-html'});

    const reader = r.body.getReader(), chunks = [];
    let size = 0;
    for (;;){
      const {done, value} = await reader.read();
      if (done) break;
      chunks.push(value); size += value.length;
      if (size >= MAX_BYTES){ reader.cancel().catch(() => {}); break; }
    }
    const p = extractProduct(Buffer.concat(chunks).toString('utf8'), u.href);
    return send(200, {ok:!!p.price, ...p}, !!p.price);
  } catch(e){
    return send(200, {ok:false, err:e && e.name === 'TimeoutError' ? 'timeout' : 'fetch'});
  }
};
