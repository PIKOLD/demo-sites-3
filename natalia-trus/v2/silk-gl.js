/* ==========================================================================
   Liquid Silk WebGL Shader — Noir Velvet & Champagne Silver
   Zero external dependencies, smooth 60fps, respects prefers-reduced-motion
   ========================================================================== */
(() => {
  const cv = document.getElementById('silkCanvas');
  if (!cv || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const gl = cv.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'low-power' });
  if (!gl) return;

  const vs = `attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`;
  const fs = `
  precision mediump float;
  uniform vec2 u_res;
  uniform float u_t;
  uniform vec2 u_m;

  float wave(vec2 uv, float t){
    float a = sin(uv.x * 2.6 + t * 0.45 + sin(uv.y * 1.9 - t * 0.3));
    float b = cos(uv.y * 3.1 - t * 0.35 + sin(uv.x * 2.2 + t * 0.25));
    float c = sin((uv.x + uv.y) * 2.1 + t * 0.28);
    return (a + b + c * 0.7) / 2.7;
  }

  void main(){
    vec2 uv = gl_FragCoord.xy / u_res;
    vec2 p = uv * 2.0 - 1.0;
    p.x *= u_res.x / max(u_res.y, 1.0);

    vec2 m = (u_m * 2.0 - 1.0);
    m.x *= u_res.x / max(u_res.y, 1.0);
    float md = exp(-dot(p - m, p - m) * 1.45);

    vec2 q = p + vec2(0.18 * sin(p.y * 1.7 + u_t * 0.3), 0.16 * cos(p.x * 1.5 - u_t * 0.26));
    float w1 = wave(q, u_t);
    float w2 = wave(q * 1.45 + w1 * 0.55, u_t * 1.15);

    float fold = smoothstep(-0.65, 0.95, w2);
    float spec = pow(clamp(w2 * 0.5 + 0.5, 0.0, 1.0), 5.0);
    float rim = pow(clamp(1.0 - abs(w2), 0.0, 1.0), 3.0) * 0.22;

    vec3 noir = vec3(0.031, 0.031, 0.039);
    vec3 graphite = vec3(0.11, 0.105, 0.115);
    vec3 champ = vec3(0.76, 0.67, 0.57);
    vec3 pearl = vec3(0.95, 0.93, 0.90);

    vec3 col = mix(noir, graphite, fold * 0.75);
    col += champ * spec * (0.28 + md * 0.26);
    col += pearl * rim * (0.55 + md * 0.5);

    // Soft vignette for crisp typography legibility
    float vig = smoothstep(1.65, 0.25, length(p * vec2(0.75, 0.95)));
    col *= (0.48 + 0.52 * vig);

    gl_FragColor = vec4(col, 1.0);
  }`;

  function sh(type, src) {
    const s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    return s;
  }
  const prog = gl.createProgram();
  gl.attachShader(prog, sh(gl.VERTEX_SHADER, vs));
  gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, fs));
  gl.linkProgram(prog);
  gl.useProgram(prog);

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 1,-1, -1,1, 1,1]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, 'p');
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

  const uRes = gl.getUniformLocation(prog, 'u_res');
  const uT = gl.getUniformLocation(prog, 'u_t');
  const uM = gl.getUniformLocation(prog, 'u_m');

  let mx = 0.68, my = 0.42, tx = mx, ty = my;
  window.addEventListener('pointermove', e => {
    tx = e.clientX / Math.max(innerWidth, 1);
    ty = 1 - e.clientY / Math.max(innerHeight, 1);
  }, { passive: true });

  function resize() {
    const dpr = Math.min(devicePixelRatio || 1, 1.5);
    cv.width = Math.max(1, Math.floor(cv.clientWidth * dpr));
    cv.height = Math.max(1, Math.floor(cv.clientHeight * dpr));
    gl.viewport(0, 0, cv.width, cv.height);
  }
  resize();
  addEventListener('resize', resize);

  const t0 = performance.now();
  let running = true;
  document.addEventListener('visibilitychange', () => { running = !document.hidden; });

  function frame(now) {
    if (running) {
      mx += (tx - mx) * 0.05;
      my += (ty - my) * 0.05;
      gl.uniform2f(uRes, cv.width, cv.height);
      gl.uniform1f(uT, (now - t0) * 0.001);
      gl.uniform2f(uM, mx, my);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
