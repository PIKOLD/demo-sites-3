/* ==========================================================================
   Natalia Trus Studio — Real Three.js 3D Sculptural Silk/Photon Backdrop
   Deforming organic torus-crystal with champagne & ruby laser reflections
   + 3D floating dust field, synchronized with scroll & cursor
   ========================================================================== */
(() => {
  'use strict';
  const canvas = document.getElementById('glStage');
  if (!canvas || !window.THREE) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const isLight = document.body.classList.contains('theme-light');
  const T = window.THREE;

  const renderer = new T.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.toneMapping = T.ACESFilmicToneMapping;
  renderer.toneMappingExposure = isLight ? 1.15 : 1.25;

  const scene = new T.Scene();
  const camera = new T.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.1, 100);
  camera.position.set(0, 0, 6.2);

  /* Sculptural Silk-Photon Torus Knot (high-res organic silk folds) */
  const geo = new T.TorusKnotGeometry(1.45, 0.44, 220, 42, 2, 3);
  const posAttr = geo.attributes.position;
  const basePos = new Float32Array(posAttr.array.length);
  basePos.set(posAttr.array);

  const mat = new T.MeshPhysicalMaterial({
    color: isLight ? 0xE6DDD1 : 0x2C262B,
    emissive: isLight ? 0x3D2E1E : 0x241B14,
    emissiveIntensity: isLight ? 0.14 : 0.45,
    metalness: isLight ? 0.35 : 0.62,
    roughness: isLight ? 0.22 : 0.24,
    clearcoat: 1.0,
    clearcoatRoughness: 0.14,
    reflectivity: 1.0,
    iridescence: 0.9,
    iridescenceIOR: 1.45
  });

  const mesh = new T.Mesh(geo, mat);
  scene.add(mesh);

  /* Delicate Champagne Orbital Wireframe Halo around the sculpture */
  const ringGeo = new T.TorusGeometry(2.55, 0.006, 12, 140);
  const ringMat = new T.MeshBasicMaterial({
    color: isLight ? 0x9E7A52 : 0xD8B48A,
    transparent: true,
    opacity: isLight ? 0.35 : 0.42
  });
  const ring = new T.Mesh(ringGeo, ringMat);
  ring.rotation.x = Math.PI * 0.42;
  scene.add(ring);

  /* Floating 3D Champagne Dust Particles */
  const pCount = 140;
  const pPos = new Float32Array(pCount * 3);
  for (let i = 0; i < pCount; i++) {
    pPos[i * 3] = (Math.random() - 0.5) * 11;
    pPos[i * 3 + 1] = (Math.random() - 0.5) * 8;
    pPos[i * 3 + 2] = (Math.random() - 0.5) * 6;
  }
  const pGeo = new T.BufferGeometry();
  pGeo.setAttribute('position', new T.BufferAttribute(pPos, 3));
  const pMat = new T.PointsMaterial({
    color: isLight ? 0x9E7A52 : 0xE8D2B5,
    size: 0.028,
    transparent: true,
    opacity: isLight ? 0.45 : 0.55
  });
  const dust = new T.Points(pGeo, pMat);
  scene.add(dust);

  /* Dramatic Studio Lighting: Warm Champagne Key + Cool Silver Rim + Ruby ENIGMA Pulse */
  scene.add(new T.AmbientLight(isLight ? 0xFFF8F0 : 0x6A5A4E, isLight ? 1.4 : 1.55));

  const keyLight = new T.PointLight(0xF5D8B3, isLight ? 45 : 82, 24);
  keyLight.position.set(3.5, 2.8, 4.4);
  scene.add(keyLight);

  const rimLight = new T.PointLight(0xE8E4DC, isLight ? 28 : 54, 22);
  rimLight.position.set(-4.2, -2.0, 3.4);
  scene.add(rimLight);

  const rubyLight = new T.PointLight(0xC94B63, isLight ? 12 : 34, 18);
  rubyLight.position.set(-1.5, 3.2, 2.8);
  scene.add(rubyLight);

  /* Interactive pointer + scroll state */
  const pointer = { tx: 0, ty: 0, x: 0, y: 0 };
  window.addEventListener('pointermove', e => {
    pointer.tx = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.ty = -((e.clientY / window.innerHeight) * 2 - 1);
  }, { passive: true });

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  /* Expose scroll-driven transform target for flagship.js */
  const scrollState = { x: 0, y: 0, z: 0, scale: 1, rotOffset: 0 };
  window.NT3D = scrollState;

  const clock = new T.Clock();
  function tick() {
    requestAnimationFrame(tick);
    const t = clock.getElapsedTime();

    pointer.x += (pointer.tx - pointer.x) * 0.055;
    pointer.y += (pointer.ty - pointer.y) * 0.055;

    // Subtle organic liquid-silk breathing deformation
    const arr = posAttr.array;
    for (let i = 0; i < arr.length; i += 3) {
      const bx = basePos[i], by = basePos[i + 1], bz = basePos[i + 2];
      const wave = Math.sin(bx * 1.6 + t * 0.9) * Math.cos(by * 1.4 + t * 0.7) * 0.055;
      arr[i] = bx + bx * wave;
      arr[i + 1] = by + by * wave;
      arr[i + 2] = bz + bz * wave;
    }
    posAttr.needsUpdate = true;

    mesh.rotation.y = t * 0.18 + pointer.x * 0.45 + scrollState.rotOffset;
    mesh.rotation.x = t * 0.10 + pointer.y * 0.35;
    mesh.position.x += (scrollState.x + pointer.x * 0.25 - mesh.position.x) * 0.06;
    mesh.position.y += (scrollState.y + pointer.y * 0.18 - mesh.position.y) * 0.06;
    mesh.scale.setScalar(mesh.scale.x + (scrollState.scale - mesh.scale.x) * 0.06);

    ring.rotation.z = -t * 0.12 + pointer.x * 0.2;
    ring.position.copy(mesh.position);
    ring.scale.setScalar(mesh.scale.x);

    dust.rotation.y = t * 0.025 + pointer.x * 0.08;
    dust.rotation.x = pointer.y * 0.05;

    keyLight.position.x = 3.5 + pointer.x * 2.2;
    keyLight.position.y = 2.8 + pointer.y * 1.8;

    renderer.render(scene, camera);
  }
  tick();
})();
