/* Recorrido con el scroll. p va de 0 a 1.
   span: largo en pantallas · there: cuándo aparece la sección · past: cuándo el hero ya no se ve
   data-r="a b dist": el elemento entra entre a y b · data-o="a b dist": sale entre a y b */
window.Trip = ({ span = 4.4, there = .3, past = .6, out = [.02, .12], back = [.84, .94] } = {}) => {
  const root = document.documentElement, still = matchMedia('(prefers-reduced-motion: reduce)').matches, stage = document.getElementById('stage'), head = document.querySelector('.pin>header'), cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const S = { p: still ? 1 : 0, still, cl, seg: (a, b) => cl((S.p - a) / (b - a)), ss: (a, b) => { const v = S.seg(a, b); return v * v * (3 - 2 * v); }, io: (a, b) => { const v = S.seg(a, b); return v < .5 ? 4 * v ** 3 : 1 - (-2 * v + 2) ** 3 / 2; }, out: (a, b) => 1 - (1 - S.seg(a, b)) ** 3, to: v => scrollTo({ top: v * (stage.offsetHeight - innerHeight), behavior: 'smooth' }), tick() {} };
  if (still) return S;
  root.classList.add('trip'); stage.style.height = span * 100 + 'svh'; history.scrollRestoration = 'manual'; scrollTo(0, 0);
  const parse = (k, d) => [...document.querySelectorAll(`[data-${k}]`)].map(n => { const v = n.dataset[k].split(' ').map(Number); return [n, v[0], v[1], v[2] ?? d]; }), ins = parse('r', 44), outs = parse('o', -60);
  document.addEventListener('click', e => { if (e.target.closest('a[href="#work"]')) { e.preventDefault(); S.to(1); } });
  let was = -1;
  S.tick = dt => {
    const go = cl(scrollY / Math.max(1, stage.offsetHeight - innerHeight)); S.p += (go - S.p) * (1 - Math.exp(-dt * 9)); if (Math.abs(go - S.p) < .0003) S.p = go; if (S.p === was) return; was = S.p;
    root.classList.toggle('there', S.p >= there); root.classList.toggle('past', S.p >= past);
    const o = Math.max(1 - S.ss(...out), S.ss(...back)); head.style.opacity = o; head.style.pointerEvents = o < .3 ? 'none' : '';
    for (const [n, a, b, d] of ins) { const e = S.out(a, b); n.style.opacity = cl(e * 1.4); n.style.transform = `translateY(${(1 - e) * d}px)`; }
    for (const [n, a, b, d] of outs) { const e = S.ss(a, b); n.style.opacity = 1 - e; n.style.transform = e ? `translateY(${e * d}px)` : ''; n.style.visibility = e >= 1 ? 'hidden' : ''; }
  };
  return S;
};
