// Запуск: /opt/homebrew/bin/node worker/test.mjs   (Node 20+, без залежностей)
// `cloudflare:workers` існує лише в середовищі Workers, тож підміняємо його заглушкою через loader hook.
import { register } from 'node:module';
import assert from 'node:assert/strict';

const hooks = 'export async function resolve(s, c, next) {' +
  ' if (s === "cloudflare:workers") return { url: "data:text/javascript,export class DurableObject { constructor(ctx, env) { this.ctx = ctx; this.env = env; } }", shortCircuit: true };' +
  ' return next(s, c); }';
register('data:text/javascript,' + encodeURIComponent(hooks));
const mod = await import('./src/index.js');
const worker = mod.default, TokenStore = mod.TokenStore;

// ---- фальшиві сховище й namespace ----
function fakeStorage() {
  const m = new Map();
  return {
    async get(k) { return m.has(k) ? structuredClone(m.get(k)) : undefined; },
    async put(k, v) { await null; m.set(k, structuredClone(v)); },
    async delete(k) { return m.delete(k); },
    _m: m
  };
}
const SECRET = 'fake-client-secret-XYZ', OWNER = 'fake-owner-key-123', ORIGIN = 'https://yatsenko-ihor.github.io';
function makeEnv() {
  const env = {
    TESLA_CLIENT_ID: 'cid', TESLA_CLIENT_SECRET: SECRET, OWNER_KEY: OWNER, VIN: 'TESTVIN0000000001',
    ALLOWED_ORIGIN: ORIGIN, FLEET_BASE: 'https://fleet.example', REDIRECT_URI: 'https://proxy.example/auth/callback'
  };
  const instances = {};
  env.TOKEN_STORE = {
    getByName(name) {
      // RPC-заглушка: виклики методів без жодної серіалізації запитів (найгірший випадок)
      if (!instances[name]) instances[name] = new TokenStore({ storage: fakeStorage() }, env);
      return instances[name];
    }
  };
  env._do = () => instances.main;
  return env;
}

// ---- фальшивий Tesla ----
let calls, tokenSeq, carReply;
const AUTH_HOST = 'https://fleet-auth.prd.vn.cloud.tesla.com/oauth2/v3/token';
function reset() {
  calls = []; tokenSeq = 0;
  carReply = () => ({ status: 200, body: { response: {
    charge_state: { battery_level: 61, usable_battery_level: 58 },
    drive_state: { latitude: 50.1, longitude: 8.7, heading: 90, active_route_destination: 'Berlin', active_route_latitude: 52.5, active_route_longitude: 13.4, active_route_energy_at_arrival: 22 }
  } } });
}
globalThis.fetch = async (url, init) => {
  url = String(url); init = init || {};
  calls.push({ url, init });
  await new Promise((r) => setTimeout(r, 5));
  const R = (status, body) => new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });
  if (url === AUTH_HOST) {
    tokenSeq++;
    return R(200, { access_token: 'acc' + tokenSeq, refresh_token: 'ref' + tokenSeq, expires_in: 28800 });
  }
  if (url.indexOf('/vehicle_data') > 0) { const r = carReply(); return R(r.status, r.body); }
  if (url.indexOf('/command/navigation_request') > 0) return R(200, { response: { result: true, reason: '' } });
  return R(404, {});
};
const teslaCalls = (s) => calls.filter((c) => c.url.indexOf(s) >= 0);

let allBodies = [];
async function call(env, method, path, opts) {
  opts = opts || {};
  const headers = Object.assign({}, opts.headers || {});
  if (opts.auth !== false) headers.Authorization = 'Bearer ' + (opts.key || OWNER);
  const res = await worker.fetch(new Request('https://proxy.example' + path, { method, headers, body: opts.body, redirect: 'manual' }), env);
  const text = await res.text();
  allBodies.push(text);
  let j = null; try { j = JSON.parse(text); } catch (e) {}
  return { status: res.status, headers: res.headers, text, json: j };
}
async function link(env) {
  const form = new URLSearchParams({ key: OWNER });
  const s = await call(env, 'POST', '/auth/start', { auth: false, body: form, headers: { 'Content-Type': 'application/x-www-form-urlencoded' } });
  const state = new URL(s.headers.get('Location')).searchParams.get('state');
  return call(env, 'GET', '/auth/callback?code=thecode&state=' + state, { auth: false });
}

