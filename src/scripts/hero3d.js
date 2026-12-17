/* =============================================================================
   Hero 3D - the logo plaque, extruded, lit, pointer-reactive.
   Loaded lazily by main.js after first paint. Returns a handle with dispose().

   The artwork is painted straight onto the extruded front cap (material group
   0) instead of a separate plane in front of the body: a floating plane ends
   up inside the bevel and only its overhanging corners show, which reads as a
   flat distorted blob.
   ========================================================================== */
import * as THREE from '../vendor/three.module.min.js';

const PLAQUE_COLOR = '#4a1968';
const SIZE = 4.6;
const DEPTH = 0.62;
const BEVEL = 0.16;
const TEXTURE_SIZE = 1024;

function roundedSquare(size, radius) {
  const w = size / 2;
  const h = size / 2;
  const r = radius;
  const s = new THREE.Shape();
  s.moveTo(-w + r, -h);
  s.lineTo(w - r, -h);
  s.quadraticCurveTo(w, -h, w, -h + r);
  s.lineTo(w, h - r);
  s.quadraticCurveTo(w, h, w - r, h);
  s.lineTo(-w + r, h);
  s.quadraticCurveTo(-w, h, -w, h - r);
  s.lineTo(-w, -h + r);
  s.quadraticCurveTo(-w, -h, -w + r, -h);
  return s;
}

/* ExtrudeGeometry generates cap UVs in shape space (x/y), so they have to be
   normalised to 0..1 before a texture can sit on the front face. */
function normaliseCapUVs(geometry, size) {
  const uv = geometry.attributes.uv;
  const cap = geometry.groups.find(function (g) { return g.materialIndex === 0; });
  if (!cap) return;
  for (let i = cap.start; i < cap.start + cap.count; i++) {
    uv.setXY(i, uv.getX(i) / size + 0.5, uv.getY(i) / size + 0.5);
  }
  uv.needsUpdate = true;
}

function gradientEnvironment(renderer) {
  const canvas = document.createElement('canvas');
  canvas.width = 32;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, 256);
  g.addColorStop(0, '#f6f1fb');
  g.addColorStop(0.42, '#c9a6e6');
  g.addColorStop(0.58, '#5c2380');
  g.addColorStop(1, '#170621');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 32, 256);
  const tex = new THREE.CanvasTexture(canvas);
  tex.mapping = THREE.EquirectangularReflectionMapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  const pmrem = new THREE.PMREMGenerator(renderer);
  const env = pmrem.fromEquirectangular(tex).texture;
  tex.dispose();
  pmrem.dispose();
  return env;
}

/* The mark is a purple plaque with white artwork. The face already supplies the
   purple, so only the white artwork is needed: a mask that drives emissive, which
   keeps the W crisp white instead of the grey a lit diffuse map turns it into. */
function markMask(image, maxAnisotropy) {
  const canvas = document.createElement('canvas');
  canvas.width = TEXTURE_SIZE;
  canvas.height = TEXTURE_SIZE;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, TEXTURE_SIZE, TEXTURE_SIZE);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(image, 0, 0, TEXTURE_SIZE, TEXTURE_SIZE);

  const frame = ctx.getImageData(0, 0, TEXTURE_SIZE, TEXTURE_SIZE);
  const data = frame.data;
  for (let i = 0; i < data.length; i += 4) {
    const luma = data[i] * 0.299 + data[i + 1] * 0.587 + data[i + 2] * 0.114;
    // ramp 150..210 so the artwork's antialiased edges stay soft
    const a = Math.max(0, Math.min(255, ((luma - 150) / 60) * 255));
    data[i] = 255;
    data[i + 1] = 255;
    data[i + 2] = 255;
    data[i + 3] = a;
  }
  ctx.putImageData(frame, 0, 0);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = Math.min(4, maxAnisotropy || 1);
  return tex;
}

