/* Animaciones de muestra dibujadas en código. Cada una recibe (contexto, ancho, alto, segundos, opciones).
   Son un relleno: se reemplazan por los videos reales cuando existan. */
window.REEL = (() => {
  const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, t) => a + (b - a) * t, out = t => 1 - (1 - cl(t)) ** 4, io = t => { t = cl(t); return t < .5 ? 8 * t ** 4 : 1 - (-2 * t + 2) ** 4 / 2; }, seg = (t, a, d) => cl((t - a) / d);
  const D = { name: 'Day one', line: 'starts right here', hot: '#ff4a1c', ink: '#f6f6f7', bg: '#0b0c0f', font: 'Geist, "Inter Tight", system-ui, sans-serif' };
  const F = (c, s, o, w = 600) => { c.font = `${w} ${s}px ${o.font}`; c.letterSpacing = -s * .045 + 'px'; }, wd = (c, s) => c.measureText(s).width;
  const fit = (c, s, W, H, o, w) => { F(c, 100, o, w); return Math.min(W / wd(c, s) * 100, H); };
  const rr = (c, x, y, w, h, r) => { c.beginPath(); c.roundRect(x, y, w, h, Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2)); c.fill(); };
  const wrap = (c, s, W) => { const L = []; let l = ''; for (const k of s.split(/\s+/)) { const n = l ? l + ' ' + k : k; if (l && wd(c, n) > W) { L.push(l); l = k; } else l = n; } if (l) L.push(l); return L; };
  const para = (c, s, W, H, o, max, lh = 1.02) => { let z = max; for (; z > 8; z *= .93) { F(c, z, o); const L = wrap(c, s, W); if (L.length * z * lh <= H && Math.max(...L.map(l => wd(c, l))) <= W) return [z, L]; } F(c, z, o); return [z, wrap(c, s, W)]; };
  const masked = (c, x, y, w, h, k, fn) => { if (k <= 0) return; c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.translate(0, (1 - k) * h); fn(); c.restore(); };

  const film = (c, w, h, t, opt) => {
    const o = { ...D, ...opt }, T = ((t % 8) + 8) % 8, u = h / 100, q = 20 * u, cy = h / 2; c.textBaseline = 'alphabetic'; c.textAlign = 'left'; c.fillStyle = o.bg; c.fillRect(0, 0, w, h);
    if (T < 2.3) { // el cuadrado entra, revela el nombre y llena la pantalla
      const fs = fit(c, o.name, w * .70, h * .34, o); F(c, fs, o); const nw = wd(c, o.name), x0 = (w - nw - q * .55) / 2, a = out(T / .75), b = io(seg(T, .7, .75)), g = io(seg(T, 1.72, .56)), sx = mix(mix(-q * 1.2, x0, a), x0 + nw + q * .16, b), st = 1 + Math.sin(Math.PI * seg(T, .72, .6)) * .7;
      c.save(); c.beginPath(); c.rect(0, 0, sx + q * .1, h); c.clip(); c.fillStyle = o.ink; if (b > 0) c.fillText(o.name, x0, cy + fs * .35); c.restore();
      const qs = q * .55 + (q * .45) * (1 - b), Z = mix(qs, w * 2.6, g), X = sx + qs / 2, Y = cy + fs * .35 - qs / 2; c.fillStyle = o.hot; const zw = Z * (g > 0 ? 1 : st); c.fillRect(X - zw / 2, mix(Y, cy, g) - Z / 2, zw, Z);
    } else if (T < 4.5) { // tarjetas de producto
      const k = T - 2.3; c.fillStyle = o.hot; c.fillRect(0, 0, w, h); c.save(); const z = 1 + k * .035; c.translate(w / 2, h / 2); c.scale(z, z); c.translate(-w / 2, -h / 2);
      const cw = Math.min(w * .27, h * .52), ch = cw * 1.18, gap = cw * .10; [-1, 1, 0].forEach((i, n) => { const e = out(seg(k, .04 + n * .09, .8)), x = w / 2 - cw / 2 + i * (cw + gap), y = cy - ch / 2 + (1 - e) * h * .9 + (i ? 4 * u : -2 * u) - Math.sin(k * 1.6 + i) * u; c.save(); c.shadowColor = 'rgba(0,0,0,.22)'; c.shadowBlur = 9 * u; c.shadowOffsetY = 4 * u; c.fillStyle = '#fff'; rr(c, x, y, cw, ch, cw * .09); c.restore();
        const p = cw * .11; c.fillStyle = '#111318'; rr(c, x + p, y + p, cw * .34, cw * .055, 99); c.fillStyle = '#d9dbe1'; rr(c, x + p, y + p + cw * .10, cw * .54, cw * .045, 99);
        if (i === 0) for (let b = 0; b < 6; b++) { const bh = cw * [.18, .28, .24, .42, .5, .66][b] * out(seg(k, .5 + b * .07, .7)), bw = (cw - 2 * p) / 6 * .7; c.fillStyle = b === 5 ? o.hot : '#1a1c22'; rr(c, x + p + b * (cw - 2 * p) / 6, y + ch - p - bh, bw, bh, bw * .22); }
        else if (i < 0) { const r = cw * .25, X = x + cw / 2, Y = y + ch * .62; c.lineWidth = cw * .075; c.lineCap = 'round'; c.strokeStyle = '#e6e7eb'; c.beginPath(); c.arc(X, Y, r, 0, 7); c.stroke(); c.strokeStyle = '#111318'; c.beginPath(); c.arc(X, Y, r, -1.57, -1.57 + 4.6 * out(seg(k, .5, 1.1))); c.stroke(); }
        else for (let b = 0; b < 4; b++) { const f = out(seg(k, .55 + b * .09, .6)), Y = y + ch * (.36 + b * .145); c.globalAlpha = f; c.fillStyle = b === 0 ? o.hot : '#e6e7eb'; rr(c, x + p, Y, cw * .13, cw * .13, cw * .035); c.fillStyle = '#c9ccd3'; rr(c, x + p + cw * .19, Y + cw * .04, cw * [.5, .4, .54, .34][b] * f, cw * .05, 99); c.globalAlpha = 1; } });
      c.restore(); const x = io(seg(k, 1.75, .45)); c.fillStyle = o.bg; c.fillRect(0, h * (1 - x), w, h * x + 1);
    } else { // la frase, y cierre con el nombre
      const k = T - 4.5, off = io(seg(k, 1.72, .5)), [z, L] = para(c, o.line, w * .78, h * .56, o, h * .24); const lh = z * 1.04, y0 = cy - L.length * lh / 2; let n = 0, ex = 0, ey = 0;
      if (off < 1) L.forEach((l, i) => { let x = w * .11; l.split(' ').forEach(s => { const e = out(seg(k, .05 + n * .13, .6)); F(c, z, o); const W = wd(c, s + ' '); masked(c, x - z * .1, y0 + i * lh - off * h, W + z * .2, lh * 1.12, e, () => { c.fillStyle = o.ink; c.fillText(s, x, y0 + i * lh + z * .80 - off * h); }); x += W; n++; }); ex = x; ey = y0 + i * lh; });
      const m = out(seg(k, .1 + n * .13, .5)); if (off <= 0) { c.fillStyle = o.hot; const s = z * .30 * m; c.fillRect(ex + z * .02, ey + z * .80 - s, s, s); }
      if (off > 0) { const e = out(seg(k, 1.95, .7)), g = io(seg(k, 3.1, .4)), fs = fit(c, o.name, w * .5, h * .2, o); F(c, fs, o); const nw = wd(c, o.name), s = fs * .62, X = (w - nw - s * 1.45) / 2; masked(c, 0, cy - fs * .62, w, fs * 1.2, e * (1 - g), () => { c.fillStyle = o.hot; c.fillRect(X, cy + fs * .35 - s, s, s); c.fillStyle = o.ink; c.fillText(o.name, X + s * 1.45, cy + fs * .35); }); }
    }
  };

  const site = (c, w, h, t, opt) => {
    const o = { ...D, ...opt }, T = t % 9, sc = io(seg(T, 2.2, 1.6)) - io(seg(T, 6.6, 1.6)), m = w * .07, u = w / 100; c.textBaseline = 'alphabetic'; c.textAlign = 'left'; c.fillStyle = '#fff'; c.fillRect(0, 0, w, h); c.save(); c.translate(0, -sc * w * .62);
    const [z, L] = para(c, `${o.name} ${o.line}`, w - 2 * m, w * .52, o, w * .125); let y = w * .235; c.fillStyle = '#0d0e11'; L.forEach((l, i) => c.fillText(l, m, y + z * .8 + i * z * 1.04)); y += L.length * z * 1.04 + 5 * u; c.fillStyle = '#c6c9d0'; rr(c, m, y, w * .62, 2.2 * u, 9); rr(c, m, y + 4 * u, w * .48, 2.2 * u, 9); y += 11 * u; c.fillStyle = o.hot; rr(c, m, y, 25 * u, 8.4 * u, 2.2 * u); c.fillStyle = '#fff'; rr(c, m + 6 * u, y + 3.3 * u, 13 * u, 1.8 * u, 9); c.fillStyle = '#eceef2'; rr(c, m + 28 * u, y, 22 * u, 8.4 * u, 2.2 * u); y += 15 * u;
    const mw = w - 2 * m, mh = mw * .5625; c.save(); c.beginPath(); c.roundRect(m, y, mw, mh, 3 * u); c.clip(); c.translate(m, y); film(c, mw, mh, t + 2.6, o); c.restore(); y += mh + 6 * u;
    for (let i = 0; i < 3; i++) { const cw = (mw - 6 * u) / 3, x = m + i * (cw + 3 * u); c.fillStyle = '#f1f2f5'; rr(c, x, y, cw, cw * 1.15, 2.4 * u); c.fillStyle = i === 1 ? o.hot : '#15171c'; rr(c, x + 3 * u, y + 3 * u, 6 * u, 6 * u, 1.6 * u); c.fillStyle = '#c6c9d0'; rr(c, x + 3 * u, y + cw * .74, cw * .6, 1.8 * u, 9); rr(c, x + 3 * u, y + cw * .74 + 3.4 * u, cw * .42, 1.8 * u, 9); } y += w * .42; c.fillStyle = o.bg; c.fillRect(0, y, w, w); c.restore();
    c.fillStyle = '#fff'; c.fillRect(0, 0, w, 14 * u); F(c, 4.4 * u, o); c.fillStyle = o.hot; c.fillRect(m, 5.2 * u, 3.6 * u, 3.6 * u); c.fillStyle = '#0d0e11'; c.fillText(o.name, m + 5.6 * u, 8.6 * u, w * .5); rr(c, w - m - 15 * u, 3.6 * u, 15 * u, 6.8 * u, 1.8 * u);
  };

  const ad = (c, w, h, t, opt) => {
    const o = { ...D, ...opt }, T = t % 6, u = w / 100, m = 8 * u, f = io(seg(T, 2.7, .55)) - io(seg(T, 5.5, .5)); c.textBaseline = 'alphabetic'; c.textAlign = 'left'; c.fillStyle = o.hot; c.fillRect(0, 0, w, h);
    const [z, L] = para(c, o.name, w - 2 * m, h * .5, o, w * .42, .92), bnc = Math.abs(Math.sin(T * 2.4)) * h * .16, e = out(seg(T, .05, .8)); c.fillStyle = '#fff'; F(c, z, o); L.forEach((l, i) => masked(c, 0, m + i * z * .92, w, z * 1.06, out(seg(T, .05 + i * .1, .8)), () => { c.fillStyle = '#0b0c0f'; c.fillText(l, m, m + i * z * .92 + z * .80); }));
    const s = w * .34, sq = 1 - Math.max(0, .12 - bnc / h) * 1.6; c.fillStyle = '#0b0c0f'; c.fillRect(w - m - s / sq, h - m - s * sq - bnc, s / sq, s * sq);
    if (f > 0) { c.save(); c.beginPath(); c.rect(0, h * (1 - f), w, h); c.clip(); c.fillStyle = o.bg; c.fillRect(0, 0, w, h); const [y, K] = para(c, o.line, w - 2 * m, h * .5, o, w * .23, 1); K.forEach((l, i) => masked(c, 0, m + i * y, w, y * 1.16, out(seg(T, 3.05 + i * .1, .7)), () => { F(c, y, o); c.fillStyle = '#fff'; c.fillText(l, m, m + i * y + y * .82); })); const b = out(seg(T, 3.5, .6)); c.fillStyle = o.hot; const H = 17 * u; rr(c, m, h - m - H + (1 - b) * H * 2, w - 2 * m, H, 4 * u); F(c, 6.6 * u, o); c.letterSpacing = '0px'; c.textAlign = 'center'; c.fillStyle = '#0b0c0f'; c.fillText('Get it today', w / 2, h - m - H / 2 + 2.3 * u + (1 - b) * H * 2); c.restore(); }
  };
  /* Pinta un canvas del DOM a su tamaño real */
  const paint = (cv, fn, t, o, cap = 2) => { const d = Math.min(devicePixelRatio || 1, cap), w = cv.clientWidth, h = cv.clientHeight; if (!w) return; if (cv.width !== Math.round(w * d) || cv.height !== Math.round(h * d)) { cv.width = Math.round(w * d); cv.height = Math.round(h * d); } const c = cv.getContext('2d'); c.setTransform(d, 0, 0, d, 0, 0); fn(c, w, h, t, o); };
  return { film, site, ad, paint };
})();
