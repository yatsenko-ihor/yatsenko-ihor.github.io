// Проксі між Tesla Toolbox і Tesla Fleet API (один власник, одне авто, регіон EU).
// Токени живуть лише в Durable Object `TokenStore`; назовні вони не віддаються ніколи.
import { DurableObject } from 'cloudflare:workers';

const AUTH_URL = 'https://auth.tesla.com/oauth2/v3/authorize';
const TOKEN_URL = 'https://fleet-auth.prd.vn.cloud.tesla.com/oauth2/v3/token';
const SCOPE = 'openid offline_access vehicle_device_data vehicle_location vehicle_cmds';
const DEFAULT_ORIGIN = 'https://yatsenko-ihor.github.io';
const DEFAULT_BASE = 'https://fleet-api.prd.eu.vn.cloud.tesla.com';
const REFRESH_MARGIN_MS = 5 * 60 * 1000;
const CAR_CACHE_MS = 30 * 1000;
const STATE_TTL_MS = 10 * 60 * 1000;

function base(env) { return String(env.FLEET_BASE || DEFAULT_BASE).replace(/\/+$/, ''); }
function randomHex(n) {
  const a = new Uint8Array(n);
  crypto.getRandomValues(a);
  return Array.from(a, (b) => b.toString(16).padStart(2, '0')).join('');
}
// Порівняння за сталий час: хешуємо обидва рядки, щоб довжини збігалися
async function safeEqual(a, b) {
  const enc = new TextEncoder();
  const [x, y] = await Promise.all([
    crypto.subtle.digest('SHA-256', enc.encode(String(a))),
    crypto.subtle.digest('SHA-256', enc.encode(String(b)))
  ]);
  const p = new Uint8Array(x), q = new Uint8Array(y);
  let d = 0;
  for (let i = 0; i < p.length; i++) d |= p[i] ^ q[i];
  return d === 0;
}
function errStatus(error) {
  if (error === 'not_linked') return 409;
  if (error === 'rate_limited') return 429;
  return 502;
}
function mapStatus(status) {
  if (status === 401) return 'not_linked';
  if (status === 429) return 'rate_limited';
  return 'tesla_' + status;
}
function shortText(s) { return String(s == null ? '' : s).slice(0, 200); }

// Формат тексту для navigation_request зібрано тут: на справжньому авто він не перевірений і може знадобитися змінити.
function navText(lat, lon) { return lat + ',' + lon; }
function navBody(lat, lon) {
  return {
    type: 'share_ext_content_raw',
    locale: 'uk-UA',
    timestamp_ms: String(Date.now()),
    value: { 'android.intent.extra.TEXT': navText(lat, lon) }
  };
}

