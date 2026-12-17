/* =============================================================================
   Hero 3D - the logo plaque, extruded, lit, pointer-reactive.
   Loaded lazily by main.js after first paint. Returns a handle with dispose().
   ========================================================================== */
import * as THREE from '../vendor/three.module.min.js';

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

  const size = 4.6;
  const depth = 0.62;
  const geometry = new THREE.ExtrudeGeometry(roundedSquare(size, 1.15), {
    depth: depth,
    bevelEnabled: true,
    bevelThickness: 0.16,
    bevelSize: 0.16,
    bevelSegments: 5,
    curveSegments: 32,
    steps: 1
  });
  geometry.center();

  const body = new THREE.Mesh(
    geometry,
    new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#4a1968'),
      roughness: 0.34,
      metalness: 0.04,
      clearcoat: 0.85,
      clearcoatRoughness: 0.22,
      envMapIntensity: 0.9
    })
  );
  group.add(body);

  // face: the real logo artwork, so the 3D piece carries the actual mark
  const faceMaterial = new THREE.MeshBasicMaterial({
    transparent: true,
    toneMapped: false,
    opacity: 1
  });
  const face = new THREE.Mesh(new THREE.PlaneGeometry(size * 0.995, size * 0.995), faceMaterial);
  face.position.z = depth / 2 + 0.09;
  group.add(face);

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

  const texture = new THREE.TextureLoader().load(
    opts.textureUrl,
    function (tex) {
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());
      faceMaterial.map = tex;
      faceMaterial.needsUpdate = true;
      canvas.classList.add('is-ready');
    },
    undefined,
    function () {
      face.visible = false;
    }
  );

  return {
    dispose: function () {
      stop();
      observer.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('visibilitychange', onVisibility);
      texture.dispose();
      geometry.dispose();
      body.material.dispose();
      face.geometry.dispose();
      faceMaterial.dispose();
      scene.environment && scene.environment.dispose();
      renderer.dispose();
    }
  };
}
