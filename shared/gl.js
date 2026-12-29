/* Un shader a pantalla completa. G = GLX(canvas, fragmento, {alpha}); G.set('uX', 1, 2); G.tex(0, 'uF', canvas, mip); G.draw() */
window.GLX = (cv, FS, { alpha = false } = {}) => {
  const gl = cv.getContext('webgl2', { antialias: false, alpha }); if (!gl) return null;
  const P = gl.createProgram(), sh = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(x)); gl.attachShader(P, x); };
  sh(gl.VERTEX_SHADER, '#version 300 es\nlayout(location=0) in vec2 a;void main(){gl_Position=vec4(a,0.,1.);}');
  sh(gl.FRAGMENT_SHADER, '#version 300 es\nprecision highp float; out vec4 o; uniform vec2 uR; uniform float uD;\nfloat h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}\nfloat n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}\n' + FS);
  gl.linkProgram(P); gl.useProgram(P); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const L = {}, T = [], loc = n => n in L ? L[n] : L[n] = gl.getUniformLocation(P, n), G = { gl, W: 1, H: 1, D: 1,
    set(n, ...v) { gl[`uniform${v.length}f`](loc(n), ...v); },
    tex(i, n, src, mip = true) { gl.activeTexture(gl.TEXTURE0 + i); if (!T[i]) { T[i] = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, T[i]); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, mip ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v); gl.uniform1i(loc(n), i); } gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src); if (mip) gl.generateMipmap(gl.TEXTURE_2D); },
    size(cap = 1.75) { G.D = Math.min(devicePixelRatio || 1, cap); G.W = cv.clientWidth; G.H = cv.clientHeight; cv.width = G.W * G.D; cv.height = G.H * G.D; gl.viewport(0, 0, cv.width, cv.height); G.set('uR', cv.width, cv.height); G.set('uD', G.D); },
    draw() { gl.drawArrays(gl.TRIANGLES, 0, 3); } };
  return G;
};
/* Puntero suavizado: x, y de -1 a 1; cx, cy en px; on sube a 1 mientras se mueve */
window.Hand = () => { const M = { x: 0, y: 0, cx: 0, cy: 0, on: 0 }; let tx = 0, ty = 0, at = -1e9, first = true; addEventListener('pointermove', e => { tx = e.clientX; ty = e.clientY; at = performance.now(); if (first) { M.cx = tx; M.cy = ty; first = false; } }, { passive: true });
  M.tick = (dt, k = 6) => { const q = 1 - Math.exp(-dt * k); if (!first) { M.cx += (tx - M.cx) * q; M.cy += (ty - M.cy) * q; M.x = M.cx / innerWidth * 2 - 1; M.y = 1 - M.cy / innerHeight * 2; } M.on += ((performance.now() - at < 2600 ? 1 : 0) - M.on) * (1 - Math.exp(-dt * 3)); }; return M; };
