/* ==========================================================================
   PERFECT PLACE STUDIO — REAL-TIME THREE.JS 808NM OPTICAL CRYSTAL SCULPTURE
   Self-hosted Three.js (Zero CDN) · Procedural PMREM Studio Lighting
   ========================================================================== */
import * as THREE from './three/three.module.js';

(function () {
  const canvas = document.getElementById('ppHero3d');
  if (!canvas) return;
  const REDUCED = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
  } catch (e) {
    return;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.18;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 30);
  camera.position.set(0, 0, 6.45);

  // Virtual Photo-Studio PMREM (0 KB HDRI — crisp reflections on light silk background!)
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color('#2a201d');

  const addSoftbox = (color, intensity, w, h, x, y, z) => {
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(intensity), side: THREE.DoubleSide })
    );
    m.position.set(x, y, z);
    m.lookAt(0, 0, 0);
    envScene.add(m);
  };
  addSoftbox('#ffffff', 4.6, 8, 5, 0, 5.5, 2.5);     // Overhead daylight silk softbox
  addSoftbox('#fff1d6', 3.8, 6, 6, -5.5, 1.5, 3.0);  // Warm champagne key left
  addSoftbox('#dfbe78', 3.4, 5, 6, 5.5, -1.0, 2.5);  // Gold specular rim right
  addSoftbox('#b81212', 2.4, 3, 4, 2.2, -4.5, 1.5);  // Subtle ruby 808nm under-glow
  addSoftbox('#19110f', 1.0, 9, 9, 0, 0, -6.0);      // Espresso contrast backing for crystal edges

  const envRT = pmrem.fromScene(envScene, 0.035);
  scene.environment = envRT.texture;
  pmrem.dispose();

  // Direct lights
  const keyLight = new THREE.DirectionalLight('#fff7eb', 2.2);
  keyLight.position.set(3, 4, 5);
  scene.add(keyLight);

  const rimLight = new THREE.PointLight('#d4b46a', 6, 12);
  rimLight.position.set(-3.2, 2.2, 2.5);
  scene.add(rimLight);

  const rubyLight = new THREE.PointLight('#980808', 3.5, 10);
  rubyLight.position.set(2.4, -2.2, 2.0);
  scene.add(rubyLight);

  // Master sculptural group
  const root = new THREE.Group();
  scene.add(root);

  // 1. Centerpiece Faceted Optical Crystal Prism (Octagonal diamond-cut glass)
  const crystalGeo = new THREE.OctahedronGeometry(1.06, 0);
  crystalGeo.scale(0.86, 1.18, 0.86);
  const crystalMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#fffaf3'),
    metalness: 0.04,
    roughness: 0.05,
    transmission: 0.92,
    thickness: 1.25,
    ior: 1.54,
    clearcoat: 1.0,
    clearcoatRoughness: 0.04,
    attenuationColor: new THREE.Color('#f7e4c4'),
    attenuationDistance: 2.1,
    envMapIntensity: 1.55
  });
  const crystal = new THREE.Mesh(crystalGeo, crystalMat);
  root.add(crystal);

  // 2. Inner Suspended 808nm Ruby-Burgundy Core
  const coreGeo = new THREE.OctahedronGeometry(0.36, 1);
  coreGeo.scale(0.82, 1.35, 0.82);
  const coreMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#980808'),
    emissive: new THREE.Color('#6b0404'),
    emissiveIntensity: 0.85,
    metalness: 0.25,
    roughness: 0.14,
    clearcoat: 1.0
  });
  const core = new THREE.Mesh(coreGeo, coreMat);
  root.add(core);

  // 3. Dual Watchmaker Brushed-Gold Concentric Orbital Rings
  const goldMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#d8ba74'),
    metalness: 0.96,
    roughness: 0.19,
    envMapIntensity: 1.6
  });

  const ring1 = new THREE.Mesh(new THREE.TorusGeometry(1.48, 0.024, 18, 96), goldMat);
  ring1.rotation.set(1.12, 0.35, 0);
  root.add(ring1);

  const ring2 = new THREE.Mesh(new THREE.TorusGeometry(1.74, 0.014, 14, 96), goldMat);
  ring2.rotation.set(0.55, -0.82, 0.4);
  root.add(ring2);

  // Fine gold calibration beads on outer orbital ring
  const beadGeo = new THREE.SphereGeometry(0.048, 16, 16);
  const bead1 = new THREE.Mesh(beadGeo, goldMat);
  bead1.position.set(1.48, 0, 0);
  ring1.add(bead1);
  const bead2 = new THREE.Mesh(beadGeo, coreMat);
  bead2.position.set(-1.74, 0, 0);
  ring2.add(bead2);

  // 4. Delicate Champagne-Gold Optical Dust Motes (56 points)
  const dustCount = 56;
  const dustPos = new Float32Array(dustCount * 3);
  for (let i = 0; i < dustCount; i++) {
    const r = 1.45 + Math.random() * 1.15;
    const th = Math.random() * Math.PI * 2;
    const ph = Math.acos(2 * Math.random() - 1);
    dustPos[i * 3] = r * Math.sin(ph) * Math.cos(th);
    dustPos[i * 3 + 1] = r * Math.cos(ph);
    dustPos[i * 3 + 2] = r * Math.sin(ph) * Math.sin(th);
  }
  const dustGeo = new THREE.BufferGeometry();
  dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
  const dustMat = new THREE.PointsMaterial({
    color: '#c8a65a',
    size: 0.055,
    transparent: true,
    opacity: 0.65,
    depthWrite: false
  });
  const dust = new THREE.Points(dustGeo, dustMat);
  root.add(dust);

  // Resize handler
  const resize = () => {
    const r = canvas.getBoundingClientRect();
    const w = Math.max(100, Math.round(r.width));
    const h = Math.max(100, Math.round(r.height));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  resize();
  window.addEventListener('resize', resize, { passive: true });

  // Interactive Pointer Parallax + Drag-to-Spin Inertia
  let mx = 0, my = 0;
  let dragging = false, lastX = 0, lastY = 0;
  let dragVelX = 0, dragVelY = 0;
  let spinX = 0, spinY = 0;
  let targetCoreHex = '#980808';
  let ringSpeed = 1.0;

  window.addEventListener('mousemove', (e) => {
    mx = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
    my = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
  }, { passive: true });

  canvas.addEventListener('pointerdown', (e) => {
    dragging = true;
    lastX = e.clientX;
    lastY = e.clientY;
    canvas.setPointerCapture(e.pointerId);
  });

  canvas.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const dx = e.clientX - lastX;
    const dy = e.clientY - lastY;
    lastX = e.clientX;
    lastY = e.clientY;
    dragVelY = dx * 0.011;
    dragVelX = dy * 0.011;
    spinY += dragVelY;
    spinX += dragVelX;
  });

  const endDrag = () => { dragging = false; };
  canvas.addEventListener('pointerup', endDrag);
  canvas.addEventListener('pointercancel', endDrag);

  // Focus switcher API called from v7.js Hero Focus Pills
  window.ppHero3dFocus = (mode) => {
    dragVelY += 0.085;
    if (mode === 'laser') {
      targetCoreHex = '#980808';
      ringSpeed = 1.15;
    } else if (mode === 'pmu') {
      targetCoreHex = '#c2a055';
      ringSpeed = 0.85;
    } else if (mode === 'lips') {
      targetCoreHex = '#b3283d';
      ringSpeed = 1.0;
    } else {
      targetCoreHex = '#7c5c32';
      ringSpeed = 0.75;
    }
  };

  // Pause when offscreen or hidden
  let visible = true;
  if ('IntersectionObserver' in window) {
    new IntersectionObserver((entries) => {
      visible = entries[0].isIntersecting;
    }, { threshold: 0.02 }).observe(canvas);
  }
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) visible = false;
    else visible = true;
  });

  const targetColor = new THREE.Color(targetCoreHex);
  let lastT = performance.now();

  const renderFrame = (now) => {
    if (!REDUCED) requestAnimationFrame(renderFrame);
    if (!visible && !REDUCED) return;

    const dt = Math.min(0.05, (now - lastT) / 1000);
    lastT = now;
    const t = now * 0.001;

    if (!dragging) {
      dragVelX *= 0.93;
      dragVelY *= 0.93;
      spinX += dragVelX;
      spinY += dragVelY;
    }

    const scrollTilt = Math.min(1, (window.scrollY || 0) / 700) * 0.55;
    root.rotation.y += ((mx * 0.35 + spinY + t * 0.24) - root.rotation.y) * Math.min(1, dt * 6);
    root.rotation.x += ((-my * 0.28 + spinX + scrollTilt) - root.rotation.x) * Math.min(1, dt * 6);
    root.position.y = Math.sin(t * 1.4) * 0.09;

    crystal.rotation.y = t * 0.32;
    core.rotation.y = -t * 0.55;
    core.rotation.z = Math.sin(t * 1.1) * 0.16;

    ring1.rotation.z += dt * 0.42 * ringSpeed;
    ring2.rotation.z -= dt * 0.28 * ringSpeed;
    dust.rotation.y -= dt * 0.12;

    targetColor.set(targetCoreHex);
    coreMat.color.lerp(targetColor, Math.min(1, dt * 4));

    renderer.render(scene, camera);
  };

  renderFrame(performance.now());
})();
