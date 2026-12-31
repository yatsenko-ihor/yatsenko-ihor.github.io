// Побудова тривимірної сцени та рух тіл.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';
import * as S from './shaders.js';
import { BODIES } from './data.js';

const TAU = Math.PI * 2;
const DEG = Math.PI / 180;

// Детермінований генератор: сцена однакова після кожного запуску.
let seed = 7;
const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;

export function buildScene(renderer, manager) {
  const scene = new THREE.Scene();
  const texLoader = new THREE.TextureLoader(manager);
  const draco = new DRACOLoader(manager).setDecoderPath('vendor/addons/libs/draco/');
  const gltfLoader = new GLTFLoader(manager).setDRACOLoader(draco);
  const maxAniso = renderer.capabilities.getMaxAnisotropy();
  const bigTextures = renderer.capabilities.maxTextureSize >= 8192;
  const cache = new Map();

  function tex(file, srgb = true) {
    if (!cache.has(file)) {
      const t = texLoader.load('textures/' + file);
      if (srgb) t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = maxAniso;
      t.wrapS = THREE.RepeatWrapping;
      cache.set(file, t);
    }
    return cache.get(file);
  }

  const shader = (opts) => new THREE.ShaderMaterial(opts);
  const sphere = (r, seg = 160) => new THREE.SphereGeometry(r, seg, seg / 2);

  const bodies = [];
  const byId = {};
  const orbitLines = [];
  const timeUniforms = [];

  // ---------- Небо ----------
  const sky = new THREE.Mesh(
    new THREE.SphereGeometry(8000, 64, 32),
    new THREE.ShaderMaterial({
      uniforms: { map: { value: tex(bigTextures ? 'milkyway.jpg' : 'earth_night.jpg') }, gain: { value: 7.5 } },
      vertexShader: S.surfaceVertex, fragmentShader: S.skyFragment, side: THREE.BackSide, depthWrite: false,
    })
  );
  // Галактичний центр ставимо позаду системи в початковому огляді, смугу — трохи навскоси.
  const view = new THREE.Vector3(-0.475, -0.54, -0.695).normalize();
  const right = new THREE.Vector3().crossVectors(view, new THREE.Vector3(0, 1, 0)).normalize();
  const top = new THREE.Vector3().crossVectors(right, view);
  const centre = view.clone().addScaledVector(top, 0.22).normalize();
  const along = right.clone().multiplyScalar(0.9).addScaledVector(top, 0.42).normalize();
  const pole = new THREE.Vector3().crossVectors(centre, along).normalize();
  sky.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(centre, pole, new THREE.Vector3().crossVectors(centre, pole)));
  scene.add(sky);
  scene.add(makeStars(7000, 3000, 7000));

  // ---------- Світло для апаратів та астероїдів ----------
  const sunLight = new THREE.PointLight(0xfff1dc, 3.2, 0, 0);
  scene.add(sunLight);
  scene.add(new THREE.AmbientLight(0x6b7a99, 0.22));

  // ---------- Тіла ----------
  for (const data of BODIES) {
    const body = {
      data, id: data.id, radius: data.radius,
      anchor: new THREE.Group(),
      world: new THREE.Vector3(),
      parent: data.parent ? byId[data.parent] : null,
      angle: data.phase || 0,
    };
    scene.add(body.anchor);

    // площина орбіти
    body.plane = new THREE.Group();
    if (data.eq && body.parent) body.plane.rotation.z = (body.parent.data.tilt || 0) * DEG;
    if (data.incl) body.plane.rotateX(data.incl * DEG);
    body.plane.updateMatrixWorld(true);

    if (data.kind === 'sun') makeSun(body);
    else if (data.kind === 'craft') makeCraft(body);
    else makePlanet(body);

    if (data.orbit && !data.fixedOffset) makeOrbitLine(body, (a) => new THREE.Vector3(Math.cos(a) * data.orbit, 0, -Math.sin(a) * data.orbit));
    if (data.ellipse) makeOrbitLine(body, (a) => ellipsePoint(data.ellipse, a));

    bodies.push(body);
    byId[data.id] = body;
  }

  function ellipsePoint({ a, e }, angle) {
    const r = (a * (1 - e * e)) / (1 + e * Math.cos(angle));
    return new THREE.Vector3(Math.cos(angle) * r, 0, -Math.sin(angle) * r);
  }

  function makeSun(body) {
    const uniforms = { map: { value: tex('sun.jpg') }, time: { value: 0 } };
    timeUniforms.push(uniforms.time);
    body.spinner = new THREE.Mesh(sphere(body.radius, 192), shader({ uniforms, vertexShader: S.surfaceVertex, fragmentShader: S.sunFragment }));
    body.anchor.add(body.spinner);
    const size = body.radius * 7;
    const cu = { time: uniforms.time, size: { value: size }, core: { value: (body.radius * 2) / size } };
    const corona = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), shader({
      uniforms: cu, vertexShader: S.coronaVertex, fragmentShader: S.coronaFragment,
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    }));
    corona.frustumCulled = false;
    body.anchor.add(corona);
  }

  function makePlanet(body) {
    const d = body.data;
    const tilt = new THREE.Group();
    tilt.rotation.z = (d.tilt || 0) * DEG;
    body.anchor.add(tilt);

    const file = d.map;
    const uniforms = {
      map: { value: tex(d.id === 'earth' && !bigTextures ? 'earth_day_4k.jpg' : file) },
      tint: { value: new THREE.Vector3(...(d.tint || [1, 1, 1])) },
      bump: { value: d.bump || 0 },
      texel: { value: new THREE.Vector2(1 / 2048, 1 / 1024) },
      atmoColor: { value: new THREE.Vector3(...(d.atmo || [0, 0, 0])) },
      atmoPower: { value: d.atmo ? d.atmoPower : 0 },
    };
    const defines = {};
    if (d.id === 'earth') {
      defines.EARTH = '';
      Object.assign(uniforms, {
        nightMap: { value: tex('earth_night.jpg') },
        specMap: { value: tex('earth_specular.jpg', false) },
        normalMap2: { value: tex('earth_normal.jpg', false) },
        cloudMap: { value: tex('earth_clouds.jpg', false) },
        cloudShift: { value: 0 },
      });
      body.cloudShift = uniforms.cloudShift;
    }

    if (d.ring) {
      const inner = d.ring.inner * d.radius;
      const outer = d.ring.outer * d.radius;
      const normal = new THREE.Vector3(0, 1, 0).applyEuler(tilt.rotation);
      const map = d.ring.map ? tex(d.ring.map) : null;
      const center = { value: new THREE.Vector3() };
      if (map) {
        map.wrapS = THREE.ClampToEdgeWrapping;
        defines.RING_SHADOW = '';
        Object.assign(uniforms, {
          ringMap: { value: map }, ringCenter: center, ringNormal: { value: normal },
          ringInner: { value: inner }, ringOuter: { value: outer },
        });
      }
      const ring = new THREE.Mesh(new THREE.RingGeometry(inner, outer, 256, 4), shader({
        uniforms: {
          map: { value: map }, useMap: { value: map ? 1 : 0 }, opacity: { value: d.ring.opacity },
          inner: { value: inner }, outer: { value: outer }, center,
          planetRadius: { value: d.radius }, ringNormal: { value: normal },
        },
        vertexShader: S.ringVertex, fragmentShader: S.ringFragment,
        transparent: true, side: THREE.DoubleSide, depthWrite: false,
      }));
      ring.rotation.x = -Math.PI / 2;
      tilt.add(ring);
      body.ringCenter = center;
      body.ringNormal = normal;
      body.viewRadius = outer * 0.8;
    }

    let geometry;
    if (d.lumpy) geometry = lumpySphere(d.radius, d.lumpy);
    else geometry = sphere(d.radius, d.radius > 1.5 ? 192 : 96);
    body.spinner = new THREE.Mesh(geometry, shader({ uniforms, defines, vertexShader: S.surfaceVertex, fragmentShader: S.planetFragment }));
    tilt.add(body.spinner);

    if (d.id === 'earth') {
      body.clouds = new THREE.Mesh(sphere(d.radius * 1.008, 192), shader({
        uniforms: { map: { value: tex('earth_clouds.jpg', false) } },
        vertexShader: S.surfaceVertex, fragmentShader: S.cloudFragment, transparent: true, depthWrite: false,
      }));
      tilt.add(body.clouds);
    }

    if (d.atmo) {
      const outer = d.radius * (d.id === 'titan' ? 1.14 : 1.09);
      const au = {
        color: { value: new THREE.Vector3(...d.atmo) }, power: { value: d.atmoPower },
        center: { value: body.world }, inner: { value: d.radius * 0.995 }, outer: { value: outer },
      };
      const shell = new THREE.Mesh(sphere(outer, 96), shader({
        uniforms: au, vertexShader: S.surfaceVertex, fragmentShader: S.atmoFragment,
        side: THREE.BackSide, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      }));
      body.anchor.add(shell);
    }
  }

  function lumpySphere(r, amount) {
    const g = new THREE.SphereGeometry(r, 96, 64);
    const p = g.attributes.position;
    const v = new THREE.Vector3();
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i).normalize();
      const k = 1 + amount * (Math.sin(v.x * 3.1 + 1) * Math.cos(v.y * 2.3) + 0.5 * Math.sin(v.z * 5.7 + v.x * 4.2) * Math.sin(v.y * 6.1));
      p.setXYZ(i, v.x * r * k * 1.2, v.y * r * k * 0.85, v.z * r * k);
    }
    g.computeVertexNormals();
    return g;
  }

  function makeCraft(body) {
    const d = body.data;
    body.spinner = new THREE.Group();
    body.anchor.add(body.spinner);
    const fit = (object) => {
      const box = new THREE.Box3().setFromObject(object);
      const size = box.getSize(new THREE.Vector3());
      const center = box.getCenter(new THREE.Vector3());
      const k = d.size / Math.max(size.x, size.y, size.z);
      const holder = new THREE.Group();
      object.position.sub(center);
      holder.add(object);
      holder.scale.setScalar(k);
      body.spinner.add(holder);
      return holder;
    };
    body.fit = fit;
    if (d.model === 'tiangong') fit(makeTiangong());
    else {
      gltfLoader.load('models/' + d.model, (gltf) => {
        // у моделі МКС є зайві деталі, що висять окремо від станції
        if (d.id === 'iss') {
          gltf.scene.children.concat(gltf.scene.children.flatMap((c) => c.children))
            .filter((o) => /^(bendedtru|pCylinder)/.test(o.name)).forEach((o) => o.removeFromParent());
        }
        gltf.scene.traverse((o) => {
          if (o.isMesh && o.material) {
            o.material.metalness = Math.min(o.material.metalness, 0.55);
            o.material.roughness = Math.max(o.material.roughness, 0.35);
            o.material.side = THREE.DoubleSide;
          }
        });
        body.lite = fit(gltf.scene);
        if (body.hd) body.lite.visible = false;
      });
    }
    // власне мʼяке світло, щоб апарат було видно з нічного боку
    const fill = new THREE.PointLight(0x9fb6ff, 0.5, d.size * 6, 0);
    fill.position.set(d.size, d.size, d.size);
    body.anchor.add(fill);
  }

  function makeTiangong() {
    const group = new THREE.Group();
    const white = new THREE.MeshStandardMaterial({ color: 0xd9dde3, metalness: 0.35, roughness: 0.45 });
    const gold = new THREE.MeshStandardMaterial({ color: 0xc79a45, metalness: 0.5, roughness: 0.4 });
    const panel = new THREE.MeshStandardMaterial({ map: solarPanelTexture(), metalness: 0.3, roughness: 0.35, side: THREE.DoubleSide });
    const cyl = (r, len, mat, x, y, z, axis) => {
      const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 32), mat);
      if (axis === 'x') m.rotation.z = Math.PI / 2;
      if (axis === 'z') m.rotation.x = Math.PI / 2;
      m.position.set(x, y, z);
      group.add(m);
    };
    cyl(0.55, 3.2, white, 0, 0, 1.4, 'z');      // «Тяньхе»
    cyl(0.32, 1.0, gold, 0, 0, 3.5, 'z');
    cyl(0.48, 3.0, white, -2.0, 0, -0.5, 'x');  // «Веньтянь»
    cyl(0.48, 3.0, white, 2.0, 0, -0.5, 'x');   // «Ментянь»
    const hub = new THREE.Mesh(new THREE.SphereGeometry(0.62, 32, 16), white);
    hub.position.z = -0.5;
    group.add(hub);
    cyl(0.28, 1.2, gold, 0, -0.9, -0.5, 'y');
    for (const x of [-5.4, 5.4]) {
      for (const z of [-1.55, 0.55]) {
        const p = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.03, 0.9), panel);
        p.position.set(x, 0, z);
        group.add(p);
      }
      cyl(0.06, 2.0, gold, x * 0.72, 0, -0.5, 'x');
    }
    for (const x of [-1.9, 1.9]) {
      const p = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.03, 0.6), panel);
      p.position.set(x, 0, 2.3);
      group.add(p);
    }
    return group;
  }

  function solarPanelTexture() {
    const c = document.createElement('canvas');
    c.width = 256; c.height = 64;
    const g = c.getContext('2d');
    g.fillStyle = '#c9a24e';
    g.fillRect(0, 0, 256, 64);
    for (let x = 0; x < 256; x += 16) for (let y = 0; y < 64; y += 16) {
      g.fillStyle = (x + y) % 32 ? '#17306b' : '#1d3b80';
      g.fillRect(x + 1, y + 1, 14, 14);
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }

  function makeOrbitLine(body, pointAt) {
    const pts = [];
    const N = 720;
    for (let i = 0; i < N; i++) pts.push(pointAt((i / N) * TAU));
    const line = new THREE.LineLoop(
      new THREE.BufferGeometry().setFromPoints(pts),
      new THREE.LineBasicMaterial({ color: new THREE.Color(body.data.color), transparent: true, opacity: body.parent ? 0.16 : 0.24, depthWrite: false })
    );
    line.quaternion.copy(body.plane.quaternion);
    scene.add(line);
    orbitLines.push({ line, body });
  }

  // ---------- Пояс астероїдів і пояс Койпера ----------
  const belt = makeAsteroidBelt(5000, 200, 235);
  scene.add(belt);
  const kuiper = makeKuiper(9000, 600, 760);
  scene.add(kuiper);

  function makeAsteroidBelt(count, rMin, rMax) {
    const g = new THREE.IcosahedronGeometry(1, 1);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const v = new THREE.Vector3().fromBufferAttribute(p, i);
      const k = 1 + 0.45 * Math.sin(v.x * 5.1) * Math.cos(v.y * 4.3 + v.z * 3.7);
      p.setXYZ(i, v.x * k, v.y * k * 0.75, v.z * k);
    }
    g.computeVertexNormals();
    const mesh = new THREE.InstancedMesh(g, new THREE.MeshStandardMaterial({ color: 0x8a7f73, roughness: 0.95, metalness: 0.05, flatShading: true }), count);
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), s = new THREE.Vector3(), pos = new THREE.Vector3();
    const color = new THREE.Color();
    for (let i = 0; i < count; i++) {
      const a = rnd() * TAU;
      const r = rMin + (rnd() + rnd()) * 0.5 * (rMax - rMin);
      pos.set(Math.cos(a) * r, (rnd() - rnd()) * 6, Math.sin(a) * r);
      const size = 0.08 + Math.pow(rnd(), 6) * 0.75;
      s.setScalar(size);
      q.setFromEuler(e.set(rnd() * TAU, rnd() * TAU, rnd() * TAU));
      mesh.setMatrixAt(i, m.compose(pos, q, s));
      mesh.setColorAt(i, color.setHSL(0.07 + rnd() * 0.05, 0.1 + rnd() * 0.15, 0.35 + rnd() * 0.4));
    }
    return mesh;
  }

  function makeKuiper(count, rMin, rMax) {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const a = rnd() * TAU, r = rMin + rnd() * (rMax - rMin);
      pos.set([Math.cos(a) * r, (rnd() - rnd()) * 28, Math.sin(a) * r], i * 3);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    return new THREE.Points(g, new THREE.PointsMaterial({ color: 0x8fa6c4, size: 1.3, sizeAttenuation: false, transparent: true, opacity: 0.45, depthWrite: false }));
  }

  function makeStars(count, rMin, rMax) {
    const pos = new Float32Array(count * 3), col = new Float32Array(count * 3);
    const c = new THREE.Color(), v = new THREE.Vector3();
    for (let i = 0; i < count; i++) {
      v.set(rnd() * 2 - 1, rnd() * 2 - 1, rnd() * 2 - 1);
      if (v.lengthSq() > 1 || v.lengthSq() < 0.01) { i--; continue; }
      v.normalize().multiplyScalar(rMin + rnd() * (rMax - rMin));
      pos.set([v.x, v.y, v.z], i * 3);
      const hot = rnd();
      c.setHSL(hot < 0.5 ? 0.6 : 0.09, 0.6 * rnd(), 0.75);
      const boost = 0.35 + Math.pow(rnd(), 8) * 2.6;
      col.set([c.r * boost, c.g * boost, c.b * boost], i * 3);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    return new THREE.Points(g, new THREE.PointsMaterial({ size: 1.6, sizeAttenuation: false, vertexColors: true, transparent: true, depthWrite: false }));
  }

  // ---------- Оновлення ----------
  const tmp = new THREE.Vector3();
  const up = new THREE.Vector3(0, 1, 0);
  let elapsed = 0;

  // dt — реальні секунди, rate — множник швидкості часу.
  function update(dt, rate) {
    const step = dt * rate;
    elapsed += step;
    for (const u of timeUniforms) u.value += dt * Math.min(rate, 3);
    belt.rotation.y += step * 0.004;
    kuiper.rotation.y += step * 0.0012;

    for (const body of bodies) {
      const d = body.data;
      if (d.period) body.angle = (d.phase || 0) + (elapsed / d.period) * TAU;

      if (d.position) body.anchor.position.fromArray(d.position);
      else if (d.fixedOffset) {
        // точка L2: завжди з протилежного від Сонця боку Землі
        tmp.copy(body.parent.world).normalize();
        body.anchor.position.copy(body.parent.world).addScaledVector(tmp, d.fixedOffset);
      } else if (d.orbit || d.ellipse) {
        if (d.ellipse) tmp.copy(ellipsePoint(d.ellipse, body.angle));
        else tmp.set(Math.cos(body.angle) * d.orbit, 0, -Math.sin(body.angle) * d.orbit);
        tmp.applyQuaternion(body.plane.quaternion);
        if (body.parent) tmp.add(body.parent.world);
        body.anchor.position.copy(tmp);
      }
      body.world.copy(body.anchor.position);

      if (d.kind === 'craft') orientCraft(body);
      else if (d.kind === 'moon') body.spinner.rotation.y = body.angle + Math.PI;
      else body.spinner.rotation.y = (elapsed / d.spin) * TAU;

      if (body.clouds) {
        const extra = elapsed * 0.006;
        body.clouds.rotation.y = body.spinner.rotation.y + extra;
        body.cloudShift.value = -extra / TAU;
      }
      if (body.ringCenter) body.ringCenter.value.copy(body.world);
    }

    for (const { line, body } of orbitLines) if (body.parent) line.position.copy(body.parent.world);
  }

  function orientCraft(body) {
    const s = body.spinner;
    if (body.parent && !body.data.fixedOffset) {
      // станції тримають «низ» до планети
      tmp.copy(body.world).sub(body.parent.world).normalize();
      s.quaternion.setFromUnitVectors(up, tmp);
    } else {
      s.lookAt(0, 0, 0);
    }
  }

  // ---------- Детальна модель МКС: завантажується лише зблизька ----------
  const iss = byId.iss;
  let generation = 0, pending = false;
  const hdEvents = { onProgress() {}, onReady() {}, onError() {} };

  function loadDetailed() {
    if (iss.hd || pending) return;
    pending = true;
    const run = ++generation;
    const decoder = new DRACOLoader().setDecoderPath('vendor/addons/libs/draco/');
    new GLTFLoader().setDRACOLoader(decoder).load('models/iss_hd.glb', (gltf) => {
      decoder.dispose();
      // користувач міг натиснути «Очистити памʼять», поки модель вантажилась
      if (run !== generation) return disposeTree(gltf.scene);
      pending = false;
      iss.hd = iss.fit(gltf.scene);
      if (iss.lite) iss.lite.visible = false;
      hdEvents.onReady();
    }, (e) => { if (run === generation && e.total) hdEvents.onProgress(e.loaded / e.total); }, (error) => {
      decoder.dispose();
      console.error(error);
      if (run === generation) { pending = false; hdEvents.onError(); }
    });
  }

  // Звільняє все з дерева обʼєктів і повертає приблизний обсяг у байтах.
  function disposeTree(root) {
    const seen = new Set();
    let bytes = 0;
    root.traverse((o) => {
      if (!o.isMesh) return;
      const g = o.geometry;
      if (!seen.has(g)) {
        seen.add(g);
        for (const a of Object.values(g.attributes)) bytes += a.array?.byteLength || 0;
        bytes += g.index?.array.byteLength || 0;
        g.dispose();
      }
      for (const m of [].concat(o.material)) {
        for (const value of Object.values(m)) {
          if (!value?.isTexture || seen.has(value)) continue;
          seen.add(value);
          bytes += (value.image?.width || 0) * (value.image?.height || 0) * 4 * 1.33;
          value.dispose();
          value.image?.close?.();
        }
        m.dispose();
      }
    });
    return bytes;
  }

  function freeMemory() {
    generation++;
    pending = false;
    let bytes = 0;
    if (iss.hd) {
      iss.hd.removeFromParent();
      bytes = disposeTree(iss.hd);
      iss.hd = null;
      if (iss.lite) iss.lite.visible = true;
    }
    // копії текстур у відеопамʼяті: видимі завантажаться знову на наступному кадрі
    for (const t of cache.values()) t.dispose();
    renderer.renderLists.dispose();
    return bytes;
  }

  let wasNear = false;
  function watch(camera) {
    const distance = camera.position.distanceTo(iss.world);
    const near = distance < 2.5;
    if (near && !wasNear) loadDetailed();
    wasNear = near;
    if (iss.hd) {
      const show = distance < 14;
      iss.hd.visible = show;
      if (iss.lite) iss.lite.visible = !show;
    }
  }

  return { scene, bodies, byId, orbitLines, update, loadDetailed, freeMemory, watch, hdEvents };
}