let passed = 0;
async function t(name, fn) {
  reset();
  try { await fn(); passed++; console.log('ok   ' + name); }
  catch (e) { console.log('FAIL ' + name + '\n' + (e && e.stack)); process.exitCode = 1; }
}

await t('без ключа: 401', async () => {
  const env = makeEnv();
  assert.equal((await call(env, 'GET', '/car', { auth: false })).status, 401);
  assert.equal((await call(env, 'GET', '/car', { key: 'wrong' })).status, 401);
  assert.equal((await call(env, 'POST', '/nav', { auth: false, body: '{}' })).status, 401);
});
await t('CORS: чужий origin без ACAO, свій з ACAO', async () => {
  const env = makeEnv();
  const bad = await call(env, 'GET', '/car', { auth: false, headers: { Origin: 'https://evil.example' } });
  assert.equal(bad.headers.get('Access-Control-Allow-Origin'), null);
  const good = await call(env, 'GET', '/car', { auth: false, headers: { Origin: ORIGIN } });
  assert.equal(good.headers.get('Access-Control-Allow-Origin'), ORIGIN);
  assert.equal(good.headers.get('Vary'), 'Origin');
  const pre = await call(env, 'OPTIONS', '/car', { auth: false, headers: { Origin: ORIGIN } });
  assert.equal(pre.status, 204);
  assert.match(pre.headers.get('Access-Control-Allow-Headers'), /Authorization/);
});
await t('GET / і 404', async () => {
  const env = makeEnv();
  assert.equal((await call(env, 'GET', '/', { auth: false })).text, 'ok');
  assert.equal((await call(env, 'GET', '/nope', { auth: false })).status, 404);
});
await t('/car до прив\'язки: 409 not_linked', async () => {
  const r = await call(makeEnv(), 'GET', '/car');
  assert.equal(r.status, 409); assert.equal(r.json.error, 'not_linked');
});
await t('/auth/start: ключ лише в формі, неправильний ключ відхиляється', async () => {
  const env = makeEnv();
  assert.equal((await call(env, 'GET', '/auth/start?key=' + OWNER, { auth: false })).text.indexOf(OWNER), -1);
  const bad = await call(env, 'POST', '/auth/start', { auth: false, body: new URLSearchParams({ key: 'nope' }), headers: { 'Content-Type': 'application/x-www-form-urlencoded' } });
  assert.equal(bad.status, 401);
});
await t('повний потік авторизації', async () => {
  const env = makeEnv();
  const form = new URLSearchParams({ key: OWNER });
  const s = await call(env, 'POST', '/auth/start', { auth: false, body: form, headers: { 'Content-Type': 'application/x-www-form-urlencoded' } });
  assert.equal(s.status, 302);
  const loc = new URL(s.headers.get('Location'));
  assert.equal(loc.origin + loc.pathname, 'https://auth.tesla.com/oauth2/v3/authorize');
  assert.equal(loc.searchParams.get('client_id'), 'cid');
  assert.equal(loc.searchParams.get('scope'), 'openid offline_access vehicle_device_data vehicle_location vehicle_cmds');
  const state = loc.searchParams.get('state');
  assert.ok(state && state.length >= 16);
  const bad = await call(env, 'GET', '/auth/callback?code=c&state=wrong', { auth: false });
  assert.equal(bad.status, 400);
  // state одноразовий: після невдалої спроби треба починати знову
  const s2 = await call(env, 'POST', '/auth/start', { auth: false, body: form, headers: { 'Content-Type': 'application/x-www-form-urlencoded' } });
  const state2 = new URL(s2.headers.get('Location')).searchParams.get('state');
  const cb = await call(env, 'GET', '/auth/callback?code=thecode&state=' + state2, { auth: false });
  assert.equal(cb.status, 200); assert.match(cb.text, /Готово/);
  const ex = teslaCalls(AUTH_HOST)[0];
  const p = new URLSearchParams(ex.init.body);
  assert.equal(p.get('grant_type'), 'authorization_code');
  assert.equal(p.get('client_secret'), SECRET);
  assert.equal(p.get('audience'), 'https://fleet.example');
  assert.equal(p.get('code'), 'thecode');
  assert.equal(p.get('redirect_uri'), 'https://proxy.example/auth/callback');
  const tok = await env._do().ctx.storage.get('tok');
  assert.equal(tok.access, 'acc1'); assert.equal(tok.refresh, 'ref1');
  assert.ok(tok.exp > Date.now() + 28000 * 1000);
});
await t('прострочений state', async () => {
  const env = makeEnv();
  const form = new URLSearchParams({ key: OWNER });
  const s = await call(env, 'POST', '/auth/start', { auth: false, body: form, headers: { 'Content-Type': 'application/x-www-form-urlencoded' } });
  const state = new URL(s.headers.get('Location')).searchParams.get('state');
  const st = env._do().ctx.storage;
  const a = await st.get('auth'); a.exp = Date.now() - 1; await st.put('auth', a);
  assert.equal((await call(env, 'GET', '/auth/callback?code=c&state=' + state, { auth: false })).status, 400);
});
await t('/car: поля, dest, кеш 30 с', async () => {
  const env = makeEnv(); await link(env);
  const r = await call(env, 'GET', '/car');
  assert.equal(r.status, 200);
  const j = r.json;
  assert.equal(j.ok, true); assert.equal(j.online, true);
  assert.equal(j.soc, 58); assert.equal(j.usableSoc, 58);
  assert.equal(j.lat, 50.1); assert.equal(j.lon, 8.7); assert.equal(j.heading, 90);
  assert.deepEqual(j.dest, { name: 'Berlin', lat: 52.5, lon: 13.4, socAtArrival: 22 });
  assert.equal(typeof j.t, 'number');
  const c = teslaCalls('/vehicle_data');
  assert.equal(c.length, 1);
  assert.match(c[0].url, /\/api\/1\/vehicles\/TESTVIN0000000001\/vehicle_data\?endpoints=charge_state%3Bdrive_state%3Blocation_data$/);
  assert.equal(c[0].init.headers.Authorization, 'Bearer acc1');
  await call(env, 'GET', '/car');
  assert.equal(teslaCalls('/vehicle_data').length, 1);
});
await t('/car: без маршруту dest = null, soc з battery_level', async () => {
  const env = makeEnv(); await link(env);
  carReply = () => ({ status: 200, body: { response: { charge_state: { battery_level: 40 }, drive_state: { latitude: 1, longitude: 2, heading: 3 } } } });
  const j = (await call(env, 'GET', '/car')).json;
  assert.equal(j.soc, 40); assert.equal(j.usableSoc, null); assert.equal(j.dest, null);
});
await t('прострочений токен: один refresh на два паралельні /car', async () => {
  const env = makeEnv(); await link(env);
  const st = env._do().ctx.storage;
  const tok = await st.get('tok'); tok.exp = Date.now() + 60 * 1000; await st.put('tok', tok);
  const before = teslaCalls(AUTH_HOST).length;
  const [a, b] = await Promise.all([call(env, 'GET', '/car'), call(env, 'GET', '/car')]);
  assert.equal(a.status, 200); assert.equal(b.status, 200);
  const refreshes = teslaCalls(AUTH_HOST).slice(before);
  assert.equal(refreshes.length, 1);
  const p = new URLSearchParams(refreshes[0].init.body);
  assert.equal(p.get('grant_type'), 'refresh_token'); assert.equal(p.get('refresh_token'), 'ref1'); assert.equal(p.get('client_secret'), null);
  assert.equal((await st.get('tok')).refresh, 'ref2');
  assert.equal(teslaCalls('/vehicle_data').length, 1);
});
await t('прострочений токен: /car і /nav паралельно дають один refresh', async () => {
  const env = makeEnv(); await link(env);
  const st = env._do().ctx.storage;
  const tok = await st.get('tok'); tok.exp = Date.now() + 1000; await st.put('tok', tok);
  const before = teslaCalls(AUTH_HOST).length;
  const body = JSON.stringify({ title: 'X', lat: 50, lon: 8 });
  const [a, b] = await Promise.all([call(env, 'GET', '/car'), call(env, 'POST', '/nav', { body })]);
  assert.equal(a.status, 200); assert.equal(b.status, 200);
  assert.equal(teslaCalls(AUTH_HOST).length - before, 1);
  assert.equal((await st.get('tok')).refresh, 'ref2');
});
await t('408 → online:false (HTTP 200)', async () => {
  const env = makeEnv(); await link(env);
  carReply = () => ({ status: 408, body: { error: 'vehicle unavailable' } });
  const r = await call(env, 'GET', '/car');
  assert.equal(r.status, 200); assert.deepEqual(r.json, { ok: true, online: false });
});
await t('помилки Tesla: 429, 500, 401 після refresh', async () => {
  let env = makeEnv(); await link(env);
  carReply = () => ({ status: 429, body: {} });
  let r = await call(env, 'GET', '/car'); assert.equal(r.status, 429); assert.equal(r.json.error, 'rate_limited');
  env = makeEnv(); await link(env);
  carReply = () => ({ status: 500, body: {} });
  r = await call(env, 'GET', '/car'); assert.equal(r.status, 502); assert.equal(r.json.error, 'tesla_500');
  env = makeEnv(); await link(env); calls = [];
  carReply = () => ({ status: 401, body: {} });
  r = await call(env, 'GET', '/car'); assert.equal(r.status, 409); assert.equal(r.json.error, 'not_linked');
  assert.equal(teslaCalls('/vehicle_data').length, 2);   // один запит і один повтор після refresh, не більше
});
await t('/nav надсилає задокументоване тіло', async () => {
  const env = makeEnv(); await link(env);
  const r = await call(env, 'POST', '/nav', { body: JSON.stringify({ title: 'Supercharger', lat: 50.12345, lon: 8.6789 }) });
  assert.equal(r.status, 200); assert.deepEqual(r.json, { ok: true, result: true, reason: '' });
  const c = teslaCalls('/command/navigation_request');
  assert.equal(c.length, 1);
  assert.equal(c[0].init.method, 'POST');
  assert.match(c[0].url, /\/api\/1\/vehicles\/TESTVIN0000000001\/command\/navigation_request$/);
  const b = JSON.parse(c[0].init.body);
  assert.equal(b.type, 'share_ext_content_raw'); assert.equal(b.locale, 'uk-UA');
  assert.equal(typeof b.timestamp_ms, 'string'); assert.match(b.timestamp_ms, /^\d{13}$/);
  assert.deepEqual(b.value, { 'android.intent.extra.TEXT': '50.12345,8.6789' });
});
await t('/nav: погані координати → 400', async () => {
  const env = makeEnv(); await link(env);
  const bad = [{ lat: 'x', lon: 8 }, { lat: 91, lon: 8 }, { lat: 50, lon: 181 }, { lon: 8 }, { lat: null, lon: 8 }];
  for (const b of bad) assert.equal((await call(env, 'POST', '/nav', { body: JSON.stringify(b) })).status, 400);
  assert.equal((await call(env, 'POST', '/nav', { body: 'not json' })).status, 400);
  assert.equal(teslaCalls('/command/navigation_request').length, 0);
});
await t('жодна відповідь не містить секретів і токенів', async () => {
  for (const body of allBodies) {
    for (const s of [SECRET, OWNER, 'acc1', 'acc2', 'ref1', 'ref2']) assert.equal(body.indexOf(s), -1, 'витік ' + s);
  }
  assert.ok(allBodies.length > 10);
});

console.log(passed + ' passed' + (process.exitCode ? ', є помилки' : ''));