export class TokenStore extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.refreshing = null;   // спільний проміс оновлення токена
    this.carInflight = null;  // спільний проміс запиту /car
    this.carCache = null;
  }

  // Увага: input gate закривається лише під час операцій зі сховищем, тож під час fetch до Tesla
  // у цей обʼєкт можуть зайти інші запити. Тому одноразовий refresh-токен захищено промісом, а не порядком запитів.

  async beginAuth() {
    const state = randomHex(16);
    await this.ctx.storage.put('auth', { state, exp: Date.now() + STATE_TTL_MS });
    return state;
  }

  async finishAuth(code, state) {
    const a = await this.ctx.storage.get('auth');
    await this.ctx.storage.delete('auth');
    if (!a || !state || a.exp < Date.now() || !(await safeEqual(a.state, state))) {
      return { ok: false, error: 'Невірний або прострочений запит. Почни з /auth/start ще раз.' };
    }
    if (!code) return { ok: false, error: 'Tesla не повернула код.' };
    const form = new URLSearchParams({
      grant_type: 'authorization_code',
      client_id: this.env.TESLA_CLIENT_ID,
      client_secret: this.env.TESLA_CLIENT_SECRET,
      code,
      audience: base(this.env),
      redirect_uri: this.env.REDIRECT_URI
    });
    const r = await this.tokenCall(form);
    if (!r.ok) return { ok: false, error: r.error };
    return { ok: true };
  }

  // POST на token endpoint; на успіх зберігає нову пару токенів
  async tokenCall(form) {
    let res;
    try {
      res = await fetch(TOKEN_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: form.toString()
      });
    } catch (e) {
      return { ok: false, status: 0, error: 'Не вдалося зв\'язатися з Tesla.' };
    }
    let j = null;
    try { j = await res.json(); } catch (e) { j = null; }
    if (!res.ok || !j || !j.access_token) {
      return { ok: false, status: res.status, error: 'Tesla відмовила (' + res.status + '): ' + shortText((j && (j.error_description || j.error)) || '') };
    }
    const prev = await this.ctx.storage.get('tok');
    const refresh = j.refresh_token || (prev && prev.refresh);
    if (!refresh) return { ok: false, status: res.status, error: 'Tesla не повернула refresh-токен.' };
    const exp = Date.now() + (Number(j.expires_in) > 0 ? Number(j.expires_in) : 0) * 1000;
    await this.ctx.storage.put('tok', { access: j.access_token, refresh, exp });
    return { ok: true, token: j.access_token };
  }

  // Повертає { token } або { err }. stale — токен, який щойно не підійшов або прострочився
  refresh(stale) {
    if (!this.refreshing) {
      this.refreshing = this.doRefresh(stale).finally(() => { this.refreshing = null; });
    }
    return this.refreshing;
  }
  async doRefresh(stale) {
    const t = await this.ctx.storage.get('tok');
    if (!t) return { err: 'not_linked' };
    // хтось уже оновив токен, поки ми чекали
    if (t.access !== stale && t.exp - Date.now() > REFRESH_MARGIN_MS) return { token: t.access };
    const r = await this.tokenCall(new URLSearchParams({
      grant_type: 'refresh_token',
      client_id: this.env.TESLA_CLIENT_ID,
      refresh_token: t.refresh
    }));
    if (r.ok) return { token: r.token };
    if (r.status === 400 || r.status === 401) return { err: 'not_linked' };
    if (r.status === 429) return { err: 'rate_limited' };
    return { err: r.status ? 'tesla_' + r.status : 'tesla_unreachable' };
  }
  async access() {
    const t = await this.ctx.storage.get('tok');
    if (!t) return { err: 'not_linked' };
    if (t.exp - Date.now() > REFRESH_MARGIN_MS) return { token: t.access };
    return this.refresh(t.access);
  }

  async raw(method, path, token, body) {
    const init = { method, headers: { Authorization: 'Bearer ' + token } };
    if (body) { init.headers['Content-Type'] = 'application/json'; init.body = JSON.stringify(body); }
    let res;
    try { res = await fetch(base(this.env) + path, init); } catch (e) { return { err: 'tesla_unreachable' }; }
    let json = null;
    try { json = await res.json(); } catch (e) { json = null; }
    return { status: res.status, json };
  }
  // Один запит до Tesla; після 401 один раз оновлюємо токен і повторюємо. Більше жодних повторів: кожен запит платний
  async tesla(method, path, body) {
    const a = await this.access();
    if (a.err) return a;
    let r = await this.raw(method, path, a.token, body);
    if (r.status === 401) {
      const n = await this.refresh(a.token);
      if (n.err) return n;
      r = await this.raw(method, path, n.token, body);
      if (r.status === 401) return { err: 'not_linked' };
    }
    return r;
  }

  car() {
    const c = this.carCache;
    if (c && Date.now() - c.at < CAR_CACHE_MS) return Promise.resolve(c.val);
    if (!this.carInflight) {
      this.carInflight = this.fetchCar().finally(() => { this.carInflight = null; });
    }
    return this.carInflight;
  }
  async fetchCar() {
    const path = '/api/1/vehicles/' + encodeURIComponent(this.env.VIN) + '/vehicle_data?endpoints=charge_state%3Bdrive_state%3Blocation_data';
    const r = await this.tesla('GET', path);
    if (r.err) return { ok: false, error: r.err };
    let val;
    if (r.status === 408) val = { ok: true, online: false };
    else if (r.status >= 200 && r.status < 300) {
      const d = (r.json && r.json.response) || {};
      const cs = d.charge_state || {}, ds = d.drive_state || {};
      const isN = (x) => typeof x === 'number' && isFinite(x);
      let dest = null;
      if (isN(ds.active_route_latitude) && isN(ds.active_route_longitude)) {
        dest = {
          name: ds.active_route_destination || '',
          lat: ds.active_route_latitude,
          lon: ds.active_route_longitude,
          socAtArrival: isN(ds.active_route_energy_at_arrival) ? ds.active_route_energy_at_arrival : null
        };
      }
      val = {
        ok: true, online: true,
        soc: isN(cs.usable_battery_level) ? cs.usable_battery_level : (isN(cs.battery_level) ? cs.battery_level : null),
        usableSoc: isN(cs.usable_battery_level) ? cs.usable_battery_level : null,
        lat: isN(ds.latitude) ? ds.latitude : null,
        lon: isN(ds.longitude) ? ds.longitude : null,
        heading: isN(ds.heading) ? ds.heading : null,
        dest,
        t: Date.now()
      };
    } else return { ok: false, error: mapStatus(r.status) };
    this.carCache = { at: Date.now(), val };
    return val;
  }

  async nav(title, lat, lon) {
    const path = '/api/1/vehicles/' + encodeURIComponent(this.env.VIN) + '/command/navigation_request';
    const r = await this.tesla('POST', path, navBody(lat, lon));
    if (r.err) return { ok: false, error: r.err };
    if (r.status >= 200 && r.status < 300) {
      const resp = (r.json && r.json.response) || {};
      return { ok: true, result: resp.result, reason: resp.reason || '' };
    }
    if (r.status === 408) return { ok: false, error: 'tesla_408' };
    return { ok: false, error: mapStatus(r.status) };
  }
}