export function mountHero3D(canvas, options) {
  const opts = options || {};
  const renderer = new THREE.WebGLRenderer({
    canvas: canvas,
    alpha: true,
    antialias: true,
    powerPreference: 'high-performance'
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  const scene = new THREE.Scene();
  scene.environment = gradientEnvironment(renderer);

  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
  camera.position.set(0, 0, 11.5);

  const group = new THREE.Group();
  group.rotation.set(0.12, -0.42, -0.06);
  scene.add(group);

  const geometry = new THREE.ExtrudeGeometry(roundedSquare(SIZE, 1.15), {
    depth: DEPTH,
    bevelEnabled: true,
    bevelThickness: BEVEL,
    bevelSize: BEVEL,
    bevelSegments: 5,
    curveSegments: 32,
    steps: 1
  });
  geometry.center();
  normaliseCapUVs(geometry, SIZE);

  // face: the plaque front, calm and matte enough for the mark to read
  const faceMaterial = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(PLAQUE_COLOR),
    roughness: 0.46,
    metalness: 0,
    clearcoat: 0.3,
    clearcoatRoughness: 0.35,
    envMapIntensity: 0.5,
    emissive: new THREE.Color('#ffffff'),
    emissiveIntensity: 3.0
  });

  // edges: glossier, so the bevel catches the light
  const edgeMaterial = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(PLAQUE_COLOR),
    roughness: 0.34,
    metalness: 0.04,
    clearcoat: 0.85,
    clearcoatRoughness: 0.22,
    envMapIntensity: 0.9
  });

  const body = new THREE.Mesh(geometry, [faceMaterial, edgeMaterial]);
  group.add(body);

  const key = new THREE.DirectionalLight(0xffffff, 2.1);
  key.position.set(4, 6, 7);
  const rim = new THREE.DirectionalLight(0xc9a6e6, 2.6);
  rim.position.set(-6, -3, 4);
  const fill = new THREE.AmbientLight(0xffffff, 0.55);
  scene.add(key, rim, fill);

  const pointer = { x: 0, y: 0 };
  const current = { x: 0, y: 0 };
  let running = false;
  let raf = 0;
  let onScreen = true;
  const clock = new THREE.Clock();

  function resize() {
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(1, rect.width);
    const h = Math.max(1, rect.height);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }

  function frame() {
    const t = clock.getElapsedTime();
    current.x += (pointer.x - current.x) * 0.06;
    current.y += (pointer.y - current.y) * 0.06;
    group.rotation.y = -0.42 + current.x * 0.42;
    group.rotation.x = 0.12 + current.y * -0.34;
    group.rotation.z = -0.06 + Math.sin(t * 0.4) * 0.015;
    group.position.y = Math.sin(t * 0.6) * 0.07;
    renderer.render(scene, camera);
    raf = requestAnimationFrame(frame);
  }

  function start() {
    if (running || document.hidden || !onScreen) return;
    running = true;
    clock.start();
    raf = requestAnimationFrame(frame);
  }

  function stop() {
    running = false;
    cancelAnimationFrame(raf);
  }

  function onPointerMove(e) {
    const rect = canvas.getBoundingClientRect();
    pointer.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    pointer.y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
  }

  function onVisibility() {
    if (document.hidden) stop();
    else start();
  }

  const observer = new IntersectionObserver(
    function (entries) {
      onScreen = entries[0].isIntersecting;
      if (onScreen) start();
      else stop();
    },
    { threshold: 0.05 }
  );
  observer.observe(canvas);

  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(canvas);
  window.addEventListener('pointermove', onPointerMove, { passive: true });
  document.addEventListener('visibilitychange', onVisibility);
  resize();

  // the plaque is already a finished object before the artwork arrives
  canvas.classList.add('is-ready');

  const image = new Image();
  image.decoding = 'async';
  image.onload = function () {
    faceMaterial.emissiveMap = markMask(image, renderer.capabilities.getMaxAnisotropy());
    faceMaterial.needsUpdate = true;
  };
  image.src = opts.textureUrl;

  return {
    dispose: function () {
      stop();
      observer.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('visibilitychange', onVisibility);
      image.onload = null;
      if (faceMaterial.emissiveMap) faceMaterial.emissiveMap.dispose();
      geometry.dispose();
      faceMaterial.dispose();
      edgeMaterial.dispose();
      scene.environment && scene.environment.dispose();
      renderer.dispose();
    }
  };
}
