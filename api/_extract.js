// Барааны хуудасны HTML-ээс үнэ, валют, нэр, зургийг гаргана.
// api/price.js ашиглана. Сүлжээ, Node-ийн модуль хэрэглэхгүй тул хөтөч дээр ч тестлэж болно.
function extractProduct(html, pageUrl){
  html = String(html || '');
  const out = {price:null, currency:null, title:'', image:'', source:'', blocked:false};
  let host = '';
  try { host = new URL(pageUrl).hostname.toLowerCase(); } catch(e){}

  const decode = s => String(s || '')
    .replace(/&#x([0-9a-f]+);/gi, (m, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (m, d) => String.fromCodePoint(+d))
    .replace(/&quot;/g, '"').replace(/&apos;|&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&');
  const num = v => {
    if (v == null || v === '') return null;
    const n = parseFloat(String(v).replace(/,/g, '').replace(/[^0-9.]/g, ''));
    return Number.isFinite(n) && n > 0 && n < 100000 ? Math.round(n * 100) / 100 : null;
  };
  const imgOf = v => { v = Array.isArray(v) ? v[0] : v; v = v && typeof v === 'object' ? (v.url || v.contentUrl || '') : v; return typeof v === 'string' && /^https:\/\//i.test(v) ? v : ''; };
  const norm = u => { try { const x = new URL(u, pageUrl); return (x.hostname.replace(/^www\./, '') + x.pathname).replace(/\/+$/, '').toLowerCase(); } catch(e){ return ''; } };
  const want = norm(pageUrl);

  // 1. JSON-LD (schema.org Product → offers). Ихэнх том дэлгүүр (Apple, Nike, Target...) үүнийг ашигладаг.
  const products = [];
  const walk = (o, d) => {
    if (!o || typeof o !== 'object' || d > 8) return;
    if (Array.isArray(o)){ o.forEach(x => walk(x, d + 1)); return; }
    if (/Product/i.test([].concat(o['@type'] || []).join(' '))) products.push(o);
    ['@graph', 'hasVariant', 'mainEntity', 'itemListElement', 'item'].forEach(k => o[k] && walk(o[k], d + 1));
  };
  for (const m of html.matchAll(/<script[^>]*type\s*=\s*["']?application\/ld\+json["']?[^>]*>([\s\S]*?)<\/script>/gi)){
    try { walk(JSON.parse(m[1].trim().replace(/^<!--/, '').replace(/-->$/, '')), 0); } catch(e){}
  }
  const offersOf = p => [].concat(p.offers || []).flatMap(o => o && o.offers ? [o, ...[].concat(o.offers)] : [o]).filter(o => o && typeof o === 'object');
  let best = null;
  for (const p of products){
    for (const o of offersOf(p)){
      const price = num(o.price ?? o.lowPrice ?? o.priceSpecification?.price);
      if (!price) continue;
      const cur = String(o.priceCurrency || o.priceSpecification?.priceCurrency || '').toUpperCase();
      // Сонгосон хувилбарын (өнгө, хэмжээ) линктэй таарвал түүнийг илүүд үзнэ
      const score = (o.url && norm(o.url) === want ? 4 : 0) + (p.url && norm(p.url) === want ? 2 : 0) + (cur === 'USD' ? 1 : 0);
      if (!best || score > best.score) best = {score, price, cur, p};
    }
  }
  if (best){
    out.price = best.price; out.currency = best.cur || null; out.source = 'ld';
    out.title = decode(best.p.name || ''); out.image = imgOf(best.p.image);
  }

  // 2. Meta шошго (Shopify, WooCommerce болон бусад)
  const meta = name => {
    const m = html.match(new RegExp(`<meta[^>]+(?:property|name|itemprop)\\s*=\\s*["']${name.replace(/[.:]/g, '\\$&')}["'][^>]*>`, 'i'));
    const c = m && m[0].match(/content\s*=\s*(?:"([^"]*)"|'([^']*)')/i);
    return c ? decode(c[1] ?? c[2]).trim() : '';
  };
  if (!out.price){
    const p = num(meta('product:price:amount') || meta('og:price:amount'));
    if (p){ out.price = p; out.currency = (meta('product:price:currency') || meta('og:price:currency') || '').toUpperCase() || null; out.source = 'meta'; }
  }
  // 3. Microdata: itemprop="price"
  if (!out.price){
    const m = html.match(/<[^>]+itemprop\s*=\s*["']price["'][^>]*>/i);
    const c = m && m[0].match(/content\s*=\s*["']([\d.,]+)["']/i);
    const p = num(c && c[1]);
    if (p){
      const cm = html.match(/<[^>]+itemprop\s*=\s*["']priceCurrency["'][^>]*content\s*=\s*["']([A-Z]{3})["']/i);
      out.price = p; out.currency = cm ? cm[1].toUpperCase() : null; out.source = 'microdata';
    }
  }
  // 4. Amazon: үндсэн үнийн хэсгийн "a-offscreen" текст
  if (!out.price && /(^|\.)amazon\.com$/.test(host)){
    const m = html.match(/id=["'](?:corePriceDisplay_desktop_feature_div|corePrice_feature_div|corePrice_desktop|apex_desktop|apex_offerDisplay_desktop)["'][\s\S]{0,8000}?class=["']a-offscreen["'][^>]*>\s*\$\s*([\d,]+(?:\.\d{1,2})?)/i)
      || html.match(/"priceAmount"\s*:\s*([\d.]+)/);
    const p = num(m && m[1]);
    if (p){ out.price = p; out.currency = 'USD'; out.source = 'amazon'; }
  }

  if (!out.title){
    const t = meta('og:title') || decode((html.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1] || '').trim();
    out.title = t.replace(/^Amazon\.com\s*:\s*/i, '').replace(/\s*[|–-]\s*(Apple|Nike\.com|Walmart\.com|Target|Best Buy|eBay|Etsy|iHerb|Costco|Sephora)\s*(\(US\))?$/i, '');
  }
  out.title = out.title.replace(/\s+/g, ' ').trim().slice(0, 140);
  if (!out.image) out.image = imgOf(meta('og:image'));
  // Роботын шалгалт гарсан хуудас
  if (!out.price && /robot or human|are you a robot|captcha|access denied|pardon our interruption/i.test(out.title + ' ' + html.slice(0, 3000))){ out.blocked = true; out.title = ''; }
  return out;
}
if (typeof module !== 'undefined') module.exports = extractProduct;
