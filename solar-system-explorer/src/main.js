import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { buildScene } from './scene.js';
import { CameraRig } from './controls.js';
import { Interface, makeProjector } from './ui.js';

const canvas = document.getElementById('view');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, logarithmicDepthBuffer: true, powerPreference: 'high-performance' });
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.02;

const manager = new THREE.LoadingManager();
const bar = document.getElementById('progress');
const loader = document.getElementById('loader');
manager.onProgress = (_, loaded, total) => { bar.style.width = `${Math.round((loaded / total) * 100)}%`; };
manager.onLoad = () => loader.classList.add('done');
manager.onError = (url) => console.error('Не завантажено:', url);
// якщо якийсь файл завис, сцену все одно показуємо
setTimeout(() => loader.classList.add('done'), 20000);

const { scene, bodies, byId, orbitLines, update, loadDetailed, freeMemory, watch, hdEvents } = buildScene(renderer, manager);

const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
scene.environmentIntensity = 0.22;

const camera = new THREE.PerspectiveCamera(45, 1, 0.01, 20000);

const target = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: 4 });
const composer = new EffectComposer(renderer, target);
composer.addPass(new RenderPass(scene, camera));
const bloom = new UnrealBloomPass(new THREE.Vector2(1, 1), 0.42, 0.5, 1.05);
composer.addPass(bloom);
composer.addPass(new OutputPass());

const size = { width: 1, height: 1 };
let high = true;
function resize() {
  size.width = Math.max(1, canvas.clientWidth);
  size.height = Math.max(1, canvas.clientHeight);
  const ratio = high ? Math.min(devicePixelRatio, 2) : 1;
  renderer.setPixelRatio(ratio);
  renderer.setSize(size.width, size.height, false);
  composer.setPixelRatio(ratio);
  composer.setSize(size.width, size.height);
  camera.aspect = size.width / size.height;
  camera.updateProjectionMatrix();
}
addEventListener('resize', resize);
resize();

update(0, 1);
const rig = new CameraRig(camera, canvas, bodies, byId);
rig.goal.radius = rig.offset.radius = 640 / Math.min(1, Math.max(camera.aspect, 0.55));
rig.goal.phi = rig.offset.phi = 1.0;
rig.apply();

const ui = new Interface({
  byId, bodies,
  onFly: (body) => fly(body),
  onFree: () => freeMemory(),
  onHome: () => rig.overview(),
  onOrbits: (on) => orbitLines.forEach((o) => { o.line.visible = on; }),
  onQuality: (on) => { high = on; bloom.enabled = on; resize(); },
});

const projector = makeProjector(camera, bodies, size);

function fly(body) {
  if (body.id === 'iss') loadDetailed();
  rig.flyTo(body);
}
hdEvents.onProgress = (p) => ui.toast('hdLoading', `${Math.round(p * 100)} %`);
hdEvents.onReady = () => ui.toast('hdReady', '', 2500);
hdEvents.onError = () => ui.toast('hdError', '', 5000);

// Вибір тіла під курсором: найближче з тих, у чий екранний круг влучили.
function pick(x, y) {
  let best = null, bestScore = Infinity;
  for (const body of bodies) {
    const p = projector(body);
    if (!p.visible) continue;
    const d = Math.hypot(p.x - x, p.y - y);
    if (d > Math.max(p.radius, 14)) continue;
    // закриті тіла вже відсіяні, тому перемагає найближче до камери
    const score = p.depth + d * 1e-4;
    if (score < bestScore) { best = body; bestScore = score; }
  }
  return best;
}
rig.onTap = (x, y) => { const b = pick(x, y); if (b) ui.select(b.id); };
rig.onDoubleTap = (x, y) => { const b = pick(x, y); if (b) { ui.select(b.id); fly(b); } };
canvas.addEventListener('pointermove', (e) => {
  if (e.buttons === 0) canvas.style.cursor = pick(e.clientX, e.clientY) ? 'pointer' : 'grab';
});

const clock = new THREE.Timer();
clock.connect(document);
function frame(time) {
  clock.update(time);
  const dt = Math.min(clock.getDelta(), 0.05);
  update(dt, ui.rate);
  rig.update(dt);
  camera.updateMatrixWorld();
  watch(camera);
  composer.render();
  ui.updateLabels(camera, projector);
}
renderer.setAnimationLoop(frame);

// доступ для налагодження з консолі
window.solar = { rig, ui, byId, camera, renderer, frame };
