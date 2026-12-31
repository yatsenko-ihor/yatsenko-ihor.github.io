// Панель обʼєктів, картка, перемикачі та підписи в сцені.
import * as THREE from 'three';
import { BODIES, GROUPS, UI } from './data.js';

const $ = (id) => document.getElementById(id);

// Для пошуку: без регістру, лапок, апострофів, дефісів і пробілів.
const normalize = (text) => text.toLocaleLowerCase('uk').replace(/[«»"'’ʼ`\-\s]/g, '');

function store(key, value) {
  try {
    if (value === undefined) return localStorage.getItem(key);
    localStorage.setItem(key, value);
  } catch { /* приватний режим без localStorage */ }
  return null;
}

export class Interface {
  constructor({ byId, bodies, onFly, onFree, onHome, onOrbits, onQuality }) {
    this.byId = byId;
    this.bodies = bodies;
    this.onFly = onFly;
    const saved = store('lang');
    this.lang = UI[saved] ? saved : (navigator.language.startsWith('en') ? 'en' : 'uk');
    this.selected = null;
    this.showLabels = true;
    this.paused = false;
    this.speed = 1;
    this.closedGroups = new Set();
    this.query = '';

    const search = $('search');
    search.addEventListener('input', () => { this.query = normalize(search.value); this.renderList(); });
    search.addEventListener('keydown', (e) => {
      if (e.code === 'Enter') $('list').querySelector('.item')?.click();
      if (e.code === 'Escape' && search.value) {
        e.stopPropagation(); // перший Esc очищає пошук, а не закриває картку
        e.preventDefault();
        search.value = '';
        this.query = '';
        this.renderList();
      }
    });
    const foldAll = (closed) => {
      search.value = '';
      this.query = '';
      this.closedGroups = new Set(closed ? GROUPS.map((g) => g.id) : []);
      this.renderList();
    };
    $('expand-all').addEventListener('click', () => foldAll(false));
    $('collapse-all').addEventListener('click', () => foldAll(true));

    document.querySelectorAll('[data-lang]').forEach((b) => b.addEventListener('click', () => this.setLang(b.dataset.lang)));

    const panel = $('panel');
    const setPanel = (collapsed) => {
      panel.classList.toggle('collapsed', collapsed);
      $('panel-toggle').setAttribute('aria-expanded', String(!collapsed));
    };
    setPanel(innerWidth > 0 && innerWidth < 760);
    $('panel-toggle').addEventListener('click', () => setPanel(!panel.classList.contains('collapsed')));

    $('card-close').addEventListener('click', () => this.closeCard());
    $('card-fly').addEventListener('click', () => this.selected && this.onFly(this.byId[this.selected]));
    $('free').addEventListener('click', () => {
      const bytes = onFree();
      if (bytes > 0) this.toast('freed', `≈ ${Math.round(bytes / 1048576)} ${this.lang === 'uk' ? 'МБ' : 'MB'}`, 4000);
      else this.toast('cleared', '', 3000);
    });
    $('home').addEventListener('click', () => { this.closeCard(); onHome(); });
    $('orbits').addEventListener('change', (e) => onOrbits(e.target.checked));
    $('labels-toggle').addEventListener('change', (e) => { this.showLabels = e.target.checked; });
    $('quality').addEventListener('change', (e) => onQuality(e.target.checked));
    $('pause').addEventListener('click', () => { this.paused = !this.paused; this.renderTime(); });
    $('speed').addEventListener('input', (e) => {
      const v = Number(e.target.value) / 100;
      this.speed = v <= 0.5 ? v * 2 : 1 + Math.pow((v - 0.5) * 2, 2) * 49;
      this.paused = false;
      this.renderTime();
    });
    addEventListener('keydown', (e) => { if (e.code === 'Escape') this.closeCard(); });

    this.buildLabels();
    this.setLang(this.lang);
  }

  toast(key, extra = '', ms = 0) {
    const el = $('toast');
    el.textContent = `${UI[this.lang][key]} ${extra}`.trim();
    el.classList.add('show');
    clearTimeout(this.toastTimer);
    if (ms) this.toastTimer = setTimeout(() => el.classList.remove('show'), ms);
  }

  get rate() { return this.paused ? 0 : this.speed; }

  setLang(lang) {
    this.lang = lang;
    store('lang', lang);
    document.documentElement.lang = lang;
    const t = UI[lang];
    document.title = t.title;
    document.querySelectorAll('[data-t]').forEach((el) => { el.textContent = t[el.dataset.t]; });
    $('search').placeholder = t.search;
    $('search').setAttribute('aria-label', t.search);
    document.querySelectorAll('[data-lang]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    this.renderList();
    this.renderCard();
    this.renderTime();
    for (const l of this.labels) l.el.textContent = l.body.data.name[lang];
  }

  renderTime() {
    const t = UI[this.lang];
    $('pause').textContent = this.paused ? '▶' : '❚❚';
    $('pause').title = this.paused ? t.play : t.pause;
    $('speed-value').textContent = this.paused ? '×0' : '×' + (this.speed < 10 ? this.speed.toFixed(1) : Math.round(this.speed));
  }

  renderList() {
    const list = $('list');
    list.textContent = '';
    let found = 0;
    for (const group of GROUPS) {
      // шукаємо в обох мовах незалежно від вибраної
      const items = BODIES.filter((b) => b.group === group.id
        && (!this.query || [b.name.uk, b.name.en].some((n) => normalize(n).includes(this.query))));
      if (!items.length) continue;
      found += items.length;
      const section = document.createElement('section');
      const head = document.createElement('button');
      head.className = 'group-head';
      head.textContent = group.title[this.lang];
      const open = this.query !== '' || !this.closedGroups.has(group.id);
      head.setAttribute('aria-expanded', String(open));
      const ul = document.createElement('ul');
      ul.hidden = !open;
      head.addEventListener('click', () => {
        ul.hidden = !ul.hidden;
        head.setAttribute('aria-expanded', String(!ul.hidden));
        if (ul.hidden) this.closedGroups.add(group.id); else this.closedGroups.delete(group.id);
      });
      for (const data of items) {
        const li = document.createElement('li');
        const btn = document.createElement('button');
        btn.dataset.id = data.id;
        btn.className = 'item' + (data.id === this.selected ? ' active' : '');
        const dot = document.createElement('i');
        dot.style.background = data.color;
        btn.append(dot, data.name[this.lang]);
        btn.addEventListener('click', () => {
          this.select(data.id);
          this.onFly(this.byId[data.id]);
          if (innerWidth < 760) $('panel').classList.add('collapsed');
        });
        li.append(btn);
        ul.append(li);
      }
      section.append(head, ul);
      list.append(section);
    }
    $('empty').hidden = found > 0;
  }

  select(id) {
    this.selected = id;
    document.querySelectorAll('.item').forEach((b) => b.classList.toggle('active', b.dataset.id === id));
    this.renderCard();
  }

  closeCard() { this.select(null); }

  renderCard() {
    const card = $('card');
    if (!this.selected) { card.classList.remove('open'); return; }
    const d = this.byId[this.selected].data;
    const lang = this.lang;
    $('card-type').textContent = d.type[lang];
    $('card-name').textContent = d.name[lang];
    $('card-desc').textContent = d.desc[lang];
    card.style.setProperty('--accent', d.color);
    const dl = $('card-facts');
    dl.textContent = '';
    for (const fact of d.facts) {
      const dt = document.createElement('dt');
      dt.textContent = fact.k[lang];
      const dd = document.createElement('dd');
      dd.textContent = fact.v[lang];
      dl.append(dt, dd);
    }
    const title = d.wiki[lang === 'uk' ? 0 : 1];
    $('card-wiki').href = `https://${lang}.wikipedia.org/wiki/${encodeURIComponent(title.replaceAll(' ', '_'))}`;
    card.classList.add('open');
  }

  buildLabels() {
    const root = $('labels');
    this.labels = this.bodies.map((body) => {
      const el = document.createElement('button');
      el.className = 'label ' + body.data.group;
      el.style.setProperty('--c', body.data.color);
      el.addEventListener('click', () => this.select(body.id));
      el.addEventListener('dblclick', () => this.onFly(body));
      // коліщатко й перетягування поверх підпису передаємо сцені
      const view = $('view');
      el.addEventListener('wheel', (e) => { e.preventDefault(); view.dispatchEvent(new WheelEvent('wheel', e)); }, { passive: false });
      el.addEventListener('pointerdown', (e) => view.dispatchEvent(new PointerEvent('pointerdown', e)));
      root.append(el);
      return { el, body };
    });
  }

  updateLabels(camera, projector) {
    for (const { el, body } of this.labels) {
      const p = projector(body);
      let visible = this.showLabels && p.visible;
      // супутники та апарати підписуємо лише поблизу їхньої планети
      if (visible && body.parent) {
        visible = camera.position.distanceTo(body.parent.world) < body.parent.radius * (body.parent.radius > 4 ? 14 : 22) + 20;
      }
      if (visible && p.radius > 90) visible = false;
      el.hidden = !visible;
      if (visible) el.style.transform = `translate(${p.x.toFixed(1)}px, ${(p.y + p.radius + 6).toFixed(1)}px) translateX(-50%)`;
    }
  }
}

// Проєкція тіла на екран із перевіркою, чи його не закриває інше тіло.
export function makeProjector(camera, bodies, size) {
  const v = new THREE.Vector3(), dir = new THREE.Vector3(), oc = new THREE.Vector3();
  return (body) => {
    v.copy(body.world).applyMatrix4(camera.matrixWorldInverse);
    const depth = -v.z;
    v.applyMatrix4(camera.projectionMatrix);
    const x = (v.x * 0.5 + 0.5) * size.width;
    const y = (-v.y * 0.5 + 0.5) * size.height;
    const radius = (body.radius / Math.max(depth, 0.001)) * (size.height / 2) / Math.tan((camera.fov * Math.PI) / 360);
    let visible = depth > 0 && x > -40 && x < size.width + 40 && y > -40 && y < size.height + 40;
    if (visible) {
      const dist = dir.copy(body.world).sub(camera.position).length();
      dir.divideScalar(dist);
      for (const other of bodies) {
        if (other === body || other.data.kind === 'craft') continue;
        oc.copy(other.world).sub(camera.position);
        const t = oc.dot(dir);
        if (t > 0 && t < dist && oc.lengthSq() - t * t < other.radius * other.radius) { visible = false; break; }
      }
    }
    return { x, y, radius, depth, visible };
  };
}