// ---- HTTP ----
function corsHeaders(request, env) {
  const h = { Vary: 'Origin' };
  const allowed = env.ALLOWED_ORIGIN || DEFAULT_ORIGIN;
  if (request.headers.get('Origin') === allowed) {
    h['Access-Control-Allow-Origin'] = allowed;
    h['Access-Control-Allow-Headers'] = 'Authorization, Content-Type';
    h['Access-Control-Allow-Methods'] = 'GET, POST, OPTIONS';
    h['Access-Control-Max-Age'] = '600';
  }
  return h;
}
function json(request, env, status, obj) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: Object.assign({ 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }, corsHeaders(request, env))
  });
}
function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', '\'': '&#39;' }[c]));
}
function page(status, title, bodyHtml) {
  const html = '<!DOCTYPE html><html lang="uk"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
    '<title>' + esc(title) + '</title><style>body{font:18px system-ui,sans-serif;max-width:420px;margin:48px auto;padding:0 16px}' +
    'input,button{font:inherit;width:100%;box-sizing:border-box;padding:12px;margin:8px 0}</style></head><body>' + bodyHtml + '</body></html>';
  return new Response(html, {
    status,
    headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', 'Referrer-Policy': 'no-referrer', 'X-Frame-Options': 'DENY' }
  });
}
async function authed(request, env) {
  const m = /^Bearer (.+)$/.exec(request.headers.get('Authorization') || '');
  if (!m || !env.OWNER_KEY) return false;
  return safeEqual(m[1], env.OWNER_KEY);
}
function store(env) { return env.TOKEN_STORE.getByName('main'); }
function reply(request, env, r) {
  if (r.ok) return json(request, env, 200, r);
  return json(request, env, errStatus(r.error), { ok: false, error: r.error });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname, method = request.method;

    if (method === 'OPTIONS') return new Response(null, { status: 204, headers: corsHeaders(request, env) });
    if (path === '/' && method === 'GET') return new Response('ok', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });

    if (path === '/auth/start') {
      if (method === 'GET') {
        return page(200, 'Прив\'язка Tesla',
          '<h1>Прив\'язка до Tesla</h1><form method="post" action="/auth/start">' +
          '<label for="k">Ключ власника</label><input id="k" name="key" type="password" autocomplete="off" required>' +
          '<button type="submit">Продовжити</button></form>');
      }
      if (method === 'POST') {
        let key = '';
        try { key = String((await request.formData()).get('key') || ''); } catch (e) { key = ''; }
        if (!env.OWNER_KEY || !(await safeEqual(key, env.OWNER_KEY))) return page(401, 'Помилка', '<p>Ключ не підійшов.</p><p><a href="/auth/start">Назад</a></p>');
        const state = await store(env).beginAuth();
        const loc = AUTH_URL + '?response_type=code&client_id=' + encodeURIComponent(env.TESLA_CLIENT_ID) +
          '&redirect_uri=' + encodeURIComponent(env.REDIRECT_URI) + '&scope=' + encodeURIComponent(SCOPE) + '&state=' + encodeURIComponent(state);
        return new Response(null, { status: 302, headers: { Location: loc, 'Cache-Control': 'no-store' } });
      }
    }

    if (path === '/auth/callback' && method === 'GET') {
      const err = url.searchParams.get('error');
      if (err) return page(400, 'Помилка', '<p>Tesla повернула помилку: ' + esc(shortText(url.searchParams.get('error_description') || err)) + '</p>');
      const r = await store(env).finishAuth(url.searchParams.get('code'), url.searchParams.get('state'));
      if (!r.ok) return page(400, 'Помилка', '<p>' + esc(r.error) + '</p>');
      return page(200, 'Готово', '<h1>Готово</h1><p>Можна закрити цю сторінку.</p>');
    }

    if (path === '/car' && method === 'GET') {
      if (!(await authed(request, env))) return json(request, env, 401, { ok: false, error: 'unauthorized' });
      return reply(request, env, await store(env).car());
    }

    if (path === '/nav' && method === 'POST') {
      if (!(await authed(request, env))) return json(request, env, 401, { ok: false, error: 'unauthorized' });
      let b = null;
      try { b = await request.json(); } catch (e) { b = null; }
      const ok = b && typeof b.lat === 'number' && typeof b.lon === 'number' && isFinite(b.lat) && isFinite(b.lon) &&
        Math.abs(b.lat) <= 90 && Math.abs(b.lon) <= 180;
      if (!ok) return json(request, env, 400, { ok: false, error: 'bad_request' });
      const title = typeof b.title === 'string' ? b.title.slice(0, 100) : '';
      return reply(request, env, await store(env).nav(title, b.lat, b.lon));
    }

    return json(request, env, 404, { ok: false, error: 'not_found' });
  }
};
