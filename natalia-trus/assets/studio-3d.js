/*!
 * Natalia Trus Studio — 3D Visualizers, WebGL Silk & Tactile Motion Engine
 * Modules: HeroSilkGL (WebGL1) | ClinicalDepth3D (Canvas3D) | StudioMotion
 * Zero external dependencies · 60fps · IntersectionObserver GPU pause · Reduced-motion safe
 */
(function (global) {
  'use strict';

  const clamp = (v, min, max) => (v < min ? min : v > max ? max : v);
  const lerp = (a, b, t) => a + (b - a) * t;
  const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
  const easeInOutSine = (t) => -(Math.cos(Math.PI * t) - 1) / 2;

  const motionQuery = global.matchMedia ? global.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  const finePointerQuery = global.matchMedia ? global.matchMedia('(pointer: fine)') : { matches: true };

  const env = {
    reducedMotion: !!motionQuery.matches,
    finePointer: !!finePointerQuery.matches,
    tabHidden: document.visibilityState === 'hidden',
    isNoir: () => document.documentElement.getAttribute('data-theme') === 'noir'
  };

  /* =========================================================================
   * MODULE A — HeroSilkGL (Vanilla WebGL1 Fragment Shader)
   * ========================================================================= */
  const SILK_VERT_SRC = `
    attribute vec2 a_pos;
    void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }
  `;

  const SILK_FRAG_SRC = `
    #ifdef GL_FRAGMENT_PRECISION_HIGH
      precision highp float;
    #else
      precision mediump float;
    #endif
    uniform vec2 u_res;
    uniform float u_time;
    uniform vec2 u_mouse;
    uniform float u_theme;

    float hash21(vec2 p) {
      p = fract(p * vec2(234.34, 435.345));
      p += dot(p, p + 34.23);
      return fract(p.x * p.y);
    }

    float noise(vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);
      vec2 u = f * f * (3.0 - 2.0 * f);
      float a = hash21(i);
      float b = hash21(i + vec2(1.0, 0.0));
      float c = hash21(i + vec2(0.0, 1.0));
      float d = hash21(i + vec2(1.0, 1.0));
      return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
    }

    mat2 rot2(float a) {
      float s = sin(a), c = cos(a);
      return mat2(c, -s, s, c);
    }

    float silkHeight(vec2 p, float t) {
      vec2 q = rot2(-0.34) * p;
      float w1 = sin(q.x * 2.15 + t * 0.28 + 0.65 * sin(q.y * 1.45 - t * 0.21));
      float w2 = sin(q.y * 2.60 - t * 0.23 + 0.55 * cos(q.x * 1.85 + t * 0.17));
      vec2 warp = vec2(
        noise(q * 1.35 + vec2(t * 0.08, -t * 0.06)),
        noise(q * 1.35 + vec2(-t * 0.07, t * 0.09) + 4.7)
      );
      float fold = sin((q.x * 2.4 + q.y * 1.1) + warp.x * 2.2 - t * 0.24);
      float micro = noise(q * 3.1 + warp * 1.4 - t * 0.05) * 0.35;
      return w1 * 0.34 + w2 * 0.26 + fold * 0.28 + micro * 0.12;
    }

    void main() {
      vec2 uv = gl_FragCoord.xy / max(u_res, vec2(1.0));
      float aspect = u_res.x / max(u_res.y, 1.0);
      vec2 p = (uv - 0.5) * vec2(aspect, 1.0) * 1.75;
      vec2 m = (u_mouse - 0.5) * vec2(aspect, 1.0);
      vec2 pShift = p - m * 0.16;

      float t = u_time;
      float eps = 0.028;
      float h  = silkHeight(pShift, t);
      float hx = silkHeight(pShift + vec2(eps, 0.0), t);
      float hy = silkHeight(pShift + vec2(0.0, eps), t);

      vec3 N  = normalize(vec3((h - hx) * 2.6, (h - hy) * 2.6, 1.0));
      vec3 L1 = normalize(vec3(m.x * 0.95 + 0.32, m.y * 0.85 + 0.42, 0.92));
      vec3 L2 = normalize(vec3(-0.68, 0.52, 0.65));
      vec3 V  = vec3(0.0, 0.0, 1.0);
      vec3 H1 = normalize(L1 + V);
      vec3 H2 = normalize(L2 + V);

      float diff1 = clamp(dot(N, L1) * 0.5 + 0.5, 0.0, 1.0);
      float spec1 = pow(max(dot(N, H1), 0.0), 18.0);
      float spec2 = pow(max(dot(N, H2), 0.0), 26.0);

      float caustic    = smoothstep(0.28, 0.92, abs(h)) * 0.55 + spec1 * 0.72;
      float satinCrest = smoothstep(-0.15, 0.78, h);

      // Alabaster Pearl (#F6F4EF + Champagne #E4D8C4 + Silk White)
      vec3 alaBase      = vec3(0.9647, 0.9569, 0.9373);
      vec3 alaShadow    = vec3(0.9176, 0.8941, 0.8510);
      vec3 alaChampagne = vec3(0.8941, 0.8471, 0.7686);
      vec3 alaPearl     = vec3(1.0000, 0.9961, 0.9882);

      vec3 colAla = mix(alaShadow, alaBase, smoothstep(0.15, 0.85, diff1));
      colAla = mix(colAla, alaChampagne, satinCrest * 0.38);
      colAla = mix(colAla, alaPearl, clamp(spec1 * 0.58 + spec2 * 0.30 + caustic * 0.18, 0.0, 0.76));

      // Noir Velvet Obsidian (#08090C + Brushed Champagne #C7AE82 + Cool Silver #9BA3B0, 0% violet)
      vec3 noirBase      = vec3(0.0314, 0.0353, 0.0471);
      vec3 noirVelvet    = vec3(0.0667, 0.0725, 0.0902);
      vec3 noirChampagne = vec3(0.7804, 0.6824, 0.5098);
      vec3 noirSilver    = vec3(0.6078, 0.6392, 0.6902);

      vec3 colNoir = mix(noirBase, noirVelvet, smoothstep(0.20, 0.88, diff1));
      colNoir += noirChampagne * (spec1 * 0.28 + caustic * 0.095);
      colNoir += noirSilver    * (spec2 * 0.18 + satinCrest * 0.05);

      vec3 baseBg = mix(alaBase, noirBase, u_theme);
      vec3 col    = mix(colAla, colNoir, u_theme);

      float edgeDist   = length((uv - vec2(0.56, 0.48)) * vec2(1.12, 1.28));
      float feather    = smoothstep(0.98, 0.24, edgeDist);
      float cursorGlow = smoothstep(0.68, 0.0, length(p - m));
      float mask       = clamp(feather * 0.90 + cursorGlow * 0.16, 0.0, 1.0);

      col = mix(baseBg, col, mask);
      float dither = (hash21(gl_FragCoord.xy) - 0.5) / 255.0;
      gl_FragColor = vec4(col + dither, 1.0);
    }
  `;

  function createHeroSilkGL(canvas) {
    if (!canvas) return null;
    const host = canvas.parentElement || document.body;
    const activateFallback = () => {
      canvas.style.display = 'none';
      host.classList.add('has-silk-fallback');
    };

    const glOpts = { alpha: false, antialias: false, depth: false, stencil: false, preserveDrawingBuffer: false, powerPreference: 'low-power' };
    let gl = null;
    try { gl = canvas.getContext('webgl', glOpts) || canvas.getContext('experimental-webgl', glOpts); } catch (_) { gl = null; }
    if (!gl) { activateFallback(); return null; }

    const compileShader = (type, src) => {
      const sh = gl.createShader(type);
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) { gl.deleteShader(sh); return null; }
      return sh;
    };
    const vs = compileShader(gl.VERTEX_SHADER, SILK_VERT_SRC);
    const fs = compileShader(gl.FRAGMENT_SHADER, SILK_FRAG_SRC);
    if (!vs || !fs) { activateFallback(); return null; }

    const program = gl.createProgram();
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) { activateFallback(); return null; }

    gl.useProgram(program);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const aPos = gl.getAttribLocation(program, 'a_pos');
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const uRes   = gl.getUniformLocation(program, 'u_res');
    const uTime  = gl.getUniformLocation(program, 'u_time');
    const uMouse = gl.getUniformLocation(program, 'u_mouse');
    const uTheme = gl.getUniformLocation(program, 'u_theme');

    const state = {
      visible: true, rafId: 0, lastTs: 0, elapsed: 2.4,
      mouseTargetX: 0.60, mouseTargetY: 0.56, mouseX: 0.60, mouseY: 0.56,
      themeVal: env.isNoir() ? 1.0 : 0.0, themeTarget: env.isNoir() ? 1.0 : 0.0,
      width: 0, height: 0, contextLost: false
    };

    const renderSingleFrame = () => {
      if (state.contextLost || !state.width || !state.height) return;
      gl.useProgram(program);
      gl.uniform1f(uTime, state.elapsed);
      gl.uniform2f(uMouse, state.mouseX, state.mouseY);
      gl.uniform1f(uTheme, state.themeVal);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const resize = () => {
      if (state.contextLost) return;
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(global.devicePixelRatio || 1, 1.5);
      const w = Math.max(1, Math.round(rect.width * dpr));
      const h = Math.max(1, Math.round(rect.height * dpr));
      if (w !== state.width || h !== state.height) {
        state.width = w; state.height = h;
        canvas.width = w; canvas.height = h;
        gl.viewport(0, 0, w, h);
        gl.uniform2f(uRes, w, h);
      }
      if (env.reducedMotion) renderSingleFrame();
    };

    const tick = (ts) => {
      state.rafId = 0;
      if (!state.visible || env.tabHidden || state.contextLost) return;
      const dt = state.lastTs ? Math.min((ts - state.lastTs) / 1000, 0.05) : 0.016;
      state.lastTs = ts;
      if (!env.reducedMotion) state.elapsed += dt;
      const mLerp = 1 - Math.exp(-dt * 4.5);
      state.mouseX = lerp(state.mouseX, state.mouseTargetX, mLerp);
      state.mouseY = lerp(state.mouseY, state.mouseTargetY, mLerp);
      const tLerp = 1 - Math.exp(-dt * 7.0);
      state.themeVal = lerp(state.themeVal, state.themeTarget, tLerp);
      renderSingleFrame();
      if (env.reducedMotion && Math.abs(state.themeVal - state.themeTarget) < 0.004) {
        state.themeVal = state.themeTarget;
        renderSingleFrame();
        return;
      }
      state.rafId = requestAnimationFrame(tick);
    };

    const start = () => {
      if (state.rafId || !state.visible || env.tabHidden || state.contextLost) return;
      state.lastTs = 0;
      state.rafId = requestAnimationFrame(tick);
    };
    const stop = () => { if (state.rafId) { cancelAnimationFrame(state.rafId); state.rafId = 0; } };

    host.addEventListener('pointermove', (e) => {
      if (!env.finePointer || env.reducedMotion || !state.visible) return;
      const rect = host.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      state.mouseTargetX = clamp((e.clientX - rect.left) / rect.width, 0, 1);
      state.mouseTargetY = clamp(1 - (e.clientY - rect.top) / rect.height, 0, 1);
    }, { passive: true });

    canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); state.contextLost = true; stop(); activateFallback(); }, false);

    new IntersectionObserver((entries) => {
      state.visible = entries[0] ? entries[0].isIntersecting : false;
      if (state.visible) start(); else stop();
    }, { rootMargin: '120px 0px' }).observe(canvas);

    new ResizeObserver(resize).observe(canvas);
    resize();
    if (env.reducedMotion) renderSingleFrame(); else start();

    return {
      onThemeChange(isNoir) {
        state.themeTarget = isNoir ? 1.0 : 0.0;
        if (state.visible) start(); else state.themeVal = state.themeTarget;
      },
      onVisibilityChange() {
        if (env.tabHidden) stop(); else if (state.visible && !env.reducedMotion) start();
      }
    };
  }

  /* =========================================================================
   * MODULE B — SkinSection3D (anatomical 3D skin block: epidermis, dermis,
   *            fat, follicles, vessels) + device effects for ENIGMA / Morpheus / LASTIK
   * ========================================================================= */
  function createClinicalDepth3D(canvas) {
    if (!canvas) return null;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return null;

    const mulberry32 = (seed) => {
      let a = seed >>> 0;
      return () => {
        a |= 0; a = (a + 0x6d2b79f5) | 0;
        let t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
      };
    };
    const rand = mulberry32(20261211);

    /* ---------- World geometry (y grows downward) ---------- */
    const W = 1.7, D = 1.05, yTop = -1.0, yBot = 1.12;
    const epiB = (u) => -0.80 + 0.034 * Math.sin(u * 9.2) + 0.016 * Math.sin(u * 23.0 + 1.3);
    const derB = (u) => 0.32 + 0.05 * Math.sin(u * 2.6 + 0.6) + 0.022 * Math.sin(u * 7.3);
    const FRONT = { u0: -W, u1: W, pt: (u, y) => [u, y, -D] };
    const RIGHT = { u0: W, u1: W + 2 * D, pt: (u, y) => [W, y, -D + (u - W)] };
    const F = (u, y) => FRONT.pt(u, y);

    const makeLobules = (face) => {
      const arr = [];
      for (let row = 0; row < 3; row++) {
        let u = face.u0 + 0.02 + rand() * 0.08;
        while (u < face.u1) {
          const r = 0.085 + rand() * 0.065;
          const y = derB(u + r) + 0.07 + r * 0.6 + row * 0.25 + (rand() - 0.5) * 0.05;
          if (y - r < yBot) arr.push({ u: u + r, y, r });
          u += r * 2 + 0.015 + rand() * 0.04;
        }
      }
      return arr;
    };
    const LOB_FRONT = makeLobules(FRONT);
    const LOB_RIGHT = makeLobules(RIGHT);

    const FOLL = [
      { u: -1.24, tilt: 0.16, yb: 0.17 },
      { u: -0.54, tilt: 0.12, yb: 0.24 },
      { u: 0.06,  tilt: 0.15, yb: 0.13 },
      { u: 0.64,  tilt: 0.11, yb: 0.22 },
      { u: 1.30,  tilt: 0.14, yb: 0.16 }
    ];
    const IN_BEAM = (u) => Math.abs(u) <= 0.72;

    const PORES = [];
    for (let i = 0; i < 90; i++) PORES.push({ x: (rand() * 2 - 1) * (W - 0.06), z: -D + 0.05 + rand() * (2 * D - 0.1) });
    const RELIEF = [];
    for (let i = 0; i < 26; i++) {
      const x = (rand() * 2 - 1) * (W - 0.2), z = -D + 0.15 + rand() * (2 * D - 0.3), a = rand() * Math.PI;
      RELIEF.push({ x, z, dx: Math.cos(a) * 0.16, dz: Math.sin(a) * 0.12 });
    }
    const HAIRS = [];
    for (let i = 0; i < 34; i++) {
      HAIRS.push({
        x: (rand() * 2 - 1) * (W - 0.12), z: -D + 0.1 + rand() * (2 * D - 0.2),
        dx: 0.10 + rand() * 0.12, dy: -(0.24 + rand() * 0.14), dz: (rand() - 0.5) * 0.08
      });
    }
    const PIG = [];
    for (let i = 0; i < 38; i++) {
      const a = rand() * Math.PI * 2, rr = Math.sqrt(rand());
      const frags = [];
      for (let k = 0; k < 3; k++) { const fa = rand() * Math.PI * 2; frags.push({ dx: Math.cos(fa), dy: Math.sin(fa) * 0.7 }); }
      PIG.push({ u: Math.cos(a) * rr * 0.56, y: -0.44 + Math.sin(a) * rr * 0.16, s: 0.026 + rand() * 0.026, frags });
    }
    const TATTOO = [];
    for (let i = 0; i < 14; i++) TATTOO.push(0.78 + rand() * 0.34);

    const state = {
      width: 0, height: 0, dpr: 1, visible: false, rafId: 0, lastTs: 0,
      time: 0.4, mode: 0, prevMode: 0, transition: 1, collagen: 0,
      rotX: 0.38, rotY: -0.46, targetRotX: 0.38, targetRotY: -0.46,
      velX: 0, velY: 0, dragging: false, lastPtrX: 0, lastPtrY: 0, lastInteractTs: -9999
    };
    const view = { cx: 0, cy: 0, fov: 1, camZ: 7.2, unit: 1, narrow: false };

    const project = (x, y, z) => {
      const cyR = Math.cos(state.rotY), syR = Math.sin(state.rotY);
      const cxR = Math.cos(state.rotX), sxR = Math.sin(state.rotX);
      const x1 = x * cyR - z * syR;
      const z1 = x * syR + z * cyR;
      const y2 = y * cxR - z1 * sxR;
      const z2 = y * sxR + z1 * cxR;
      const s = view.fov / Math.max(0.6, view.camZ + z2);
      return { x: view.cx + x1 * s, y: view.cy + y2 * s, s };
    };
    const P = (a) => project(a[0], a[1], a[2]);

    const trace = (pts, close) => {
      ctx.beginPath();
      ctx.moveTo(pts[0].x, pts[0].y);
      for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
      if (close) ctx.closePath();
    };
    const strokePts = (pts, style, w) => { trace(pts, false); ctx.strokeStyle = style; ctx.lineWidth = w; ctx.stroke(); };
    const curve = (face, fn, N, u0, u1) => {
      const a = u0 === undefined ? face.u0 : u0, b = u1 === undefined ? face.u1 : u1, n = N || 44, pts = [];
      for (let i = 0; i <= n; i++) { const u = lerp(a, b, i / n); pts.push(P(face.pt(u, fn(u)))); }
      return pts;
    };
    const band = (face, topFn, botFn, u0, u1, N) => {
      const a = u0 === undefined ? face.u0 : u0, b = u1 === undefined ? face.u1 : u1, n = N || 44, pts = [];
      for (let i = 0; i <= n; i++) { const u = lerp(a, b, i / n); pts.push(P(face.pt(u, topFn(u)))); }
      for (let i = n; i >= 0; i--) { const u = lerp(a, b, i / n); pts.push(P(face.pt(u, botFn(u)))); }
      return pts;
    };
    const vGrad = (face, y0, y1, stops) => {
      const um = (face.u0 + face.u1) / 2, A = P(face.pt(um, y0)), B = P(face.pt(um, y1));
      const g = ctx.createLinearGradient(A.x, A.y, B.x, B.y);
      stops.forEach((s) => g.addColorStop(s[0], s[1]));
      return g;
    };
    const boxFaces = (x0, x1, y0, y1, z0, z1) => ({
      top: [P([x0, y0, z0]), P([x1, y0, z0]), P([x1, y0, z1]), P([x0, y0, z1])],
      front: [P([x0, y0, z0]), P([x1, y0, z0]), P([x1, y1, z0]), P([x0, y1, z0])],
      side: [P([x1, y0, z0]), P([x1, y0, z1]), P([x1, y1, z1]), P([x1, y1, z0])]
    });
    const drawBox = (b, fills, stroke, lw) => {
      ['top', 'front', 'side'].forEach((k) => {
        trace(b[k], true);
        ctx.fillStyle = fills[k]; ctx.fill();
        if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw || 1; ctx.stroke(); }
      });
    };
    const glow = (x, y, r, c0, c1) => {
      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, c0); g.addColorStop(1, c1);
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    };

    /* ---------- Skin block ---------- */
    const drawTop = (hairVisFn) => {
      const tc = [[-W, -D], [W, -D], [W, D], [-W, D]].map(([x, z]) => P([x, yTop, z]));
      trace(tc, true);
      const g = ctx.createLinearGradient(tc[0].x, tc[0].y, tc[3].x, tc[3].y);
      g.addColorStop(0, '#F2D2BB'); g.addColorStop(0.55, '#E7BCA0'); g.addColorStop(1, '#D6A486');
      ctx.fillStyle = g; ctx.fill();
      ctx.save(); trace(tc, true); ctx.clip();
      RELIEF.forEach((r) => strokePts([P([r.x, yTop, r.z]), P([r.x + r.dx, yTop, r.z + r.dz])], 'rgba(176,112,88,0.20)', 0.8));
      ctx.fillStyle = 'rgba(150,88,66,0.38)';
      PORES.forEach((p) => { const q = P([p.x, yTop, p.z]); ctx.beginPath(); ctx.arc(q.x, q.y, Math.max(0.8, view.unit * 0.011), 0, Math.PI * 2); ctx.fill(); });
      const sh = ctx.createLinearGradient(tc[0].x, tc[0].y, tc[1].x, tc[1].y);
      sh.addColorStop(0, 'rgba(255,246,236,0.22)'); sh.addColorStop(0.5, 'rgba(255,246,236,0)'); sh.addColorStop(1, 'rgba(60,30,20,0.10)');
      ctx.fillStyle = sh; ctx.fillRect(0, 0, state.width, state.height);
      ctx.restore();
      const sorted = HAIRS.slice().sort((a, b) => b.z - a.z);
      sorted.forEach((h) => {
        const vis = hairVisFn(h.x, h.z);
        if (vis < 0.04) return;
        const a = P([h.x, yTop, h.z]), b = P([h.x + h.dx * vis, yTop + h.dy * vis, h.z + h.dz * vis]);
        strokePts([a, b], 'rgba(48,32,24,0.88)', Math.max(1, view.unit * 0.012));
      });
    };

    const drawFace = (face, lobules, isSide, collagenBoost) => {
      const yT = () => yTop, yB = () => yBot;
      trace(band(face, yT, epiB), true);
      ctx.fillStyle = vGrad(face, yTop, -0.76, [[0, '#F6DAC6'], [1, '#E9B79B']]); ctx.fill();
      trace(band(face, epiB, derB), true);
      ctx.fillStyle = vGrad(face, -0.82, 0.34, [[0, '#EFAA9C'], [0.6, '#E3958A'], [1, '#D7867A']]); ctx.fill();
      trace(band(face, derB, yB), true);
      ctx.fillStyle = vGrad(face, 0.3, yBot, [[0, '#F1D392'], [1, '#D9B163']]); ctx.fill();

      ctx.save();
      trace(band(face, yT, yB, undefined, undefined, 8), true); ctx.clip();
      strokePts(curve(face, () => yTop + 0.012), 'rgba(255,242,232,0.6)', 1);
      strokePts(curve(face, (u) => yTop + 0.05 + (epiB(u) + 0.80) * 0.25), 'rgba(196,128,104,0.26)', 0.8);
      strokePts(curve(face, (u) => yTop + 0.10 + (epiB(u) + 0.80) * 0.55), 'rgba(196,128,104,0.22)', 0.8);
      const fw = Math.max(0.7, view.unit * 0.011);
      for (let k = 0; k < 7; k++) {
        const fn = (u) => lerp(epiB(u) + 0.12, derB(u) - 0.18, k / 6) + 0.028 * Math.sin(u * 5.6 + k * 1.7);
        strokePts(curve(face, fn, 60), 'rgba(255,228,218,0.32)', fw);
      }
      if (collagenBoost > 0.01 && !isSide) {
        for (let k = 0; k < 11; k++) {
          const fn = (u) => lerp(epiB(u) + 0.10, derB(u) - 0.16, k / 10) + 0.022 * Math.sin(u * 7.4 + k * 2.3);
          strokePts(curve(face, fn, 40, -0.7, 0.7), `rgba(255,240,214,${(0.62 * collagenBoost).toFixed(3)})`, fw * 1.6);
        }
      }
      for (let u = face.u0 + 0.17; u < face.u1 - 0.08; u += 0.34) {
        const yb = epiB(u);
        strokePts([P(face.pt(u - 0.036, yb + 0.15)), P(face.pt(u - 0.03, yb + 0.035)), P(face.pt(u, yb)), P(face.pt(u + 0.03, yb + 0.035)), P(face.pt(u + 0.036, yb + 0.15))],
          'rgba(184,48,56,0.66)', Math.max(1, view.unit * 0.012));
      }
      strokePts(curve(face, (u) => derB(u) - 0.07 + 0.02 * Math.sin(u * 3.1), 50), 'rgba(166,36,46,0.78)', Math.max(1.6, view.unit * 0.032));
      strokePts(curve(face, (u) => derB(u) - 0.13 + 0.02 * Math.sin(u * 2.4 + 1), 50), 'rgba(70,90,150,0.6)', Math.max(1.3, view.unit * 0.024));
      lobules.forEach((lb) => {
        const pts = [];
        for (let a = 0; a < 12; a++) { const t = (a / 12) * Math.PI * 2; pts.push(P(face.pt(lb.u + Math.cos(t) * lb.r, lb.y + Math.sin(t) * lb.r * 0.86))); }
        trace(pts, true);
        ctx.fillStyle = 'rgba(251,229,164,0.92)'; ctx.fill();
        ctx.strokeStyle = 'rgba(172,120,50,0.55)'; ctx.lineWidth = 0.9; ctx.stroke();
      });
      ctx.restore();
      strokePts(curve(face, epiB, 60), 'rgba(160,80,68,0.6)', 1);
      strokePts(curve(face, derB, 60), 'rgba(168,116,56,0.5)', 1);
      if (isSide) { trace(band(face, yT, yB, undefined, undefined, 8), true); ctx.fillStyle = 'rgba(30,14,10,0.26)'; ctx.fill(); }
    };

    const drawFollicles = (heatFn, deadFn) => {
      FOLL.forEach((f, i) => {
        const heat = heatFn(f, i), dead = deadFn(f, i);
        const bu = f.u + f.tilt;
        const sheath = [P(F(f.u - 0.042, yTop)), P(F(f.u + 0.042, yTop)), P(F(bu + 0.062, f.yb - 0.04)), P(F(bu - 0.062, f.yb - 0.04))];
        trace(sheath, true);
        ctx.fillStyle = 'rgba(246,210,184,0.94)'; ctx.fill();
        ctx.strokeStyle = 'rgba(148,84,62,0.55)'; ctx.lineWidth = 0.9; ctx.stroke();
        const sgy = yTop + (f.yb - yTop) * 0.32;
        const sg = P(F(f.u + f.tilt * 0.32 + 0.085, sgy));
        ctx.beginPath(); ctx.ellipse(sg.x, sg.y, view.unit * 0.05, view.unit * 0.036, 0, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(252,236,178,0.96)'; ctx.fill(); ctx.strokeStyle = 'rgba(172,128,58,0.6)'; ctx.stroke();

        const cr = Math.round(lerp(58, 150, dead)), cg = Math.round(lerp(38, 126, dead)), cb = Math.round(lerp(28, 112, dead));
        const shaftW = Math.max(1.2, view.unit * 0.02);
        strokePts([P(F(bu, f.yb - 0.03)), P(F(f.u, yTop))], `rgb(${cr},${cg},${cb})`, shaftW);
        const vis = 1 - dead * 0.94;
        if (vis > 0.04) {
          const dx = -f.tilt * 2.4, dy = -(f.yb - yTop), len = Math.hypot(dx, dy);
          const L = 0.46 * vis;
          strokePts([P(F(f.u, yTop)), P(F(f.u + (dx / len) * L, yTop + (dy / len) * L))], `rgba(${cr},${cg},${cb},0.95)`, shaftW);
        }
        const b = P(F(bu, f.yb));
        if (heat > 0.02) {
          ctx.save(); ctx.globalCompositeOperation = 'lighter';
          glow(b.x, b.y, view.unit * (0.16 + 0.12 * heat), `rgba(255,150,70,${(0.85 * heat).toFixed(3)})`, 'rgba(255,120,60,0)');
          ctx.restore();
        }
        const br = Math.round(lerp(lerp(74, 255, heat), 150, dead)), bg = Math.round(lerp(lerp(43, 150, heat), 128, dead)), bb = Math.round(lerp(lerp(30, 70, heat), 116, dead));
        ctx.beginPath(); ctx.ellipse(b.x, b.y, view.unit * 0.078, view.unit * 0.066, 0, 0, Math.PI * 2);
        ctx.fillStyle = `rgb(${br},${bg},${bb})`; ctx.fill();
        ctx.beginPath(); ctx.ellipse(b.x, b.y + view.unit * 0.04, view.unit * 0.03, view.unit * 0.026, 0, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(236,150,138,0.95)'; ctx.fill();
      });
    };

    const drawEdges = () => {
      const c = 'rgba(255,238,224,0.45)';
      strokePts([P([-W, yTop, -D]), P([W, yTop, -D]), P([W, yTop, D])], c, 1.1);
      strokePts([P([W, yTop, -D]), P([W, yBot, -D])], 'rgba(255,238,224,0.28)', 1);
    };

    /* ---------- Device effects ---------- */
    const enigmaPhase = (t) => {
      const p = (t / 3.4) % 1;
      const pulse = p < 0.28 ? Math.sin((p / 0.28) * Math.PI) : 0;
      const heat = clamp(p < 0.06 ? p / 0.06 : 1 - (p - 0.06) / 0.5, 0, 1);
      let dead = clamp((p - 0.12) / 0.3, 0, 1);
      if (p > 0.82) dead = 1 - (p - 0.82) / 0.18;
      return { p, pulse, heat, dead };
    };
    const morphPhase = (t) => {
      const p = (t / 3.8) % 1;
      let pen = 0;
      if (p < 0.22) pen = easeInOutSine(p / 0.22);
      else if (p < 0.62) pen = 1;
      else if (p < 0.82) pen = 1 - easeInOutSine((p - 0.62) / 0.2);
      const rf = p >= 0.24 && p < 0.6 ? Math.sin(((p - 0.24) / 0.36) * Math.PI) : 0;
      return { p, pen, rf };
    };
    const lastikPhase = (t) => {
      const p = (t / 3.2) % 1;
      const flash = p < 0.08 ? Math.sin((p / 0.08) * Math.PI) : 0;
      let disperse = 0, alpha = 1;
      if (p < 0.85) { disperse = easeOutCubic(clamp((p - 0.04) / 0.5, 0, 1)); alpha = p < 0.55 ? 1 : 1 - (p - 0.55) / 0.3; }
      else { disperse = 0; alpha = (p - 0.85) / 0.15; }
      return { p, flash, disperse, alpha };
    };

    const frontClip = (fn) => {
      ctx.save();
      trace(band(FRONT, () => yTop, () => yBot, undefined, undefined, 8), true); ctx.clip();
      fn();
      ctx.restore();
    };

    const drawEnigmaUnder = (w, ph) => {
      frontClip(() => {
        ctx.globalAlpha = w;
        trace(band(FRONT, () => yTop, epiB, -0.64, 0.64, 20), true);
        ctx.fillStyle = `rgba(150,206,255,${(0.26 + 0.06 * Math.sin(state.time * 2)).toFixed(3)})`; ctx.fill();
        const beamA = 0.16 + 0.56 * ph.pulse;
        ctx.globalCompositeOperation = 'lighter';
        trace(band(FRONT, () => yTop, () => 0.34, -0.58, 0.58, 12), true);
        ctx.fillStyle = vGrad(FRONT, yTop, 0.34, [[0, `rgba(255,132,84,${beamA.toFixed(3)})`], [0.7, `rgba(255,108,68,${(beamA * 0.48).toFixed(3)})`], [1, 'rgba(255,90,60,0)']]);
        ctx.fill();
      });
      ctx.save(); ctx.globalAlpha = w;
      const fp = [P([-0.64, yTop, -D]), P([0.64, yTop, -D]), P([0.64, yTop, -D + 0.76]), P([-0.64, yTop, -D + 0.76])];
      trace(fp, true); ctx.fillStyle = 'rgba(150,206,255,0.24)'; ctx.fill();
      ctx.restore();
    };
    const drawEnigmaDevice = (w, ph) => {
      ctx.save(); ctx.globalAlpha = w;
      const lift = 0.02;
      const win = boxFaces(-0.64, 0.64, yTop - lift - 0.14, yTop - lift, -D - 0.02, -D + 0.76);
      if (ph.pulse > 0.01) {
        ctx.save(); ctx.globalCompositeOperation = 'lighter';
        const c = P([0, yTop - lift - 0.07, -D + 0.37]);
        glow(c.x, c.y, view.unit * 0.9, `rgba(255,140,90,${(0.42 * ph.pulse).toFixed(3)})`, 'rgba(255,140,90,0)');
        ctx.restore();
      }
      drawBox(win, { top: 'rgba(170,215,250,0.45)', front: 'rgba(150,200,240,0.38)', side: 'rgba(120,175,220,0.40)' }, 'rgba(215,236,255,0.9)', 1);
      const body = boxFaces(-0.56, 0.56, yTop - lift - 0.66, yTop - lift - 0.14, -D + 0.04, -D + 0.70);
      drawBox(body, { top: '#3C3F48', front: '#25272E', side: '#1A1C22' }, 'rgba(212,186,142,0.55)', 1);
      strokePts([P([-0.56, yTop - lift - 0.34, -D + 0.04]), P([0.56, yTop - lift - 0.34, -D + 0.04])], 'rgba(212,186,142,0.85)', 1.4);
      ctx.restore();
    };

    const drawMorphUnder = (w, ph) => {
      if (state.collagen > 0.01 || ph.rf > 0.01) {
        frontClip(() => {
          ctx.globalAlpha = w;
          if (ph.rf > 0.01) {
            ctx.globalCompositeOperation = 'lighter';
            for (let i = 0; i < 5; i++) {
              const x = -0.48 + i * 0.24;
              const tip = P(F(x, -0.18)), top = P(F(x, -0.72));
              ctx.beginPath();
              ctx.ellipse((tip.x + top.x) / 2, (tip.y + top.y) / 2 + view.unit * 0.06, view.unit * 0.09, Math.abs(tip.y - top.y) * 0.62, 0, 0, Math.PI * 2);
              ctx.fillStyle = `rgba(255,170,90,${(0.22 * ph.rf).toFixed(3)})`; ctx.fill();
            }
          }
        });
      }
    };
    const drawMorphDevice = (w, ph) => {
      ctx.save(); ctx.globalAlpha = w;
      const plateB = yTop - 0.05 - (1 - ph.pen) * 0.24;
      const tipY = plateB + 0.88;
      const nw = Math.max(1.3, view.unit * 0.016);
      const rows = [-D + 0.66, -D + 0.44, -D + 0.22];
      rows.forEach((z) => {
        for (let i = 0; i < 5; i++) {
          const x = -0.48 + i * 0.24;
          if (plateB < yTop) strokePts([P([x, plateB, z]), P([x, Math.min(yTop, tipY), z])], 'rgba(226,196,130,0.85)', nw);
        }
      });
      for (let i = 0; i < 5; i++) {
        const x = -0.48 + i * 0.24;
        const a = P(F(x, plateB)), b = P(F(x, tipY));
        const g = ctx.createLinearGradient(a.x, a.y, b.x, b.y);
        g.addColorStop(0, 'rgba(214,180,112,0.9)'); g.addColorStop(1, 'rgba(255,238,196,1)');
        strokePts([a, b], g, nw);
        if (ph.rf > 0.01) {
          ctx.save(); ctx.globalCompositeOperation = 'lighter';
          glow(b.x, b.y, view.unit * (0.12 + 0.08 * ph.rf), `rgba(255,190,110,${(0.9 * ph.rf).toFixed(3)})`, 'rgba(255,160,80,0)');
          ctx.restore();
        }
      }
      const plate = boxFaces(-0.6, 0.6, plateB - 0.08, plateB, -D - 0.02, -D + 0.72);
      drawBox(plate, { top: '#E6CB92', front: '#C8A66A', side: '#A5864D' }, 'rgba(255,240,206,0.7)', 1);
      const body = boxFaces(-0.48, 0.48, plateB - 0.58, plateB - 0.08, -D + 0.06, -D + 0.64);
      drawBox(body, { top: '#3C3F48', front: '#25272E', side: '#1A1C22' }, 'rgba(212,186,142,0.55)', 1);
      ctx.restore();
    };

    const drawLastikUnder = (w, ph) => {
      ctx.save(); ctx.globalAlpha = w;
      const pts = TATTOO.map((r, i) => { const a = (i / TATTOO.length) * Math.PI * 2; return P([Math.cos(a) * 0.46 * r, yTop, -D + 0.38 + Math.sin(a) * 0.26 * r]); });
      trace(pts, true);
      ctx.fillStyle = `rgba(30,38,62,${(0.62 * (1 - 0.5 * ph.disperse) * (0.4 + 0.6 * Math.max(ph.alpha, ph.p < 0.85 ? 1 : 0))).toFixed(3)})`;
      ctx.fill();
      ctx.restore();
      frontClip(() => {
        ctx.globalAlpha = w * clamp(ph.alpha, 0, 1);
        ctx.fillStyle = '#1B2233';
        PIG.forEach((pg) => {
          if (ph.disperse < 0.02) {
            const c = P(F(pg.u, pg.y));
            ctx.beginPath(); ctx.arc(c.x, c.y, Math.max(1.2, pg.s * view.unit), 0, Math.PI * 2); ctx.fill();
          } else {
            pg.frags.forEach((fr) => {
              const c = P(F(pg.u + fr.dx * ph.disperse * 0.2, pg.y + fr.dy * ph.disperse * 0.16));
              ctx.beginPath(); ctx.arc(c.x, c.y, Math.max(0.8, pg.s * 0.46 * view.unit), 0, Math.PI * 2); ctx.fill();
            });
          }
        });
      });
    };
    const drawLastikDevice = (w, ph) => {
      ctx.save(); ctx.globalAlpha = w;
      const tip = P([0, yTop - 0.3, -D + 0.18]), top = P([0, yTop - 1.02, -D + 0.18]);
      const hit = P(F(0, -0.44));
      const aim = P([0, yTop, -D + 0.02]);
      glow(aim.x, aim.y, view.unit * 0.07, 'rgba(255,90,90,0.75)', 'rgba(255,90,90,0)');
      if (ph.flash > 0.01) {
        ctx.save(); ctx.globalCompositeOperation = 'lighter';
        strokePts([tip, hit], `rgba(255,236,200,${(0.35 * ph.flash).toFixed(3)})`, 9 * ph.flash + 2);
        strokePts([tip, hit], `rgba(255,255,250,${(0.95 * ph.flash).toFixed(3)})`, 2.2 * ph.flash + 0.8);
        glow(hit.x, hit.y, view.unit * 0.55 * ph.flash + 4, `rgba(255,248,230,${(0.9 * ph.flash).toFixed(3)})`, 'rgba(230,200,150,0)');
        ctx.restore();
      }
      const g = ctx.createLinearGradient(top.x - 10, 0, top.x + 10, 0);
      g.addColorStop(0, '#1A1C22'); g.addColorStop(0.45, '#4A4D57'); g.addColorStop(1, '#1A1C22');
      ctx.beginPath();
      const wTop = view.unit * 0.13, wTip = view.unit * 0.07;
      ctx.moveTo(top.x - wTop, top.y); ctx.lineTo(top.x + wTop, top.y); ctx.lineTo(tip.x + wTip, tip.y); ctx.lineTo(tip.x - wTip, tip.y); ctx.closePath();
      ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = 'rgba(212,186,142,0.5)'; ctx.lineWidth = 1; ctx.stroke();
      ctx.beginPath(); ctx.ellipse(tip.x, tip.y, wTip, wTip * 0.32, 0, 0, Math.PI * 2);
      ctx.fillStyle = '#D4BA8E'; ctx.fill();
      ctx.restore();
    };

    /* ---------- Labels ---------- */
    const LABELS_WIDE = ['ЭПИДЕРМИС · 0.1 ММ', 'ДЕРМА · 1.8 ММ', 'ЛУКОВИЦА · 3.5 ММ', 'ПОДКОЖНЫЙ ЖИР'];
    const LABELS_NARROW = ['ЭПИДЕРМИС', 'ДЕРМА', 'ЛУКОВИЦА', 'ЖИР'];
    const CALLOUTS = [
      ['808 НМ НАГРЕВАЕТ ЛУКОВИЦУ', 'САПФИР −10 °C БЕРЕЖЁТ КОЖУ'],
      ['МИКРОИГЛЫ + RF В ДЕРМЕ', 'НАГРЕВ ЗАПУСКАЕТ КОЛЛАГЕН'],
      ['МОНОИМПУЛЬС ДРОБИТ ПИГМЕНТ', 'ЧАСТИЦЫ ВЫВОДИТ ЛИМФА']
    ];
    const drawLabels = () => {
      const names = view.narrow ? LABELS_NARROW : LABELS_WIDE;
      const anchors = [
        P(F(-W + 0.05, (yTop + epiB(-W + 0.05)) / 2)),
        P(F(-W + 0.05, -0.32)),
        P(F(FOLL[0].u + FOLL[0].tilt - 0.08, FOLL[0].yb)),
        P(F(-W + 0.05, 0.76))
      ];
      ctx.save();
      ctx.font = (view.narrow ? '500 8.5px' : '500 9.5px') + ' "IBM Plex Mono", ui-monospace, monospace';
      ctx.textBaseline = 'middle';
      const items = names.map((n, i) => ({ n, a: anchors[i], y: anchors[i].y })).sort((a, b) => a.y - b.y);
      for (let i = 1; i < items.length; i++) if (items[i].y - items[i - 1].y < 16) items[i].y = items[i - 1].y + 16;
      items.forEach((it) => {
        const tx = 14, tw = ctx.measureText(it.n).width;
        ctx.fillStyle = 'rgba(236,220,192,0.9)';
        ctx.fillText(it.n, tx, it.y);
        const lx = tx + tw + 6;
        if (it.a.x > lx + 6) {
          ctx.beginPath(); ctx.moveTo(lx, it.y); ctx.lineTo(it.a.x - 3, it.a.y);
          ctx.strokeStyle = 'rgba(212,186,142,0.5)'; ctx.lineWidth = 0.8; ctx.stroke();
          ctx.beginPath(); ctx.arc(it.a.x, it.a.y, 2, 0, Math.PI * 2); ctx.fillStyle = '#E6CFA2'; ctx.fill();
        }
      });
      if (!view.narrow) {
        ctx.textAlign = 'right';
        ctx.font = '500 9.5px "IBM Plex Mono", ui-monospace, monospace';
        const c = CALLOUTS[state.mode];
        ctx.fillStyle = 'rgba(236,220,192,0.94)'; ctx.fillText(c[0], state.width - 14, 20);
        ctx.fillStyle = 'rgba(212,186,142,0.78)'; ctx.fillText(c[1], state.width - 14, 36);
      }
      ctx.restore();
    };

    /* ---------- Frame ---------- */
    const fit = () => {
      const saveX = state.rotX, saveY = state.rotY;
      state.rotX = 0.38; state.rotY = -0.46;
      view.fov = 1; view.cx = 0; view.cy = 0;
      const pts = [];
      [-W, W].forEach((x) => [yTop - 1.02, yBot].forEach((y) => [-D, D].forEach((z) => pts.push(P([x, y, z])))));
      let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
      pts.forEach((p) => { minX = Math.min(minX, p.x); maxX = Math.max(maxX, p.x); minY = Math.min(minY, p.y); maxY = Math.max(maxY, p.y); });
      view.narrow = state.width < 460;
      const availW = state.width * (view.narrow ? 0.68 : 0.65);
      const availH = state.height * 0.84;
      view.fov = Math.min(availW / (maxX - minX), availH / (maxY - minY));
      view.cx = state.width * (view.narrow ? 0.61 : 0.63) - ((minX + maxX) / 2) * view.fov;
      view.cy = state.height * 0.49 - ((minY + maxY) / 2) * view.fov;
      view.unit = view.fov / view.camZ;
      state.rotX = saveX; state.rotY = saveY;
    };

    const renderFrame = () => {
      if (!state.width || !state.height) return;
      ctx.setTransform(state.dpr, 0, 0, state.dpr, 0, 0);
      ctx.clearRect(0, 0, state.width, state.height);
      const bgC = P([0, 0, 0]);
      glow(bgC.x, bgC.y, Math.max(state.width, state.height) * 0.62, 'rgba(212,186,142,0.10)', 'rgba(8,9,12,0)');
      const sh = P([0, yBot + 0.04, 0]);
      ctx.save(); ctx.beginPath(); ctx.ellipse(sh.x, sh.y, view.unit * 2.6, view.unit * 0.42, 0, 0, Math.PI * 2);
      const sg = ctx.createRadialGradient(sh.x, sh.y, 0, sh.x, sh.y, view.unit * 2.6);
      sg.addColorStop(0, 'rgba(0,0,0,0.55)'); sg.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = sg; ctx.fill(); ctx.restore();

      const blend = easeOutCubic(state.transition);
      const wts = [0, 0, 0];
      wts[state.mode] += blend;
      if (state.transition < 1 && state.prevMode !== state.mode) wts[state.prevMode] += 1 - blend;
      const t = state.time;
      const eP = enigmaPhase(t), mP = morphPhase(t), lP = lastikPhase(t);

      const inFoot = (x, z) => Math.abs(x) <= 0.64 && z <= -D + 0.76;
      const hairVis = (x, z) => (inFoot(x, z) ? 1 - eP.dead * 0.94 * wts[0] : 1);

      drawTop(hairVis);
      drawFace(FRONT, LOB_FRONT, false, state.collagen * Math.max(wts[1], 0.0));
      drawFace(RIGHT, LOB_RIGHT, true, 0);
      if (wts[0] > 0.01) drawEnigmaUnder(wts[0], eP);
      if (wts[1] > 0.01) drawMorphUnder(wts[1], mP);
      if (wts[2] > 0.01) drawLastikUnder(wts[2], lP);
      drawFollicles(
        (f) => (IN_BEAM(f.u) ? eP.heat * wts[0] : 0),
        (f) => (IN_BEAM(f.u) ? eP.dead * wts[0] : 0)
      );
      drawEdges();
      if (wts[0] > 0.01) drawEnigmaDevice(wts[0], eP);
      if (wts[1] > 0.01) drawMorphDevice(wts[1], mP);
      if (wts[2] > 0.01) drawLastikDevice(wts[2], lP);
      drawLabels();
    };

    const tick = (ts) => {
      state.rafId = 0;
      if (!state.visible || env.tabHidden) return;
      const dt = state.lastTs ? Math.min((ts - state.lastTs) / 1000, 0.05) : 0.016;
      state.lastTs = ts;
      if (!env.reducedMotion) state.time += dt;
      const idle = ts - state.lastInteractTs > 2600;
      if (!state.dragging) {
        if (idle && !env.reducedMotion) {
          state.targetRotY = -0.46 + 0.17 * Math.sin(state.time * 0.33);
          state.targetRotX = 0.38 + 0.05 * Math.sin(state.time * 0.27 + 1);
        } else {
          state.targetRotY = clamp(state.targetRotY + state.velY, -0.92, -0.08);
          state.targetRotX = clamp(state.targetRotX + state.velX, 0.14, 0.74);
          state.velX *= 0.9; state.velY *= 0.9;
        }
      }
      const ol = 1 - Math.exp(-dt * 7);
      state.rotX = lerp(state.rotX, state.targetRotX, ol);
      state.rotY = lerp(state.rotY, state.targetRotY, ol);
      if (state.transition < 1) state.transition = Math.min(1, state.transition + dt / 0.45);
      const rf = state.mode === 1 ? morphPhase(state.time).rf : 0;
      state.collagen = state.mode === 1 ? Math.min(1, state.collagen + dt * rf * 0.45) : Math.max(0, state.collagen - dt * 0.6);
      renderFrame();
      if (env.reducedMotion && state.transition >= 1 && !state.dragging) return;
      state.rafId = requestAnimationFrame(tick);
    };

    const start = () => {
      if (state.rafId || !state.visible || env.tabHidden) return;
      state.lastTs = 0; state.rafId = requestAnimationFrame(tick);
    };
    const stop = () => { if (state.rafId) { cancelAnimationFrame(state.rafId); state.rafId = 0; } };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      state.dpr = Math.min(global.devicePixelRatio || 1, 2);
      state.width = rect.width; state.height = rect.height;
      canvas.width = Math.round(rect.width * state.dpr);
      canvas.height = Math.round(rect.height * state.dpr);
      fit();
      renderFrame();
    };

    canvas.addEventListener('pointerdown', (e) => {
      state.dragging = true; state.lastPtrX = e.clientX; state.lastPtrY = e.clientY;
      state.velX = 0; state.velY = 0; state.lastInteractTs = performance.now();
      canvas.classList.add('is-dragging');
      if (canvas.setPointerCapture) { try { canvas.setPointerCapture(e.pointerId); } catch (_) {} }
      start();
    });
    canvas.addEventListener('pointermove', (e) => {
      if (!state.dragging) return;
      const dx = e.clientX - state.lastPtrX, dy = e.clientY - state.lastPtrY;
      state.lastPtrX = e.clientX; state.lastPtrY = e.clientY;
      state.velY = -dx * 0.005; state.velX = dy * 0.004;
      state.targetRotY = clamp(state.targetRotY + state.velY, -0.92, -0.08);
      state.targetRotX = clamp(state.targetRotX + state.velX, 0.14, 0.74);
      state.lastInteractTs = performance.now();
    });
    const endDrag = (e) => {
      if (!state.dragging) return;
      state.dragging = false; state.lastInteractTs = performance.now();
      canvas.classList.remove('is-dragging');
      if (canvas.releasePointerCapture) { try { canvas.releasePointerCapture(e.pointerId); } catch (_) {} }
    };
    canvas.addEventListener('pointerup', endDrag);
    canvas.addEventListener('pointercancel', endDrag);

    new IntersectionObserver((entries) => {
      state.visible = entries[0] ? entries[0].isIntersecting : false;
      if (state.visible) { resize(); if (env.reducedMotion) renderFrame(); else start(); } else stop();
    }, { rootMargin: '120px 0px' }).observe(canvas);
    new ResizeObserver(resize).observe(canvas);
    resize();

    return {
      setMode(idx) {
        const next = clamp(parseInt(idx, 10) || 0, 0, 2);
        if (next !== state.mode) {
          state.prevMode = state.mode;
          state.mode = next;
          state.transition = 0;
          state.time = next === 0 ? 0.42 : next === 1 ? 1.45 : 0.12;
          if (env.reducedMotion) state.transition = 1;
        }
        if (state.visible) start(); else renderFrame();
      },
      onVisibilityChange() { if (env.tabHidden) stop(); else if (state.visible && !env.reducedMotion) start(); }
    };
  }

  /* =========================================================================
   * MODULE C — StudioMotion (Magnetic Nav Pill, Morphing Header, Magnetic CTAs,
   *            Specular Sheen, Hero 3D Depth Stage, Scroll-Lit Manifesto, QR SVG)
   * ========================================================================= */
  function buildSvgQr(seedStr) {
    // Deterministic crisp 21x21 QR-style matrix SVG for live certificate back preview
    let h = 2166136261;
    for (let i = 0; i < seedStr.length; i++) {
      h ^= seedStr.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    const nextBit = () => { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; return (h >>> 0) & 1; };
    const N = 21;
    const isFinder = (r, c) =>
      (r < 7 && c < 7) || (r < 7 && c >= N - 7) || (r >= N - 7 && c < 7);
    const finderVal = (r, c) => {
      const lr = r >= N - 7 ? r - (N - 7) : r;
      const lc = c >= N - 7 ? c - (N - 7) : c;
      if (lr === 0 || lr === 6 || lc === 0 || lc === 6) return 1;
      if (lr >= 2 && lr <= 4 && lc >= 2 && lc <= 4) return 1;
      return 0;
    };
    let rects = '';
    for (let r = 0; r < N; r++) {
      for (let c = 0; c < N; c++) {
        const on = isFinder(r, c) ? finderVal(r, c) : nextBit();
        if (on) rects += `<rect x="${c}" y="${r}" width="1" height="1"/>`;
      }
    }
    return rects;
  }

  function initStudioMotion() {
    // 1. Sliding Magnetic Header Pill
    const nav = document.querySelector('.hdr-nav');
    if (nav) {
      let pill = nav.querySelector('.hdr-nav-pill');
      if (!pill) {
        pill = document.createElement('span');
        pill.className = 'hdr-nav-pill';
        pill.setAttribute('aria-hidden', 'true');
        nav.prepend(pill);
      }
      const links = Array.from(nav.querySelectorAll('a, button.nav-trigger'));
      const moveTo = (el, shiftX = 0) => {
        if (!el) return;
        const nr = nav.getBoundingClientRect();
        const er = el.getBoundingClientRect();
        pill.style.width = er.width + 'px';
        pill.style.transform = `translate3d(${(er.left - nr.left + shiftX).toFixed(1)}px, -50%, 0)`;
        nav.classList.add('has-pill');
      };
      const restPill = () => {
        const active = nav.querySelector('.is-active');
        if (active) moveTo(active, 0);
        else nav.classList.remove('has-pill');
      };
      links.forEach((el) => {
        el.addEventListener('mouseenter', () => moveTo(el, 0));
        el.addEventListener('focus', () => moveTo(el, 0));
        el.addEventListener('mousemove', (e) => {
          if (env.reducedMotion || !env.finePointer) return;
          const er = el.getBoundingClientRect();
          const dx = clamp((e.clientX - (er.left + er.width / 2)) * 0.08, -4, 4);
          moveTo(el, dx);
        });
      });
      nav.addEventListener('mouseleave', restPill);
      global.addEventListener('resize', restPill);
      setTimeout(restPill, 120);
    }

    // 2. Morphing Floating Header + Top Reading Progress Hairline + Adaptive Dark Header over Obsidian Vault
    const hdr = document.getElementById('siteHeader');
    const progBar = document.querySelector('[data-scroll-progress]');
    const darkVault = document.getElementById('clinical-tech');
    if (hdr && darkVault && 'IntersectionObserver' in global) {
      new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          hdr.classList.toggle('is-over-dark', entry.isIntersecting);
        });
      }, { rootMargin: '-10px 0px -88% 0px', threshold: 0 }).observe(darkVault);
    }

    // 3. Scroll-Lit Editorial Manifesto Words
    const manifestoEl = document.querySelector('[data-scroll-lit]');
    const manifestoLine = document.getElementById('manifestoLine');
    let mWords = [];
    if (manifestoEl) {
      const wrapNodes = (node) => {
        if (node.nodeType === 3) {
          const parts = node.nodeValue.split(/(\s+)/);
          const frag = document.createDocumentFragment();
          parts.forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) frag.appendChild(document.createTextNode(part));
            else {
              const sp = document.createElement('span');
              sp.className = 'sl-word';
              sp.textContent = part;
              frag.appendChild(sp);
              mWords.push(sp);
            }
          });
          node.parentNode.replaceChild(frag, node);
        } else if (node.nodeType === 1) {
          Array.from(node.childNodes).forEach(wrapNodes);
        }
      };
      wrapNodes(manifestoEl);
    }

    // 3b. Scroll-Choreographed 3-Act Cinema Hero + 3D Portal Tilt (Desktop >1040px)
    const heroCinema = document.querySelector('.hero-cinema');
    const heroStageShell = document.querySelector('.hero-stage-shell');
    const heroActProg = document.getElementById('heroActProg');
    const heroScrollHint = document.getElementById('heroScrollHint');
    let lastHeroAct = -1;

    const syncHeroScroll = (sy) => {
      if (!heroCinema) return;
      const isDesk = global.innerWidth > 1040 && !env.reducedMotion;
      if (!isDesk) {
        heroCinema.style.setProperty('--hp', '0');
        return;
      }
      const r = heroCinema.getBoundingClientRect();
      const span = Math.max(1, heroCinema.offsetHeight - global.innerHeight);
      const p = clamp(-r.top / span, 0, 1);
      heroCinema.style.setProperty('--hp', p.toFixed(4));
      if (heroActProg) heroActProg.style.transform = `scaleX(${(0.14 + p * 0.86).toFixed(4)})`;
      if (heroScrollHint) heroScrollHint.classList.toggle('is-faded', p > 0.12);
      const act = p < 0.34 ? 0 : p < 0.68 ? 1 : 2;
      if (act !== lastHeroAct) {
        lastHeroAct = act;
        if (global.NT_SET_HERO_ACT) global.NT_SET_HERO_ACT(act);
      }
    };

    let scrollRaf = 0;
    const onScrollTick = () => {
      scrollRaf = 0;
      const sy = global.scrollY || 0;
      if (hdr) hdr.classList.toggle('is-scrolled', sy >= 36);
      if (progBar) {
        const max = Math.max(1, document.documentElement.scrollHeight - global.innerHeight);
        progBar.style.transform = `scaleX(${clamp(sy / max, 0, 1).toFixed(4)})`;
      }
      syncHeroScroll(sy);
      if (manifestoEl && mWords.length && !env.reducedMotion) {
        const r = manifestoEl.getBoundingClientRect();
        const vh = global.innerHeight || 800;
        const p = clamp((vh * 0.80 - r.top) / (vh * 0.42 + r.height), 0, 1);
        const total = mWords.length;
        for (let i = 0; i < total; i++) {
          const wp = clamp((p * (total + 3) - i) / 3.2, 0, 1);
          mWords[i].style.opacity = (0.18 + wp * 0.82).toFixed(3);
        }
        if (manifestoLine) manifestoLine.style.transform = `scaleX(${p.toFixed(4)})`;
      } else if (manifestoLine && env.reducedMotion) {
        manifestoLine.style.transform = 'scaleX(1)';
      }
    };
    const reqScroll = () => { if (!scrollRaf) scrollRaf = requestAnimationFrame(onScrollTick); };
    global.addEventListener('scroll', reqScroll, { passive: true });
    global.addEventListener('resize', reqScroll, { passive: true });
    onScrollTick();

    // Smooth 3D Cursor Tilt on Hero Stage Shell (desktop fine pointer)
    if (heroStageShell && env.finePointer && !env.reducedMotion) {
      let rx = 0, ry = 0, trx = 0, try_ = 0, hRaf = 0;
      const tiltTick = () => {
        hRaf = 0;
        rx += (trx - rx) * 0.1;
        ry += (try_ - ry) * 0.1;
        heroStageShell.style.setProperty('--tilt-x', rx.toFixed(2) + 'deg');
        heroStageShell.style.setProperty('--tilt-y', ry.toFixed(2) + 'deg');
        if (Math.abs(trx - rx) > 0.04 || Math.abs(try_ - ry) > 0.04) hRaf = requestAnimationFrame(tiltTick);
      };
      heroStageShell.addEventListener('mousemove', (e) => {
        const r = heroStageShell.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width - 0.5;
        const ny = (e.clientY - r.top) / r.height - 0.5;
        try_ = clamp(nx * 7.5, -4.5, 4.5);
        trx = clamp(-ny * 6.5, -4, 4);
        if (!hRaf) hRaf = requestAnimationFrame(tiltTick);
      }, { passive: true });
      heroStageShell.addEventListener('mouseleave', () => {
        trx = 0; try_ = 0;
        if (!hRaf) hRaf = requestAnimationFrame(tiltTick);
      });
    }

    // 4. Magnetic CTA Buttons & Specular Cursor Sheen (fine pointer only)
    if (env.finePointer && !env.reducedMotion) {
      document.querySelectorAll('[data-magnetic]').forEach((btn) => {
        const strength = parseFloat(btn.getAttribute('data-magnetic-strength')) || 0.16;
        btn.addEventListener('mousemove', (e) => {
          const r = btn.getBoundingClientRect();
          const dx = clamp((e.clientX - (r.left + r.width / 2)) * strength, -6, 6);
          const dy = clamp((e.clientY - (r.top + r.height / 2)) * strength, -5, 5);
          btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
        });
        btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });
      });

      document.querySelectorAll('[data-specular]').forEach((card) => {
        card.addEventListener('mousemove', (e) => {
          const r = card.getBoundingClientRect();
          card.style.setProperty('--mx', (((e.clientX - r.left) / r.width) * 100).toFixed(1) + '%');
          card.style.setProperty('--my', (((e.clientY - r.top) / r.height) * 100).toFixed(1) + '%');
        }, { passive: true });
      });
    }
  }

  /* =========================================================================
   * BOOT & PUBLIC API
   * ========================================================================= */
  function boot() {
    const silk = createHeroSilkGL(document.querySelector('[data-hero-silk]'));
    const clinical = createClinicalDepth3D(document.querySelector('[data-clinical-3d]'));
    initStudioMotion();

    // Watch theme changes live
    new MutationObserver(() => {
      if (silk) silk.onThemeChange(env.isNoir());
    }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

    document.addEventListener('visibilitychange', () => {
      env.tabHidden = document.visibilityState === 'hidden';
      if (silk) silk.onVisibilityChange();
      if (clinical) clinical.onVisibilityChange();
    });

    global.NT3D = {
      setClinicalMode: (idx) => { if (clinical) clinical.setMode(idx); },
      buildSvgQr
    };

    const qrEl = document.getElementById('gCardQr');
    if (qrEl && !qrEl.childElementCount) {
      qrEl.innerHTML = buildSvgQr('10 000 ₽|Для особенной|velvet');
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})(window);
