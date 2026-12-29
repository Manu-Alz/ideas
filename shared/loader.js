/* Pantalla de carga: el logo se arma, muestra el progreso real y vuela hasta su lugar en el menú.
   Uso: Loader({ ready: promesa, onReveal }). El encabezado debe tener .logo svg[data-lockup]. */
window.Loader = async ({ ready = Promise.resolve(), onReveal = () => {}, min = 1500 } = {}) => {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches, wait = ms => new Promise(r => setTimeout(r, ms)), root = document.documentElement;
  const el = document.createElement('div'); el.className = 'loader'; el.setAttribute('role', 'status'); el.setAttribute('aria-label', 'Loading');
  el.innerHTML = `<div class="loader-bg"></div><div class="loader-in"><svg class="loader-logo" viewBox="0 0 2000 272" aria-hidden="true"><path class="ghost" d="${LOGO.mark}"/><svg x="0" y="0" width="240" height="272" viewBox="0 0 240 272" overflow="hidden"><path class="arm" d="M111 0H238V135H173L92 270H0V184Z"/></svg><path class="blk" d="M236 132H360V270H236Z"/><svg x="405" y="0" width="1595" height="272" viewBox="405 0 1595 272" overflow="hidden">${LOGO.letters.map(d => `<path class="ltr" fill-rule="evenodd" d="${d}"/>`).join('')}</svg></svg></div><i class="loader-bar"></i>`;
  document.body.append(el);
  const $ = s => el.querySelector(s), logo = $('.loader-logo'), bar = $('.loader-bar'), io = 'cubic-bezier(.65,0,.2,1)', out = 'cubic-bezier(.16,1,.3,1)', go = (n, k, d, e = out, delay = 0) => n.animate(k, { duration: d, easing: e, delay, fill: 'both' });
  const max = Promise.race([Promise.allSettled([ready, document.fonts.ready]), wait(6000)]);
  if (still) { await max; root.classList.add('ready', 'logo-in'); onReveal(); el.remove(); return; }
  go(logo, [{ transform: 'translateX(41%)' }, { transform: 'translateX(41%)' }], 1);
  el.querySelectorAll('.ltr').forEach(l => go(l, [{ transform: 'translateY(272px)' }, { transform: 'translateY(272px)' }], 1));
  go($('.arm'), [{ transform: 'translateY(272px)' }, { transform: 'none' }], 800, io, 80);
  go($('.blk'), [{ transform: 'translate(0,-46px)', opacity: 0 }, { transform: 'none', opacity: 1 }], 620, out, 640);
  go(bar, [{ transform: 'scaleX(0)' }, { transform: 'scaleX(.72)' }], min * .8, 'cubic-bezier(.3,.6,.3,1)');
  await Promise.all([max, wait(min * .75)]);
  go(bar, [{ transform: 'scaleX(1)' }], 380);
  go(logo, [{ transform: 'translateX(41%)' }, { transform: 'none' }], 900, io);
  el.querySelectorAll('.ltr').forEach((l, i) => go(l, [{ transform: 'translateY(272px)' }, { transform: 'none' }], 780, out, 240 + i * 42));
  await wait(1380);
  const t = document.querySelector('header .logo svg').getBoundingClientRect(), f = logo.getBoundingClientRect();
  $('.loader-in').style.transformOrigin = '0 0';
  const b = $('.loader-in').getBoundingClientRect(), s = t.width / f.width;
  go(bar, [{ opacity: 1 }, { opacity: 0 }], 240, 'linear');
  go($('.loader-in'), [{ transform: 'none' }, { transform: `translate(${t.left - b.left - (f.left - b.left) * s}px,${t.top - b.top - (f.top - b.top) * s}px) scale(${s})` }], 1000, 'cubic-bezier(.76,0,.18,1)');
  go($('.loader-bg'), [{ opacity: 1 }, { opacity: 0 }], 900, 'ease', 260);
  el.style.pointerEvents = 'none';
  await wait(420); onReveal(); root.classList.add('ready');
  await wait(640); root.classList.add('logo-in'); el.remove();
};
