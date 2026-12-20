import { next } from '@vercel/functions';
import { createHash, createHmac, timingSafeEqual } from 'node:crypto';

const COOKIE = '__Host-emt-class';
const ENTRY = '/class-access';
const hash = (s) => createHash('sha256').update(s).digest('hex');
const same = (a, b) => typeof a === 'string' && typeof b === 'string' &&
  /^[a-f0-9]{64}$/.test(a) && /^[a-f0-9]{64}$/.test(b) &&
  timingSafeEqual(Buffer.from(a, 'hex'), Buffer.from(b, 'hex'));
const headers = () => new Headers({
  'Cache-Control': 'private, no-store', 'Vercel-CDN-Cache-Control': 'no-store',
  'X-Robots-Tag': 'noindex, nofollow', 'X-Content-Type-Options': 'nosniff'
});
const text = (body, status) => new Response(body, { status, headers: headers() });
const sign = (key, term, origin) => createHmac('sha256', key).update(JSON.stringify([term.id, term.start, term.end, term.digest, origin])).digest('hex');
const escape = (s) => s.replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function returnTo(value, origin) {
  if (typeof value !== 'string' || value.length > 1500 || !value.startsWith('/') || /^\/[\/\\]/.test(value) || /[\\\x00-\x1f\x7f]/.test(value)) return '/';
  const url = new URL(value, origin);
  if (url.origin !== origin || url.pathname.startsWith('//') || url.pathname === ENTRY) return '/';
  return url.pathname + url.search + url.hash;
}
function schedule(now) {
  try {
    const data = JSON.parse(process.env.EMT_CLASS_ACCESS || '');
    if (!/^[a-f0-9]{64}$/.test(data.key) || !Array.isArray(data.terms)) return null;
    const terms = data.terms.filter(t => /^[a-z0-9-]{1,40}$/.test(t.id) &&
      /^[A-Za-z0-9 ]{1,32}$/.test(t.label) && /^[a-f0-9]{64}$/.test(t.digest) &&
      Number.isFinite(Date.parse(t.start)) && Number.isFinite(Date.parse(t.end)) &&
      Date.parse(t.start) < Date.parse(t.end));
    const active = terms.filter(t => Date.parse(t.start) <= now && now < Date.parse(t.end));
    return { key: data.key, term: active.length === 1 ? active[0] : null };
  } catch { return null; }
}
function entry(term, target, status = 200, error = '', head = false) {
  const h = headers();
  h.set('Content-Type', 'text/html; charset=utf-8');
  h.set('Content-Security-Policy', "default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'");
  h.set('Referrer-Policy','same-origin');
  return new Response(head ? null : `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>EMT Study Room | Term access</title><style>
:root{color-scheme:dark;font:100% system-ui,sans-serif;background:#0b1424;color:#f5f8ff}*{box-sizing:border-box}body{margin:0;min-height:100svh;display:grid;place-items:center;padding:16px}main{width:min(100%,440px)}header{display:flex;align-items:center;gap:10px;font-weight:750;margin-bottom:16px}.emt-wordmark-icon{display:block;flex:none}.emt-wordmark-text{font-size:25px;line-height:1;font-weight:800}.emt-wordmark-text small{display:block;margin-top:4px;font-size:10px;line-height:1;font-weight:600;letter-spacing:.17em}.badge{margin-left:auto;color:#aabbd2;font-size:.875rem}section{padding:clamp(18px,5vw,30px);border:1px solid #30415b;background:#131f33;border-radius:22px}h1{font-size:clamp(1.55rem,6vw,2.1rem);line-height:1.1;margin:8px 0 10px}p{margin:8px 0 14px;line-height:1.45;color:#d4e0f4}.term{font-size:.875rem;color:#a9caff;font-weight:750}label{display:block;font-size:.93rem;margin:14px 0 6px;font-weight:650}input,button{font:inherit;border-radius:12px;min-height:46px;width:100%}input{padding:8px 12px;background:#0b1424;color:white;border:1px solid #768caa}button{cursor:pointer;background:#a9caff;color:#102443;border:0;font-weight:750;margin-top:10px;padding:8px 12px}input:focus-visible,button:focus-visible{outline:3px solid #f7d274;outline-offset:3px}.alt,fieldset button{background:#1d2c45;color:#f5f8ff;border:1px solid #465a78}.status:empty{display:none}.status{font-size:.93rem;margin:9px 0 0}.bad{color:#ffabb0}.good{color:#a9eccc}footer{margin-top:12px;color:#aabbd2;font-size:.875rem;text-align:center}fieldset{border:none;margin:0;padding:0}legend{font-weight:700}fieldset button{margin-top:8px}kbd{font:inherit;color:white;font-weight:750} [hidden]{display:none!important}
</style><main><header aria-label="EMT Study Room"><svg class="emt-wordmark-icon" viewBox="0 0 64 64" width="44" height="44" aria-hidden="true" focusable="false"><g fill="#bc1f30"><rect x="24" y="3" width="16" height="58" rx="2.5"/><rect x="24" y="3" width="16" height="58" rx="2.5" transform="rotate(60 32 32)"/><rect x="24" y="3" width="16" height="58" rx="2.5" transform="rotate(-60 32 32)"/></g><path d="M12 38h8.5l3-8 4.8 14 4.6-14 3.5 8H51M33 19.5v13M28.5 24.5h9" fill="none" stroke="#fff" stroke-width="3.1" stroke-linejoin="round" stroke-linecap="round"/></svg><span class="emt-wordmark-text">EMT<small>study room</small></span></header><section>${term ? `<div class="term">PCC EMT · ${escape(term.label)}</div><h1>Enter your term code</h1><p>Use the code shared with your EMT class. No account needed.</p><form action="${ENTRY}" method="post"><input type="hidden" name="return" value="${escape(target)}"><label for="code">Term access code</label><input id="code" name="code" type="text" required maxlength="40" autocomplete="off" autocapitalize="characters" spellcheck="false"${error ? ' aria-invalid="true" aria-describedby="problem"' : ''}>${error ? `<p class="status bad" id="problem" role="alert">${escape(error)}</p>` : ''}<button>Open Study Room</button></form><script>if(location.hash){const input=document.querySelector('[name=return]');input.value=input.value.split('#')[0]+location.hash;}</script>` : '<div class="term">PCC EMT</div><h1>This term’s access has ended</h1><p>Use the new code when it’s shared with your class.</p>'}</section></main></html>`, { status, headers: h });
}
export async function gate(request, now = Date.now()) {
  const url = new URL(request.url), state = schedule(now), path = url.pathname;
  if (!state) return text('Study Room access is temporarily unavailable.', 503);
  const term = state.term, submit = path === ENTRY && request.method === 'POST';
  const nav = path === ENTRY || path === '/' || path === '/index.html' ||
    (request.headers.get('accept') || '').includes('text/html');
  if (!term) return nav ? entry(null, '/', 403, '', request.method === 'HEAD') : text('Class access has ended.', 403);
  if (submit) {
    const origin = request.headers.get('origin');
    const fetchSite = request.headers.get('sec-fetch-site');
    const sameOrigin = origin === url.origin ||
      ((!origin || origin === 'null') && fetchSite === 'same-origin');
    if (!sameOrigin || (fetchSite && fetchSite !== 'same-origin') ||
        !/^application\/x-www-form-urlencoded(?:;|$)/i.test(request.headers.get('content-type') || '') ||
        Number(request.headers.get('content-length') || 0) > 4096) return text('Invalid request.', 400);
    let params;
    try {
      const body = await request.text();
      if (body.length > 4096) return text('Invalid request.', 400);
      params = new URLSearchParams(body);
    } catch { return text('Invalid request.', 400); }
    const target = returnTo(params.get('return'), url.origin);
    const code = (params.get('code') || '').trim().toUpperCase().replace(/[ -]/g,'');
    if (!/^[A-Z0-9]{16}$/.test(code) || !same(hash(code), term.digest)) {
      return entry(term, target, 401, 'That code didn’t match. Check with your class contact.');
    }
    const h = headers();
    h.set('Location', target);
    h.set('Set-Cookie', COOKIE + '=' + sign(state.key, term, url.origin) +
      '; Path=/; Expires=' + new Date(term.end).toUTCString() + '; HttpOnly; Secure; SameSite=Lax');
    return new Response(null, {status: 303, headers: h});
  }
  if (!['GET','HEAD'].includes(request.method)) return text('Method not allowed.', 405);
  const cookies = (request.headers.get('cookie') || '').split(';').map(s => s.trim())
    .filter(s => s.startsWith(COOKIE + '=')).map(s => s.slice(COOKIE.length + 1));
  if (cookies.length === 1 && same(cookies[0], sign(state.key, term, url.origin))) {
    if (path === ENTRY) {
      const h = headers();
      h.set('Location', '/');
      return new Response(null, {status:302, headers:h});
    }
    return next();
  }
  return nav ? entry(term, returnTo(path + url.search, url.origin), 200, '', request.method === 'HEAD') : text('Class access code required.', 401);
}
export default function proxy(request) { return gate(request); }
