/* Yalla Website: extra motion (scroll fill, grow-in, velocity skew, hero parallax, cursor ring).
   Loaded after each page's main script. Respects reduced motion. */
(function () {
  const RMQ = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const Q = s => [...document.querySelectorAll(s)];
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  if (RMQ) return;

  /* 1. paragraphs light up word by word as you scroll */
  const FILL = '.sh .lead, .chero .lead, .end .lead, .sintro p';
  function fxSplit() {
    Q(FILL).forEach(el => {
      if (el.querySelector('.fw')) return;
      const words = el.textContent.split(/(\s+)/);
      el.textContent = '';
      words.forEach(w => { if (!w) return; if (/^\s+$/.test(w)) { el.appendChild(document.createTextNode(w)); return; }
        const s = document.createElement('span'); s.className = 'fw'; s.textContent = w; el.appendChild(s); });
      el.classList.add('fill');
    });
  }
  window.fxSplit = fxSplit;
  if (typeof window.render === 'function') { const r0 = window.render; window.render = function () { r0.apply(this, arguments); fxSplit(); }; }
  fxSplit();

  /* pointer position (-1..1) for gentle 3D tilt on desktop */
  let pmx = 0, pmxT = 0;
  addEventListener('pointermove', e => { if (e.pointerType === 'mouse') pmxT = e.clientX / innerWidth * 2 - 1; }, { passive: true });

  /* 2. scroll speed bends the marquees a little */
  let lastY = scrollY, lastT = performance.now(), vel = 0, skew = 0;

  /* 3. main loop */
  function frame() {
    const vh = innerHeight, y = scrollY, t = performance.now();
    vel = (y - lastY) / Math.max(1, t - lastT); lastY = y; lastT = t;
    pmx += (pmxT - pmx) * .06;
    skew += (clamp(vel * -4, -8, 8) - skew) * .12;
    Q('.mq, .lmq').forEach(m => { m.style.transform = `skewX(${skew.toFixed(2)}deg)`; });

    Q('.fill').forEach(el => {
      const r = el.getBoundingClientRect(); if (r.bottom < -50 || r.top > vh + 50) return;
      const p = clamp((vh * .92 - r.top) / (r.height + vh * .38)), ws = el.querySelectorAll('.fw'), n = ws.length;
      ws.forEach((w, i) => { w.style.opacity = (.22 + .78 * clamp(p * 1.3 * n - i)).toFixed(3); });
    });

    Q('[data-grow]').forEach(el => {
      const r = el.getBoundingClientRect(); if (r.bottom < -100 || r.top > vh + 100) return;
      const k = clamp((vh - r.top) / (vh * .75)), e = 1 - Math.pow(1 - k, 3);
      el.style.transform = `scale(${(.9 + .1 * e).toFixed(4)})`;
      el.style.opacity = (.35 + .65 * e).toFixed(3);
    });

    const hero = document.getElementById('hero');
    if (hero && y < vh * 1.2) {
      const h1 = hero.querySelectorAll('h1 .l');
      h1.forEach((l, i) => { l.style.transform = `translateY(${(-y * (.18 - i * .07)).toFixed(1)}px)`; l.style.opacity = clamp(1 - y / (vh * .75)).toFixed(3); });
      const row = hero.querySelector('.htop>div:first-child .lead'); if (row) { row.style.transform = `translateY(${(-y * .06).toFixed(1)}px)`; row.style.opacity = clamp(1 - y / (vh * .6)).toFixed(3); }
    }

    if (innerWidth > 900) Q('[data-pard]').forEach(el => { const r = el.parentElement.getBoundingClientRect(), k = clamp((vh - r.top) / (vh + r.height)); el.style.transform = `translateY(${((k - .5) * +el.dataset.pard).toFixed(1)}px)`; });
    else Q('[data-pard]').forEach(el => { el.style.transform = ''; });

    /* the wall leans toward the pointer */
    const wg = document.getElementById('wgrid'); if (wg) wg.style.setProperty('--ry', (pmx * 6).toFixed(2) + 'deg');
    /* process: 4 steps play while the section is locked */
    const pr = document.getElementById('process');
    if (pr && pr.classList.contains('proc')) { const r = pr.getBoundingClientRect();
      if (r.bottom > 0 && r.top < vh) {
        const p = clamp(-r.top / (pr.offsetHeight - vh)), act = Math.min(3, Math.floor(p * 4.0001));
        const pb = document.getElementById('pbar'); if (pb) pb.style.transform = `scaleY(${p.toFixed(4)})`;
        document.querySelectorAll('#steps .st').forEach((s, i) => { s.classList.toggle('on', i <= act); s.classList.toggle('cur', i === act); });
        document.querySelectorAll('#wbody .wb').forEach(m => m.classList.toggle('show', +m.dataset.s <= act));
      } }

    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  /* 3b. swipe rows on phones: the card in the middle is fully visible, the ones at the sides fade and shrink */
  function fadeRow(row) {
    if (row.scrollWidth <= row.clientWidth + 2) { [...row.children].forEach(c => { c.style.opacity = ''; c.style.scale = ''; c.classList.remove('hfade'); }); return; }
    const rr = row.getBoundingClientRect(), mid = rr.left + rr.width / 2;
    [...row.children].forEach(c => { const r = c.getBoundingClientRect(), d = clamp(Math.abs(r.left + r.width / 2 - mid) / (rr.width * .7));
      c.classList.add('hfade'); c.style.opacity = (1 - .75 * d).toFixed(3); c.style.scale = (1 - .08 * d).toFixed(4);
      if (d < .5) c.classList.add('in'); });
  }
  const rows = Q('.trio, .spx');
  rows.forEach(row => { let q = 0; row.addEventListener('scroll', () => { if (!q) q = requestAnimationFrame(() => { q = 0; fadeRow(row); }); }, { passive: true }); });
  addEventListener('resize', () => rows.forEach(fadeRow));
  rows.forEach(fadeRow); setTimeout(() => rows.forEach(fadeRow), 300);

  /* 3c. cards lean toward the pointer */
  if (matchMedia('(pointer:fine)').matches) {
    document.addEventListener('pointermove', e => { const c = e.target.closest && e.target.closest('[data-tilt]');
      Q('[data-tilt].tl').forEach(x => { if (x !== c) { x.classList.remove('tl'); x.style.transform = ''; } });
      if (!c) return; const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      c.classList.add('tl'); c.style.transform = `perspective(900px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 6).toFixed(2)}deg) translateY(-4px)`; }, { passive: true });
  }

  /* 4. cursor ring that follows the mouse and grows over things you can click */
  if (matchMedia('(pointer:fine)').matches) {
    const dot = document.createElement('div'), ring = document.createElement('div');
    dot.className = 'cdot'; ring.className = 'cring'; document.body.append(ring, dot);
    let mx = -100, my = -100, rx = -100, ry = -100;
    addEventListener('pointermove', e => { mx = e.clientX; my = e.clientY; dot.style.transform = `translate(${mx}px,${my}px)`;
      const hot = e.target.closest && e.target.closest('a,button,.card,.ct,.lg,summary,.q,.sx,label,input');
      ring.classList.toggle('hot', !!hot); ring.classList.toggle('vid', !!(e.target.closest && e.target.closest('.card,.vv,.browser,.phone,.reel,.sx,.wcol figure'))); });
    addEventListener('pointerdown', () => ring.classList.add('down')); addEventListener('pointerup', () => ring.classList.remove('down'));
    document.addEventListener('mouseleave', () => { mx = my = -100; });
    (function loop() { rx += (mx - rx) * .18; ry += (my - ry) * .18; ring.style.transform = `translate(${rx.toFixed(1)}px,${ry.toFixed(1)}px)`; requestAnimationFrame(loop); })();
  }
})();
