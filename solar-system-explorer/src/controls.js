// Камера: обертання мишею, політ із клавіатури, плавний переліт до обʼєкта.
import * as THREE from 'three';

const UP = new THREE.Vector3(0, 1, 0);
const clamp = THREE.MathUtils.clamp;
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const MOVE_KEYS = ['KeyW', 'KeyA', 'KeyS', 'KeyD', 'KeyQ', 'KeyE'];
const TURN_KEYS = ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Equal', 'Minus'];

export class CameraRig {
  constructor(camera, dom, bodies, byId) {
    this.camera = camera;
    this.dom = dom;
    this.bodies = bodies;
    this.byId = byId;
    this.target = new THREE.Vector3();
    this.offset = new THREE.Spherical(520, 1.15, 0.6); // поточні
    this.goal = this.offset.clone();                    // бажані (для інерції)
    this.follow = byId.sun;
    this.flight = null;
    this.keys = new Set();
    this.pointers = new Map();
    this.onTap = () => {};
    this.onDoubleTap = () => {};
    this.bind();
    this.apply();
  }

  minDistance() {
    return this.follow ? this.follow.radius * (this.follow.data.kind === 'sun' ? 1.4 : 1.35) : 0.3;
  }

  bind() {
    const d = this.dom;
    d.addEventListener('contextmenu', (e) => e.preventDefault());
    d.addEventListener('pointerdown', (e) => {
      d.setPointerCapture(e.pointerId);
      this.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY, button: e.button, moved: false, t: performance.now() });
      d.focus();
    });
    d.addEventListener('pointermove', (e) => {
      const p = this.pointers.get(e.pointerId);
      if (!p) return;
      const dx = e.clientX - p.x, dy = e.clientY - p.y;
      if (Math.hypot(e.clientX - p.sx, e.clientY - p.sy) > 5) p.moved = true;
      if (this.pointers.size === 2) {
        const [a, b] = [...this.pointers.values()];
        const before = Math.hypot(a.x - b.x, a.y - b.y);
        p.x = e.clientX; p.y = e.clientY;
        const after = Math.hypot(a.x - b.x, a.y - b.y);
        if (before > 0 && after > 0) this.zoom(before / after);
        for (const q of this.pointers.values()) q.moved = true;
        return;
      }
      p.x = e.clientX; p.y = e.clientY;
      if (!p.moved) return;
      this.cancelFlight();
      if (p.button === 2 || e.shiftKey) this.pan(dx, dy);
      else {
        this.goal.theta -= dx * 0.005;
        this.goal.phi = clamp(this.goal.phi - dy * 0.005, 0.04, Math.PI - 0.04);
      }
    });
    const end = (e) => {
      const p = this.pointers.get(e.pointerId);
      this.pointers.delete(e.pointerId);
      if (p && !p.moved && p.button === 0 && e.type === 'pointerup') this.onTap(e.clientX, e.clientY);
    };
    d.addEventListener('pointerup', end);
    d.addEventListener('pointercancel', end);
    d.addEventListener('dblclick', (e) => this.onDoubleTap(e.clientX, e.clientY));
    d.addEventListener('wheel', (e) => {
      e.preventDefault();
      this.zoom(Math.exp(clamp(e.deltaY, -240, 240) * 0.0014));
    }, { passive: false });

    addEventListener('keydown', (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.target.matches?.('textarea, select, input[type=text], input[type=search]')) return;
      if (e.target.matches?.('input[type=range]') && e.code.startsWith('Arrow')) return;
      if (MOVE_KEYS.includes(e.code) || TURN_KEYS.includes(e.code)) e.preventDefault();
      this.keys.add(e.code);
    });
    addEventListener('keyup', (e) => {
      this.keys.delete(e.code);
      if (e.key === 'Meta') this.keys.clear();
    });
    addEventListener('blur', () => this.keys.clear());
  }

  cancelFlight() {
    if (!this.flight) return;
    this.flight = null;
    this.follow = null;
    this.offset.setFromVector3(this.camera.position.clone().sub(this.target));
    this.offset.makeSafe();
    this.goal.copy(this.offset);
  }

  zoom(factor) {
    this.cancelFlight();
    this.goal.radius = clamp(this.goal.radius * factor, this.minDistance(), 2600);
  }

  pan(dx, dy) {
    this.follow = null;
    const k = this.offset.radius * 0.0016;
    const right = new THREE.Vector3().setFromMatrixColumn(this.camera.matrix, 0);
    const top = new THREE.Vector3().setFromMatrixColumn(this.camera.matrix, 1);
    this.target.addScaledVector(right, -dx * k).addScaledVector(top, dy * k);
  }

  // Напрямок, з якого обʼєкт виглядає найкраще: освітлений бік, трохи збоку й зверху.
  bestDirection(body) {
    if (body.data.kind === 'sun') return this.camera.position.clone().normalize();
    const toSun = body.world.clone().negate().normalize();
    const side = new THREE.Vector3().crossVectors(UP, toSun).normalize();
    if (body.parent && body.data.kind === 'craft' && !body.data.fixedOffset) {
      // апарат біля планети показуємо збоку, щоб було видно горизонт
      const out = body.world.clone().sub(body.parent.world).normalize();
      return out.multiplyScalar(0.55).addScaledVector(side, 0.75).addScaledVector(toSun, 0.45).addScaledVector(UP, 0.35).normalize();
    }
    if (body.parent) {
      const out = body.world.clone().sub(body.parent.world).normalize();
      return out.multiplyScalar(1.0).addScaledVector(toSun, 0.55).addScaledVector(side, 0.45).addScaledVector(UP, 0.3).normalize();
    }
    const dir = toSun.clone().multiplyScalar(0.72).addScaledVector(side, 0.66).addScaledVector(UP, 0.28);
    // на кільця дивимося з освітленого боку й під кутом, а не з ребра
    if (body.ringNormal) dir.addScaledVector(body.ringNormal, 0.55 * Math.sign(body.ringNormal.dot(toSun) || 1));
    return dir.normalize();
  }

  viewDistance(body) {
    if (body.data.kind === 'craft') return body.radius * 3.4;
    if (body.data.kind === 'sun') return body.radius * 4.2;
    const d = (body.viewRadius || body.radius) * 4.0;
    // на вузькому екрані відʼїжджаємо далі
    return d / Math.min(1, Math.max(this.camera.aspect, 0.55));
  }

  flyTo(body) {
    const dir = this.bestDirection(body);
    const distance = this.viewDistance(body);
    this.follow = null;
    this.flight = {
      body, dir, distance, t: 0,
      duration: clamp(1.8 + Math.log10(1 + this.camera.position.distanceTo(body.world)) * 0.6, 2, 3.8),
      fromPos: this.camera.position.clone(),
      fromTarget: this.target.clone(),
    };
  }

  overview() {
    this.flyTo(this.byId.sun);
    this.flight.dir = new THREE.Vector3(0.35, 0.55, 0.76).normalize();
    this.flight.distance = 640 / Math.min(1, Math.max(this.camera.aspect, 0.55));
  }

  updateFlight(dt) {
    const f = this.flight;
    f.t = Math.min(1, f.t + dt / f.duration);
    const e = ease(f.t);
    const end = f.body.world.clone().addScaledVector(f.dir, f.distance);
    const pos = f.fromPos.clone().lerp(end, e);
    // дуга, щоб не пролетіти крізь Сонце
    const length = f.fromPos.distanceTo(end);
    const line = new THREE.Line3(f.fromPos, end);
    const nearSun = line.closestPointToPoint(new THREE.Vector3(), true, new THREE.Vector3()).length();
    const lift = f.body.data.kind !== 'sun' && nearSun < 45 ? 80 : length * 0.06;
    pos.y += Math.sin(Math.PI * e) * lift;
    const look = f.fromTarget.clone().lerp(f.body.world, ease(Math.min(1, f.t * 1.55)));
    this.camera.position.copy(pos);
    this.target.copy(look);
    this.camera.lookAt(look);
    if (f.t >= 1) {
      this.follow = f.body;
      this.target.copy(f.body.world);
      this.offset.setFromVector3(pos.sub(this.target));
      this.offset.makeSafe();
      this.goal.copy(this.offset);
      this.flight = null;
    }
  }

  nearestSurface() {
    let min = Infinity;
    for (const b of this.bodies) min = Math.min(min, this.camera.position.distanceTo(b.world) - b.radius);
    return Math.max(min, 0);
  }

  update(dt) {
    const k = this.keys;
    const moving = MOVE_KEYS.some((c) => k.has(c));
    if (this.flight) {
      if (!moving && !TURN_KEYS.some((c) => k.has(c))) return this.updateFlight(dt);
      this.cancelFlight();
    }

    const turn = 1.3 * dt;
    if (k.has('ArrowLeft')) this.goal.theta -= turn;
    if (k.has('ArrowRight')) this.goal.theta += turn;
    if (k.has('ArrowUp')) this.goal.phi = clamp(this.goal.phi - turn, 0.04, Math.PI - 0.04);
    if (k.has('ArrowDown')) this.goal.phi = clamp(this.goal.phi + turn, 0.04, Math.PI - 0.04);
    if (k.has('Equal')) this.zoom(Math.exp(-1.5 * dt));
    if (k.has('Minus')) this.zoom(Math.exp(1.5 * dt));

    if (moving) {
      this.follow = null;
      const speed = clamp(this.nearestSurface(), 0.35, 160) * (k.has('ShiftLeft') || k.has('ShiftRight') ? 4 : 1.1);
      const fwd = new THREE.Vector3();
      this.camera.getWorldDirection(fwd);
      const right = new THREE.Vector3().crossVectors(fwd, UP).normalize();
      const move = new THREE.Vector3();
      if (k.has('KeyW')) move.add(fwd);
      if (k.has('KeyS')) move.sub(fwd);
      if (k.has('KeyD')) move.add(right);
      if (k.has('KeyA')) move.sub(right);
      if (k.has('KeyE')) move.add(UP);
      if (k.has('KeyQ')) move.sub(UP);
      this.target.addScaledVector(move, speed * dt);
    }

    if (this.follow) this.target.copy(this.follow.world);

    const s = 1 - Math.exp(-dt * 12);
    this.offset.theta += (this.goal.theta - this.offset.theta) * s;
    this.offset.phi += (this.goal.phi - this.offset.phi) * s;
    this.offset.radius *= Math.pow(this.goal.radius / this.offset.radius, s);
    this.apply();
  }

  apply() {
    this.camera.position.setFromSpherical(this.offset).add(this.target);
    // супутник рухається навколо планети, а камера не повинна опинитися всередині неї
    const parent = this.follow?.parent;
    if (parent) {
      const out = this.camera.position.clone().sub(parent.world);
      const min = parent.radius * 1.06;
      if (out.length() < min) this.camera.position.copy(parent.world).add(out.setLength(min));
    }
    this.camera.lookAt(this.target);
    this.camera.updateMatrixWorld();
  }
}
