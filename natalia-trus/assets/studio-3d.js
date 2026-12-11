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
   * MODULE B — ClinicalDepth3D (Interactive Perspective 3D Skin-Depth Engine)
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
    const rand = mulberry32(20260808);

    const follicles = [
      { x: 0.0,   z: 0.0,   depth: 1.04, tiltX: 0.08,  tiltZ: -0.05, r: 0.13 },
      { x: -0.44, z: 0.24,  depth: 0.94, tiltX: -0.10, tiltZ: 0.07,  r: 0.11 },
      { x: 0.46,  z: -0.22, depth: 0.98, tiltX: 0.11,  tiltZ: 0.06,  r: 0.115 },
      { x: -0.26, z: -0.42, depth: 0.88, tiltX: -0.07, tiltZ: -0.09, r: 0.105 },
      { x: 0.30,  z: 0.40,  depth: 0.92, tiltX: 0.06,  tiltZ: 0.10,  r: 0.11 }
    ];

    const needles = [];
    for (let ix = -2; ix <= 2; ix++) {
      for (let iz = -2; iz <= 2; iz++) needles.push({ x: ix * 0.36, z: iz * 0.36 });
    }

    const pigments = [];
    for (let i = 0; i < 42; i++) {
      const theta = rand() * Math.PI * 2;
      const phi = Math.acos(2 * rand() - 1);
      const rad = 0.08 + Math.pow(rand(), 0.7) * 0.34;
      const bx = Math.sin(phi) * Math.cos(theta) * rad * 1.35;
      const by = 0.18 + Math.cos(phi) * rad * 0.48;
      const bz = Math.sin(phi) * Math.sin(theta) * rad * 1.35;
      pigments.push({
        bx, by, bz,
        vx: (bx / (rad + 0.05)) * (0.55 + rand() * 0.95),
        vy: -0.18 + (rand() - 0.5) * 0.55,
        vz: (bz / (rad + 0.05)) * (0.55 + rand() * 0.95),
        size: 0.036 + rand() * 0.045
      });
    }

    const state = {
      width: 0, height: 0, dpr: 1, visible: false, rafId: 0, lastTs: 0,
      time: 1.35, mode: 0, prevMode: 0, transition: 1,
      rotX: 0.44, rotY: -0.52, targetRotX: 0.44, targetRotY: -0.52,
      velX: 0, velY: 0, dragging: false, lastPtrX: 0, lastPtrY: 0, lastInteractTs: 0
    };

    const project = (x, y, z, cx, cy, fov, camZ) => {
      const cyR = Math.cos(state.rotY), syR = Math.sin(state.rotY);
      const cxR = Math.cos(state.rotX), sxR = Math.sin(state.rotX);
      const x1 = x * cyR - z * syR;
      const z1 = x * syR + z * cyR;
      const y2 = y * cxR - z1 * sxR;
      const z2 = y * sxR + z1 * cxR;
      const depth = camZ + z2;
      if (depth <= 0.2) return null;
      const scale = fov / depth;
      return { x: cx + x1 * scale, y: cy + y2 * scale, z: z2, scale };
    };

    const draw3DLine = (p1, p2, strokeStyle, lineWidth) => {
      if (!p1 || !p2) return;
      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.strokeStyle = strokeStyle;
      ctx.lineWidth = lineWidth;
      ctx.stroke();
    };

    const draw3DPoly = (pts, fillStyle, strokeStyle, lineWidth) => {
      if (pts.some((p) => !p)) return;
      ctx.beginPath();
      ctx.moveTo(pts[0].x, pts[0].y);
      for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
      ctx.closePath();
      if (fillStyle) { ctx.fillStyle = fillStyle; ctx.fill(); }
      if (strokeStyle) { ctx.strokeStyle = strokeStyle; ctx.lineWidth = lineWidth || 1; ctx.stroke(); }
    };

    const drawRing = (y, radius, segs, cx, cy, fov, camZ, strokeStyle, lineWidth) => {
      ctx.beginPath();
      let started = false;
      for (let i = 0; i <= segs; i++) {
        const a = (i / segs) * Math.PI * 2;
        const p = project(Math.cos(a) * radius, y, Math.sin(a) * radius, cx, cy, fov, camZ);
        if (!p) continue;
        if (!started) { ctx.moveTo(p.x, p.y); started = true; } else ctx.lineTo(p.x, p.y);
      }
      ctx.strokeStyle = strokeStyle;
      ctx.lineWidth = lineWidth;
      ctx.stroke();
    };

    const drawSkinCutaway = (cx, cy, fov, camZ, rfWavePhase, rfStrength) => {
      const E = 1.62, yEpi = -1.02, yDerm = 0.22, ySub = 1.18;
      const corners = [[-E, -E], [E, -E], [E, E], [-E, E]];
      corners.forEach(([kx, kz]) => {
        draw3DLine(project(kx, yEpi, kz, cx, cy, fov, camZ), project(kx, ySub, kz, cx, cy, fov, camZ), 'rgba(212, 186, 142, 0.16)', 1);
      });
      draw3DPoly(corners.map(([kx, kz]) => project(kx, ySub, kz, cx, cy, fov, camZ)), 'rgba(14, 16, 22, 0.44)', 'rgba(155, 163, 176, 0.18)', 1);

      const dSteps = 8;
      const dGrid = [];
      for (let ix = 0; ix <= dSteps; ix++) {
        dGrid[ix] = [];
        const gx = lerp(-E, E, ix / dSteps);
        for (let iz = 0; iz <= dSteps; iz++) {
          const gz = lerp(-E, E, iz / dSteps);
          const dist = Math.hypot(gx, gz);
          const ripple = rfStrength > 0.01 ? Math.sin(dist * 4.2 - rfWavePhase) * Math.exp(-dist * 0.65) * 0.11 * rfStrength : 0;
          dGrid[ix][iz] = {
            p: project(gx, yDerm + ripple, gz, cx, cy, fov, camZ),
            glow: rfStrength > 0.01 ? clamp(Math.exp(-dist * 0.95) * rfStrength, 0, 1) : 0
          };
        }
      }
      for (let ix = 0; ix <= dSteps; ix++) {
        for (let iz = 0; iz <= dSteps; iz++) {
          const cur = dGrid[ix][iz];
          if (ix < dSteps) {
            const nxt = dGrid[ix + 1][iz];
            const g = (cur.glow + nxt.glow) * 0.5;
            draw3DLine(cur.p, nxt.p, g > 0.05 ? `rgba(227,195,136,${(0.18 + g * 0.58).toFixed(3)})` : 'rgba(212,186,142,0.16)', g > 0.2 ? 1.35 : 0.85);
          }
          if (iz < dSteps) {
            const nxt = dGrid[ix][iz + 1];
            const g = (cur.glow + nxt.glow) * 0.5;
            draw3DLine(cur.p, nxt.p, g > 0.05 ? `rgba(227,195,136,${(0.18 + g * 0.58).toFixed(3)})` : 'rgba(212,186,142,0.16)', g > 0.2 ? 1.35 : 0.85);
          }
        }
      }

      draw3DPoly(corners.map(([kx, kz]) => project(kx, yEpi, kz, cx, cy, fov, camZ)), 'rgba(218,224,236,0.05)', 'rgba(215,222,235,0.26)', 1);
      for (let i = 1; i < 10; i++) {
        const coord = lerp(-E, E, i / 10);
        draw3DLine(project(coord, yEpi, -E, cx, cy, fov, camZ), project(coord, yEpi, E, cx, cy, fov, camZ), 'rgba(212,220,232,0.11)', 0.75);
        draw3DLine(project(-E, yEpi, coord, cx, cy, fov, camZ), project(E, yEpi, coord, cx, cy, fov, camZ), 'rgba(212,220,232,0.11)', 0.75);
      }

      if (state.width >= 280) {
        ctx.save();
        const compact = state.width < 460;
        ctx.font = compact ? '500 8.5px "IBM Plex Mono", ui-monospace, monospace' : '500 9.5px "IBM Plex Mono", ui-monospace, monospace';
        ctx.textAlign = 'right';
        ctx.fillStyle = 'rgba(212, 186, 142, 0.78)';
        const rightX = state.width - 14;
        [
          { y: yEpi,  label: compact ? '0.0 MM · ЭПИД.' : '0.0 MM · ЭПИДЕРМИС' },
          { y: yDerm, label: '1.8 MM · ДЕРМА' },
          { y: ySub,  label: compact ? '3.5 MM · ФОЛЛ.' : '3.5 MM · ФОЛЛИКУЛ' }
        ].forEach((tk) => {
          const p = project(E + 0.06, tk.y, 0, cx, cy, fov, camZ);
          if (!p) return;
          const tw = ctx.measureText(tk.label).width;
          const lineEnd = rightX - tw - 6;
          if (lineEnd > p.x + 6) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(lineEnd, p.y);
            ctx.strokeStyle = 'rgba(212, 186, 142, 0.30)';
            ctx.lineWidth = 0.75;
            ctx.stroke();
          }
          ctx.beginPath();
          ctx.arc(p.x, p.y, 1.8, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillText(tk.label, rightX, p.y + 3);
        });
        ctx.restore();
      }
    };

    const drawEnigma = (cx, cy, fov, camZ, t, alpha) => {
      ctx.save(); ctx.globalAlpha *= alpha;
      const pulse = 0.36 + 0.64 * Math.pow(0.5 + 0.5 * Math.sin(t * 2.4), 2);
      const ySapTop = -1.42, ySapBot = -1.20, sE = 0.88;

      const sorted = follicles.map((f) => {
        const root = project(f.x + f.tiltX, f.depth, f.z + f.tiltZ, cx, cy, fov, camZ);
        const top  = project(f.x, -1.02, f.z, cx, cy, fov, camZ);
        const mid  = project(f.x + f.tiltX * 0.45, 0.05, f.z + f.tiltZ * 0.45, cx, cy, fov, camZ);
        return { f, root, top, mid, z: root ? root.z : 0 };
      }).sort((a, b) => b.z - a.z);

      const ringPhase = (t * 0.65) % 1;
      for (let r = 0; r < 3; r++) {
        const p = (ringPhase + r / 3) % 1;
        drawRing(0.95, 0.24 + p * 1.15, 44, cx, cy, fov, camZ, `rgba(218,190,138,${((1 - p) * 0.44 * pulse).toFixed(3)})`, 1.15);
      }

      sorted.forEach(({ f, root, top, mid }) => {
        if (!root || !top || !mid) return;
        ctx.beginPath();
        ctx.moveTo(top.x, top.y);
        ctx.quadraticCurveTo(mid.x, mid.y, root.x, root.y);
        ctx.strokeStyle = `rgba(195,175,144,${(0.36 + pulse * 0.26).toFixed(3)})`;
        ctx.lineWidth = Math.max(1.2, root.scale * 0.026);
        ctx.stroke();

        const bulbR = Math.max(3.5, f.r * root.scale);
        const grad = ctx.createRadialGradient(root.x, root.y, 0.5, root.x, root.y, bulbR * 2.1);
        grad.addColorStop(0, `rgba(255,245,220,${(0.9 * pulse + 0.1).toFixed(3)})`);
        grad.addColorStop(0.45, `rgba(212,186,142,${(0.64 * pulse + 0.14).toFixed(3)})`);
        grad.addColorStop(1, 'rgba(212,186,142,0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(root.x, root.y, bulbR * 2.1, 0, Math.PI * 2);
        ctx.fill();
      });

      const bTop = project(0, ySapBot, 0, cx, cy, fov, camZ);
      const bBot = project(0, 0.96, 0, cx, cy, fov, camZ);
      if (bTop && bBot) {
        const wT = 0.52 * bTop.scale, wB = 0.66 * bBot.scale;
        const bGrad = ctx.createLinearGradient(bTop.x, bTop.y, bBot.x, bBot.y);
        bGrad.addColorStop(0, `rgba(244,224,184,${(0.30 * pulse).toFixed(3)})`);
        bGrad.addColorStop(0.55, `rgba(212,186,142,${(0.18 * pulse).toFixed(3)})`);
        bGrad.addColorStop(1, `rgba(212,186,142,${(0.03 * pulse).toFixed(3)})`);
        ctx.beginPath();
        ctx.moveTo(bTop.x - wT, bTop.y); ctx.lineTo(bTop.x + wT, bTop.y);
        ctx.lineTo(bBot.x + wB, bBot.y); ctx.lineTo(bBot.x - wB, bBot.y);
        ctx.closePath(); ctx.fillStyle = bGrad; ctx.fill();

        for (let k = -2; k <= 2; k++) {
          const ox = k * 0.18;
          draw3DLine(project(ox, ySapBot, 0, cx, cy, fov, camZ), project(ox * 1.18, 0.94, 0, cx, cy, fov, camZ),
            `rgba(255,245,222,${((k === 0 ? 0.56 : 0.24) * pulse).toFixed(3)})`, k === 0 ? 1.8 : 0.9);
        }
      }

      const topC = [[-sE, -sE], [sE, -sE], [sE, sE], [-sE, sE]].map(([x, z]) => project(x, ySapTop, z, cx, cy, fov, camZ));
      const botC = [[-sE, -sE], [sE, -sE], [sE, sE], [-sE, sE]].map(([x, z]) => project(x, ySapBot, z, cx, cy, fov, camZ));
      for (let i = 0; i < 4; i++) {
        const j = (i + 1) % 4;
        draw3DPoly([topC[i], topC[j], botC[j], botC[i]], 'rgba(196,218,242,0.09)', 'rgba(216,232,248,0.36)', 0.9);
      }
      const shimmer = 0.5 + 0.5 * Math.sin(t * 1.7);
      draw3DPoly(topC, `rgba(212,230,248,${(0.14 + shimmer * 0.09).toFixed(3)})`, 'rgba(232,244,255,0.7)', 1.2);
      draw3DLine(project(lerp(-sE, sE, shimmer), ySapTop, -sE, cx, cy, fov, camZ), project(-sE, ySapTop, lerp(-sE, sE, shimmer), cx, cy, fov, camZ), 'rgba(255,255,255,0.58)', 1.25);
      ctx.restore();
    };

    const drawMorpheus = (cx, cy, fov, camZ, t, alpha) => {
      ctx.save(); ctx.globalAlpha *= alpha;
      const cycle = (t * 0.38) % 1;
      let descend = 0, rfIntensity = 0;
      if (cycle < 0.26) descend = easeInOutSine(cycle / 0.26);
      else if (cycle < 0.68) { descend = 1; rfIntensity = Math.sin(((cycle - 0.26) / 0.42) * Math.PI); }
      else if (cycle < 0.90) descend = 1 - easeInOutSine((cycle - 0.68) / 0.22);

      const headY = -1.66 + descend * 0.42;
      const tipY  = -1.06 + descend * 1.44;

      if (rfIntensity > 0.02) {
        for (let r = 0; r < 3; r++) {
          const p = (t * 1.15 + r / 3) % 1;
          drawRing(0.24, 0.28 + p * 1.38, 48, cx, cy, fov, camZ, `rgba(232,198,134,${((1 - p) * 0.55 * rfIntensity).toFixed(3)})`, 1.35);
        }
      }

      const projNeedles = needles.map((n) => {
        const top = project(n.x, headY + 0.14, n.z, cx, cy, fov, camZ);
        const tip = project(n.x, tipY, n.z, cx, cy, fov, camZ);
        return { top, tip, z: tip ? tip.z : 0 };
      }).sort((a, b) => b.z - a.z);

      projNeedles.forEach(({ top, tip }) => {
        if (!top || !tip) return;
        const nGrad = ctx.createLinearGradient(top.x, top.y, tip.x, tip.y);
        nGrad.addColorStop(0, 'rgba(182,154,106,0.45)');
        nGrad.addColorStop(0.75, 'rgba(222,192,138,0.86)');
        nGrad.addColorStop(1, 'rgba(255,240,204,0.96)');
        draw3DLine(top, tip, nGrad, Math.max(1.1, tip.scale * 0.015));
        if (rfIntensity > 0.04) {
          const rGlow = Math.max(4, tip.scale * 0.14 * (0.65 + 0.45 * rfIntensity));
          const g = ctx.createRadialGradient(tip.x, tip.y, 0.4, tip.x, tip.y, rGlow);
          g.addColorStop(0, `rgba(255,246,218,${(0.82 * rfIntensity).toFixed(3)})`);
          g.addColorStop(0.45, `rgba(222,186,118,${(0.46 * rfIntensity).toFixed(3)})`);
          g.addColorStop(1, 'rgba(222,186,118,0)');
          ctx.fillStyle = g;
          ctx.beginPath(); ctx.arc(tip.x, tip.y, rGlow, 0, Math.PI * 2); ctx.fill();
        }
      });

      const hE = 0.92;
      const topP = [[-hE, -hE], [hE, -hE], [hE, hE], [-hE, hE]].map(([x, z]) => project(x, headY, z, cx, cy, fov, camZ));
      const botP = [[-hE, -hE], [hE, -hE], [hE, hE], [-hE, hE]].map(([x, z]) => project(x, headY + 0.14, z, cx, cy, fov, camZ));
      for (let i = 0; i < 4; i++) {
        const j = (i + 1) % 4;
        draw3DPoly([topP[i], topP[j], botP[j], botP[i]], 'rgba(212,186,142,0.12)', 'rgba(224,198,150,0.42)', 0.95);
      }
      draw3DPoly(topP, 'rgba(30,32,40,0.72)', 'rgba(224,198,150,0.62)', 1.15);
      ctx.restore();
    };

    const drawLastik = (cx, cy, fov, camZ, t, alpha) => {
      ctx.save(); ctx.globalAlpha *= alpha;
      const cycle = (t * 0.52) % 1;
      const flash = cycle < 0.11 ? Math.sin((cycle / 0.11) * Math.PI) : 0;
      let disperse = 0, fade = 1;
      if (cycle >= 0.04 && cycle < 0.84) {
        disperse = easeOutCubic((cycle - 0.04) / 0.80);
        fade = cycle > 0.58 ? 1 - (cycle - 0.58) / 0.26 : 1;
      } else if (cycle >= 0.84) {
        fade = (cycle - 0.84) / 0.16;
      }

      drawRing(-1.60, 0.44, 36, cx, cy, fov, camZ, 'rgba(218,224,236,0.46)', 1.2);
      drawRing(-1.54, 0.26, 32, cx, cy, fov, camZ, 'rgba(212,186,142,0.62)', 1.0);

      if (cycle >= 0.03 && cycle < 0.34) {
        const sp = (cycle - 0.03) / 0.31;
        const sr = 0.08 + easeOutCubic(sp) * 0.72;
        const sa = (1 - sp) * 0.72;
        drawRing(0.18, sr, 42, cx, cy, fov, camZ, `rgba(246,235,212,${sa.toFixed(3)})`, 1.45);
        drawRing(0.18, sr * 0.62, 36, cx, cy, fov, camZ, `rgba(212,186,142,${(sa * 0.7).toFixed(3)})`, 0.9);
      }

      const sorted = pigments.map((pg) => {
        const proj = project(pg.bx + pg.vx * disperse * 0.92, pg.by + pg.vy * disperse * 0.62, pg.bz + pg.vz * disperse * 0.92, cx, cy, fov, camZ);
        return { pg, proj, z: proj ? proj.z : 0 };
      }).sort((a, b) => b.z - a.z);

      sorted.forEach(({ pg, proj }) => {
        if (!proj) return;
        const radius = Math.max(1.4, pg.size * proj.scale * (1 - disperse * 0.48));
        const lit = clamp(flash * 1.15 + disperse * 0.85, 0, 1);
        const r = Math.round(lerp(36, 224, lit)), g = Math.round(lerp(42, 206, lit)), b = Math.round(lerp(54, 172, lit));
        const pAlpha = clamp(fade * (0.92 - disperse * 0.25), 0, 1);
        ctx.beginPath(); ctx.arc(proj.x, proj.y, radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${r},${g},${b},${pAlpha.toFixed(3)})`; ctx.fill();
      });

      const bTop = project(0, -1.56, 0, cx, cy, fov, camZ);
      const bHit = project(0, 0.18, 0, cx, cy, fov, camZ);
      if (bTop && bHit) {
        draw3DLine(bTop, bHit, 'rgba(218,200,166,0.22)', 1);
        if (flash > 0.02) {
          draw3DLine(bTop, bHit, `rgba(214,194,159,${(0.34 * flash).toFixed(3)})`, 8.5 * flash + 2);
          draw3DLine(bTop, bHit, `rgba(255,252,244,${(0.95 * flash).toFixed(3)})`, 2.2 * flash + 0.8);
          const fR = Math.max(8, bHit.scale * 0.34 * flash);
          const fg = ctx.createRadialGradient(bHit.x, bHit.y, 1, bHit.x, bHit.y, fR);
          fg.addColorStop(0, `rgba(255,253,246,${(0.95 * flash).toFixed(3)})`);
          fg.addColorStop(0.45, `rgba(222,198,152,${(0.55 * flash).toFixed(3)})`);
          fg.addColorStop(1, 'rgba(222,198,152,0)');
          ctx.fillStyle = fg; ctx.beginPath(); ctx.arc(bHit.x, bHit.y, fR, 0, Math.PI * 2); ctx.fill();
        }
      }
      ctx.restore();
    };

    const renderMode = (m, cx, cy, fov, camZ, t, alpha) => {
      if (m === 0) drawEnigma(cx, cy, fov, camZ, t, alpha);
      else if (m === 1) drawMorpheus(cx, cy, fov, camZ, t, alpha);
      else drawLastik(cx, cy, fov, camZ, t, alpha);
    };

    const renderFrame = () => {
      if (!state.width || !state.height) return;
      ctx.setTransform(state.dpr, 0, 0, state.dpr, 0, 0);
      ctx.clearRect(0, 0, state.width, state.height);

      const cx = state.width * (state.width < 480 ? 0.38 : 0.41);
      const cy = state.height * 0.54;
      const unit = Math.min(state.width, state.height * 1.12);
      const fov = unit * (state.width < 480 ? 1.10 : 1.22);
      const camZ = 6.2;

      const bg = ctx.createRadialGradient(cx, cy, unit * 0.06, cx, cy, unit * 0.62);
      bg.addColorStop(0, 'rgba(212, 186, 142, 0.09)');
      bg.addColorStop(0.6, 'rgba(24, 28, 38, 0.04)');
      bg.addColorStop(1, 'rgba(8, 9, 12, 0)');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, state.width, state.height);

      const blend = easeOutCubic(state.transition);
      const morphW = (state.mode === 1 ? blend : 0) + (state.transition < 1 && state.prevMode === 1 ? 1 - blend : 0);
      let rfStr = 0;
      if (morphW > 0.01) {
        const mc = (state.time * 0.38) % 1;
        if (mc >= 0.26 && mc < 0.68) rfStr = Math.sin(((mc - 0.26) / 0.42) * Math.PI) * morphW;
      }

      drawSkinCutaway(cx, cy, fov, camZ, state.time * 5.2, rfStr);
      if (state.transition < 1 && state.prevMode !== state.mode) renderMode(state.prevMode, cx, cy, fov, camZ, state.time, 1 - blend);
      renderMode(state.mode, cx, cy, fov, camZ, state.time, blend);
    };

    const tick = (ts) => {
      state.rafId = 0;
      if (!state.visible || env.tabHidden) return;
      const dt = state.lastTs ? Math.min((ts - state.lastTs) / 1000, 0.05) : 0.016;
      state.lastTs = ts;
      if (!env.reducedMotion) {
        state.time += dt;
        if (!state.dragging && ts - state.lastInteractTs > 2200) state.targetRotY += dt * 0.14;
      }
      if (!state.dragging) {
        state.targetRotY += state.velY;
        state.targetRotX = clamp(state.targetRotX + state.velX, 0.14, 1.02);
        state.velX *= 0.90; state.velY *= 0.90;
      }
      const ol = 1 - Math.exp(-dt * 9.5);
      state.rotX = lerp(state.rotX, state.targetRotX, ol);
      state.rotY = lerp(state.rotY, state.targetRotY, ol);
      if (state.transition < 1) state.transition = Math.min(1, state.transition + dt / 0.42);
      renderFrame();

      const settled = state.transition >= 1 && !state.dragging &&
        Math.abs(state.rotX - state.targetRotX) < 0.001 && Math.abs(state.rotY - state.targetRotY) < 0.001;
      if (env.reducedMotion && settled) return;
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
      state.velY = dx * 0.0065; state.velX = dy * 0.0055;
      state.targetRotY += state.velY; state.targetRotX = clamp(state.targetRotX + state.velX, 0.14, 1.02);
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
          if (env.reducedMotion) state.time = next === 0 ? 1.35 : next === 1 ? 1.24 : 0.11;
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

    let scrollRaf = 0;
    const onScrollTick = () => {
      scrollRaf = 0;
      const sy = global.scrollY || 0;
      if (hdr) hdr.classList.toggle('is-scrolled', sy >= 36);
      if (progBar) {
        const max = Math.max(1, document.documentElement.scrollHeight - global.innerHeight);
        progBar.style.transform = `scaleX(${clamp(sy / max, 0, 1).toFixed(4)})`;
      }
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
    onScrollTick();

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
