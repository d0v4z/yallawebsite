/* Yalla Website: shared UI for every page.
   Loader, nav + menu (pages, languages, theme), footer, languages, WhatsApp links, tracking, reveals.
   Each page calls YUI.start(render) where render() fills its dynamic content in the current language. */
(function () {
  const S = document.currentScript, B = (S && S.dataset.base) || '';
  const Y = window.YW = Object.assign({
    wa: '96171127767',           // WhatsApp, international format without +
    phone: '+961 71 127 767',
    insta: 'yallawebsite',
    discord: 'https://discord.gg/WcRhWrHvwY',
    clarity: '',                 // Microsoft Clarity project ID (free heatmaps + recordings)
    leadEndpoint: ''             // optional: a form endpoint (e.g. Formspree) that also receives booking + "text me" requests as JSON
  }, window.YW || {});
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const H = document.documentElement, RM = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- languages ---------- */
  const LANGS = [['en', 'English'], ['ar', 'العربية'], ['fr', 'Français'], ['es', 'Español'], ['de', 'Deutsch']];
  const FLAG = {
    en: '<svg viewBox="0 0 60 30" preserveAspectRatio="xMidYMid slice"><clipPath id="fgb"><path d="M30 15h30v15zv15H0zH0V0zV0h30z"/></clipPath><path d="M0 0v30h60V0z" fill="#012169"/><path d="M0 0l60 30m0-30L0 30" stroke="#fff" stroke-width="6"/><path d="M0 0l60 30m0-30L0 30" clip-path="url(#fgb)" stroke="#C8102E" stroke-width="4"/><path d="M30 0v30M0 15h60" stroke="#fff" stroke-width="10"/><path d="M30 0v30M0 15h60" stroke="#C8102E" stroke-width="6"/></svg>',
    ar: '<svg viewBox="0 0 30 20" preserveAspectRatio="xMidYMid slice"><rect width="30" height="20" fill="#ED1C24"/><rect y="5" width="30" height="10" fill="#fff"/><path d="M15 5.6l3 3.3h-1.3l2.5 2.6h-1.7l2.4 2.4H10.1l2.4-2.4h-1.7l2.5-2.6h-1.3z" fill="#00A651"/><rect x="14.4" y="13.9" width="1.2" height="1.1" fill="#00A651"/></svg>',
    fr: '<svg viewBox="0 0 3 2" preserveAspectRatio="xMidYMid slice"><rect width="1" height="2" fill="#002654"/><rect x="1" width="1" height="2" fill="#fff"/><rect x="2" width="1" height="2" fill="#CE1126"/></svg>',
    es: '<svg viewBox="0 0 4 4" preserveAspectRatio="xMidYMid slice"><rect width="4" height="4" fill="#AA151B"/><rect y="1" width="4" height="2" fill="#F1BF00"/></svg>',
    de: '<svg viewBox="0 0 5 3" preserveAspectRatio="xMidYMid slice"><rect width="5" height="1" fill="#000"/><rect y="1" width="5" height="1" fill="#DD0000"/><rect y="2" width="5" height="1" fill="#FFCE00"/></svg>'
  };
  window.YWI18N = window.YWI18N || {};
  let lang = 'en';
  try { lang = localStorage.getItem('yw-lang') || 'en'; } catch (e) {}
  if (!LANGS.some(l => l[0] === lang)) lang = 'en';
  const miss = window.YWMISS = new Set();
  /* t(en, ar): Arabic is written next to the English; other languages come from assets/i18n/<lang>.js */
  function t(en, ar) {
    if (lang === 'ar') return ar != null ? ar : en;
    if (lang === 'en') return en;
    const d = window.YWI18N[lang], v = d && d[en];
    if (v == null) { miss.add(en); return en; }
    return v;
  }
  window.L = t;
  window.AR = () => lang === 'ar';
  const loadDict = l => new Promise(r => { if (l === 'en' || l === 'ar' || window.YWI18N[l]) return r();
    const s = document.createElement('script'); s.src = B + 'assets/i18n/' + l + '.js?v=12'; s.onload = s.onerror = () => r(); document.head.appendChild(s); });

  function applyStatic() {
    H.lang = lang; H.dir = lang === 'ar' ? 'rtl' : 'ltr';
    $$('[data-ar]').forEach(e => { if (e.dataset.en == null) e.dataset.en = e.textContent; e.textContent = t(e.dataset.en, e.dataset.ar); });
    $$('[data-arh]').forEach(e => { if (e.dataset.enh == null) e.dataset.enh = e.innerHTML.trim(); e.innerHTML = t(e.dataset.enh, e.dataset.arh); e.classList.remove('in'); });
    $$('[data-ph]').forEach(e => { e.placeholder = t(e.dataset.ph, e.dataset.phAr); });
    $$('[data-al]').forEach(e => { e.setAttribute('aria-label', t(e.dataset.al, e.dataset.alAr)); });
    $$('.lbtn .fl').forEach(f => f.innerHTML = FLAG[lang]);
    $$('[data-lang]').forEach(b => b.classList.toggle('on', b.dataset.lang === lang));
    if (document.title && H.dataset.t) document.title = t(H.dataset.t, H.dataset.tAr);
  }
  let pageRender = () => {};
  async function setLang(l, user) {
    if (!LANGS.some(x => x[0] === l)) l = 'en';
    await loadDict(l); lang = l;
    try { localStorage.setItem('yw-lang', l); } catch (e) {}
    applyStatic(); pageRender(); after();
    if (user) track('language_switch', { to: l });
  }

  /* ---------- theme ---------- */
  const ICO_SUN = '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M18.7 5.3l-1.4 1.4M6.7 17.3l-1.4 1.4"/></svg>';
  const ICO_MOON = '<svg viewBox="0 0 24 24"><path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11z"/></svg>';
  const theme = () => H.dataset.theme === 'light' ? 'light' : 'dark';
  function setTheme(m) { H.classList.add('tswap'); H.dataset.theme = m; try { localStorage.setItem('yw-theme', m); } catch (e) {}
    $$('.thm').forEach(b => { b.innerHTML = m === 'light' ? ICO_MOON : ICO_SUN; b.setAttribute('aria-label', m === 'light' ? 'Dark mode' : 'Light mode'); });
    const mt = $('meta[name=theme-color]'); if (mt) mt.content = m === 'light' ? '#f5f3ef' : '#0a0a0b';
    setTimeout(() => H.classList.remove('tswap'), 450); }

  /* ---------- shared bits ---------- */
  const MARK = (cls = '') => `<svg class="mk ${cls}" viewBox="0 0 64 64" aria-hidden="true"><rect class="mk-bg" width="64" height="64" rx="15"/><path class="mk-a" d="M17 14 31 31"/><path class="mk-b" d="M47 12 27 53"/><circle class="mk-d" cx="46" cy="49" r="6"/></svg>`;
  const WA = '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.6 0-3.1-.4-4.4-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1-.7-.3-1.4-.7-2-1.3a7.5 7.5 0 0 1-1.4-1.7c-.1-.2 0-.4.1-.5l.4-.4.3-.4v-.4l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.6.3-.2.2-.8.8-.8 2s.8 2.3 1 2.5c.1.2 1.7 2.6 4.1 3.6 1.5.6 2.1.7 2.8.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2l-.6-.2z"/></svg>';
  const DC = '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M19.3 5.3A16.6 16.6 0 0 0 15.2 4l-.5 1a15.4 15.4 0 0 0-5.4 0l-.5-1a16.5 16.5 0 0 0-4.1 1.3C2.1 9.2 1.4 13 1.7 16.7a16.7 16.7 0 0 0 5 2.5l1.1-1.7c-.6-.2-1.2-.5-1.7-.8l.4-.3a11.9 11.9 0 0 0 10.2 0l.4.3c-.5.3-1.1.6-1.7.8l1.1 1.7a16.6 16.6 0 0 0 5-2.5c.4-4.3-.7-8-2.2-11.4zM8.7 14.4c-1 0-1.8-.9-1.8-2s.8-2 1.8-2 1.8.9 1.8 2-.8 2-1.8 2zm6.6 0c-1 0-1.8-.9-1.8-2s.8-2 1.8-2 1.8.9 1.8 2-.8 2-1.8 2z"/></svg>';
  const IG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".7" fill="currentColor"/></svg>';
  const PH = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg>';
  const ARW = '<svg class="ar flip" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  window.YICO = { WA, IG, PH, ARW, MARK };
  const P = {
    home: B + 'index.html', work: B + 'index.html#work', clients: B + 'clients/index.html', special: B + 'special/index.html',
    services: B + 'index.html#services', process: B + 'index.html#process', faq: B + 'index.html#faq', contact: B + 'contact/index.html', booking: B + 'booking/index.html'
  };
  window.YP = P;
  const here = (location.pathname.match(/\/(clients|special|booking|contact)\//) || [])[1] || 'home';
  const MENU = [
    ['home', 'Home', 'الرئيسية'], ['work', 'Work', 'أعمالنا'], ['clients', 'Clients', 'زبائننا'], ['special', 'Special work', 'شغل مميّز'],
    ['services', 'Services', 'خدماتنا'], ['process', 'Process', 'كيف نشتغل'], ['faq', 'FAQ', 'أسئلة'], ['contact', 'Contact', 'تواصل معنا']
  ];

  function langList(cls) { return `<ul class="${cls}" role="listbox">${LANGS.map(l => `<li><button type="button" data-lang="${l[0]}" role="option" lang="${l[0]}"><span class="fl">${FLAG[l[0]]}</span><span>${l[1]}</span></button></li>`).join('')}</ul>`; }

  function chrome() {
    const top = $('#ui-top'); if (top) top.outerHTML = `
<header class="nav" id="nav"><div class="prog" id="prog"></div><div class="wrap">
  <a class="logo" href="${P.home}" aria-label="Yalla Website">${MARK()}<span>Yalla Website</span></a>
  <div class="pill glass">
    <button class="mbtn" id="mbtn" type="button" aria-expanded="false" aria-controls="menu"><i></i><span data-ar="القائمة">Menu</span></button>
    <button class="thm" type="button"></button>
    <div class="ldd"><button class="lbtn" type="button" aria-haspopup="listbox" aria-expanded="false" data-al="Language" data-al-ar="اللغة"><span class="fl"></span><svg class="chev" viewBox="0 0 24 24"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button>${langList('lmenu')}</div>
  </div>
  <div class="r"><a class="btn or mag" href="${P.booking}" data-go="nav"><span data-ar="ابدأ مشروعك">Get started</span></a></div>
</div></header>
<div class="menu" id="menu" aria-hidden="true"><div class="wrap mgrid">
  <nav class="mlinks">${MENU.map((m, k) => `<a href="${P[m[0]]}" style="--i:${k}"${m[0] === here ? ' aria-current="page"' : ''}><small>0${k + 1}</small><b data-ar="${m[2]}">${m[1]}</b></a>`).join('')}</nav>
  <aside class="mside">
    <div class="mcard"><span class="ey" data-ar="عندك مشروع؟">Have a project?</span><h3 data-ar="خلّينا نحكي.">Let’s talk.</h3>
      <a class="btn or" href="${P.booking}" data-go="menu"><span data-ar="احجز مكالمة">Book a call</span>${ARW}</a>
      <a class="btn gh" data-wa="menu" target="_blank" rel="noopener">${WA}<span data-ar="راسلنا على واتساب">WhatsApp us</span></a></div>
    <div class="mrow"><span class="ey" data-ar="اللغة">Language</span>${langList('mlangs')}</div>
    <div class="mrow"><span class="ey" data-ar="المظهر">Theme</span><div class="tseg"><button type="button" data-th="dark">${ICO_MOON}<span data-ar="داكن">Dark</span></button><button type="button" data-th="light">${ICO_SUN}<span data-ar="فاتح">Light</span></button></div></div>
    <div class="msoc"><a data-ig="menu" target="_blank" rel="noopener" dir="ltr">${IG}@yallawebsite</a><a href="tel:+${Y.wa}" dir="ltr">${PH}${Y.phone}</a><a href="${Y.discord}" data-dc="menu" target="_blank" rel="noopener">${DC}<span data-ar="انضم لديسكورد">Join our Discord</span></a></div>
  </aside>
</div></div>`;
    const mini = $('#ui-mini'); if (mini) mini.outerHTML = `
<header class="bkh"><div class="prog" id="prog" style="display:none"></div>
  <a class="logo" href="${P.home}" aria-label="Yalla Website">${MARK()}<span>Yalla Website</span></a>
  <div class="bkr"><span class="bkc" id="bkc" dir="ltr"></span><button class="thm" type="button"></button>
    <div class="ldd"><button class="lbtn" type="button" aria-haspopup="listbox" aria-expanded="false" data-al="Language" data-al-ar="اللغة"><span class="fl"></span><svg class="chev" viewBox="0 0 24 24"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button>${langList('lmenu')}</div>
    <a class="bkx" href="${P.home}" data-al="Close" data-al-ar="إغلاق"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></a></div>
</header>`;
    const ft = $('#ui-foot'); if (ft) ft.outerHTML = `
<footer class="ft" id="ft"><div class="wrap">
  <div class="fgrid">
    <div class="fl1"><h2 data-arh="يلّا نبني<br>شي بيبيع.">Let’s build something<br>that sells.</h2>
      <a class="fwa" data-wa="footer" target="_blank" rel="noopener" dir="ltr">${Y.phone}</a>
      <p data-ar="منرد عادةً بنفس اليوم.">We usually reply the same day.</p></div>
    <div class="fglow" aria-hidden="true"><svg viewBox="-20 -20 104 104"><defs><filter id="fgl" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.2"/></filter><linearGradient id="fgr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffb37a"/><stop offset="1" stop-color="#ff5a1f"/></linearGradient></defs>
      <g class="gl" filter="url(#fgl)"><path d="M17 14 31 31"/><path d="M47 12 27 53"/></g>
      <g class="gs"><path d="M17 14 31 31"/><path d="M47 12 27 53"/></g>
      <path class="gt" d="M47 12 27 53"/><circle class="gd" cx="46" cy="49" r="5.5"/></svg></div>
    <nav class="fcols">
      <div><b data-ar="صفحات">Pages</b>${['work', 'clients', 'special', 'services', 'contact', 'booking'].map(k => { const m = MENU.find(x => x[0] === k) || ['booking', 'Book a call', 'احجز مكالمة']; return `<a href="${P[k]}" data-ar="${m[2]}">${m[1]}</a>`; }).join('')}</div>
      <div><b data-ar="شو منعمل">What we do</b><a href="${P.services}" data-ar="مواقع">Websites</a><a href="${P.services}" data-ar="متاجر أونلاين">Online stores</a><a href="${P.services}" data-ar="متاجر Shopify">Shopify stores</a><a href="${P.services}" data-ar="أنظمة طلبات">Ordering systems</a><a href="${P.services}" data-ar="هوية وبراندينغ">Branding</a><a href="${P.services}" data-ar="تصوير فيديو">Filming</a><a href="${P.services}" data-ar="مونتاج فيديو">Video editing</a></div>
      <div><b data-ar="تابعنا">Follow us</b><div class="fsoc"><a data-ig="footer" target="_blank" rel="noopener" aria-label="Instagram">${IG}</a><a data-wa="footer" target="_blank" rel="noopener" aria-label="WhatsApp">${WA}</a><a href="tel:+${Y.wa}" aria-label="Call">${PH}</a><a href="${Y.discord}" data-dc="footer" target="_blank" rel="noopener" aria-label="Discord">${DC}</a></div></div>
    </nav>
  </div>
  <div class="fbot"><span data-ar="© ٢٠٢٦ يالا وبسايت · صُنع في لبنان">© 2026 Yalla Website · Made in Lebanon</span>
    <a class="btn wt mag" data-wa="footer" target="_blank" rel="noopener"><span data-ar="راسلنا">Message us</span></a>
    <div class="fflags">${LANGS.map(l => `<button type="button" data-lang="${l[0]}" aria-label="${l[1]}" title="${l[1]}"><span class="fl">${FLAG[l[0]]}</span></button>`).join('')}</div></div>
</div></footer>`;
  }

  /* ---------- WhatsApp / tracking ---------- */
  const TOPIC = { web: ['a website', 'موقع'], store: ['an online store', 'متجر أونلاين'], shopify: ['a Shopify store', 'متجر Shopify'], video: ['video editing', 'مونتاج فيديو'], promo: ['a promo video', 'فيديو إعلاني'], brand: ['branding', 'هوية وبراندينغ'], film: ['filming a video', 'تصوير فيديو'], menu: ['a QR menu', 'منيو QR'], order: ['an ordering system', 'نظام طلبات'], admin: ['an admin panel', 'لوحة تحكم'] };
  function waMsg(k) { const tp = TOPIC[k];
    if (!tp) return t('Hi Yalla Website! I want to talk about a project for my business.\nBusiness name: \nInstagram: ', 'مرحبا يالا وبسايت! بدي احكي عن مشروع لشغلي.\nاسم الشغل: \nحساب إنستغرام: ');
    return lang === 'ar' ? `مرحبا يالا وبسايت! مهتم بـ${tp[1]} لشغلي.\nاسم الشغل: \nنوع الشغل: \nحساب إنستغرام: ` : t('Hi Yalla Website! I’m interested in {x} for my business.\nBusiness name: \nType of business: \nInstagram: ').replace('{x}', t(tp[0])); }
  const waLink = text => 'https://wa.me/' + Y.wa + '?text=' + encodeURIComponent(text);
  function links() { $$('[data-wa]').forEach(a => a.href = waLink(waMsg(a.dataset.wa))); $$('[data-ig]').forEach(a => a.href = 'https://www.instagram.com/' + Y.insta + '/'); }
  function track(name, data) { try { window.clarity && clarity('event', name); window.gtag && gtag('event', name, data || {}); (window.dataLayer = window.dataLayer || []).push(Object.assign({ event: name }, data || {})); } catch (e) {} }
  document.addEventListener('click', e => { const a = e.target.closest('[data-wa],[data-ig],[data-dc],a[href^="tel:"],[data-go]'); if (!a) return;
    if (a.dataset.dc) return track('discord_click', { where: a.dataset.dc });
    track(a.dataset.wa ? 'whatsapp_click' : a.dataset.ig ? 'instagram_click' : a.dataset.go ? 'booking_click' : 'call_click', { where: a.dataset.wa || a.dataset.ig || a.dataset.go || 'contact' }); }, true);
  /* send a lead: to the optional endpoint (silently) */
  function sendLead(kind, data) { track('lead_' + kind); if (!Y.leadEndpoint) return Promise.resolve(false);
    return fetch(Y.leadEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(Object.assign({ kind, lang, page: location.href }, data)) }).then(r => r.ok).catch(() => false); }

  /* ---------- reveal + split headings ---------- */
  function split(el) {
    const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), nodes = [];
    while (w.nextNode()) nodes.push(w.currentNode);
    nodes.forEach(tn => { const f = document.createDocumentFragment();
      tn.textContent.split(/(\s+)/).forEach(p => { if (!p) return; if (/^\s+$/.test(p)) { f.appendChild(document.createTextNode(p)); return; }
        const o = document.createElement('span'); o.className = 'w'; const i = document.createElement('span'); i.textContent = p; o.appendChild(i); f.appendChild(o); });
      tn.replaceWith(f); });
    el.querySelectorAll('.w>span').forEach((s, k) => s.style.setProperty('--i', k));
  }
  let io;
  function observe() {
    io && io.disconnect();
    io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); e.target.dispatchEvent(new Event('reveal')); } }), { threshold: .12, rootMargin: '0px 0px -6% 0px' });
    $$('.rv:not(.in),.sp:not(.in),#ft:not(.in)').forEach(e => io.observe(e));
  }
  const vio = new IntersectionObserver(es => es.forEach(e => { const v = e.target;
    if (e.isIntersecting) { if (!v.src) { v.src = v.dataset.src; } v.play().catch(() => {}); } else if (v.src) v.pause(); }), { rootMargin: '200px 0px' });
  function videos() { $$('video[data-src]').forEach(v => { if (!v.dataset.obs) { v.dataset.obs = 1; vio.observe(v); } }); }
  function after() { $$('.sp').forEach(el => { if (!el.querySelector('.w')) split(el); }); links(); observe(); videos(); window.fxSplit && window.fxSplit(); window.dispatchEvent(new Event('yw:render')); }

  /* ---------- menu + dropdown ---------- */
  function wire() {
    const mb = $('#mbtn');
    const menuOpen = o => { document.body.classList.toggle('open', o); document.body.classList.toggle('lock', o); mb && mb.setAttribute('aria-expanded', o); $('#menu') && $('#menu').setAttribute('aria-hidden', !o); if (o) track('menu_open'); };
    window.YMenu = menuOpen;
    if (mb) mb.onclick = () => menuOpen(!document.body.classList.contains('open'));
    $$('#menu .mlinks a, #menu .mcard a').forEach(a => a.addEventListener('click', () => menuOpen(false)));
    const dd = $('.ldd'), lb = $('.lbtn');
    if (lb) lb.onclick = e => { e.stopPropagation(); const o = !dd.classList.contains('on'); dd.classList.toggle('on', o); lb.setAttribute('aria-expanded', o); };
    document.addEventListener('click', e => { if (dd && !e.target.closest('.ldd')) { dd.classList.remove('on'); lb && lb.setAttribute('aria-expanded', false); }
      const b = e.target.closest('[data-lang]'); if (b) { dd && dd.classList.remove('on'); setLang(b.dataset.lang, true); }
      const th = e.target.closest('.thm,[data-th]'); if (th) { setTheme(th.dataset.th || (theme() === 'light' ? 'dark' : 'light')); track('theme_switch', { to: theme() }); } });
    addEventListener('keydown', e => { if (e.key === 'Escape') { menuOpen(false); dd && dd.classList.remove('on'); } });
    /* nav hides on scroll down, progress bar */
    let lastY = scrollY, q = 0;
    const tick = () => { q = 0; const y = scrollY, nav = $('#nav'); if (!nav) return;
      const Hh = document.documentElement.scrollHeight - innerHeight; $('#prog').style.transform = `scaleX(${Math.min(1, Math.max(0, y / (Hh || 1)))})`;
      if (!document.body.classList.contains('open')) { if (y > lastY + 4 && y > 500) nav.classList.add('hide'); else if (y < lastY - 4 || y < 500) nav.classList.remove('hide'); }
      lastY = y; nav.classList.toggle('scd', y > 30); };
    addEventListener('scroll', () => { if (!q) q = requestAnimationFrame(tick); }, { passive: true }); tick();
    /* magnetic buttons */
    if (!RM && matchMedia('(pointer:fine)').matches) document.addEventListener('pointermove', e => { const b = e.target.closest && e.target.closest('.mag'); $$('.mag').forEach(m => { if (m !== b) m.style.translate = ''; });
      if (b) { const r = b.getBoundingClientRect(); b.style.translate = `${(e.clientX - r.left - r.width / 2) * .2}px ${(e.clientY - r.top - r.height / 2) * .28}px`; } });
  }

  /* ---------- loader ---------- */
  function loader() {
    if (!H.classList.contains('ld')) return;
    const d = document.createElement('div'); d.className = 'ldr'; d.setAttribute('aria-hidden', 'true');
    d.innerHTML = `<div class="ldin">${MARK('draw')}<div class="ldt"><span>Yalla</span> <span>Website</span></div></div><div class="ldbar"><i></i></div>`;
    document.body.prepend(d);
    const done = () => { if (d.classList.contains('out')) return; d.classList.add('out'); H.classList.remove('ld'); window.dispatchEvent(new Event('yw:loaded')); setTimeout(() => d.remove(), 1100); };
    const minT = RM ? 200 : 1650; const t0 = performance.now();
    const go = () => setTimeout(done, Math.max(0, minT - (performance.now() - t0)));
    if (document.readyState === 'complete') go(); else addEventListener('load', go);
    setTimeout(done, 3800);
    try { sessionStorage.setItem('yw-ld', '1'); } catch (e) {}
  }

  window.YUI = {
    t, track, waLink, waMsg, sendLead, setLang, links, after, FLAG, LANGS, lang: () => lang,
    start(render) { pageRender = render || (() => {});
      $$('[data-ar]').forEach(e => { if (e.dataset.en == null) e.dataset.en = e.textContent; }); $$('[data-arh]').forEach(e => { if (e.dataset.enh == null) e.dataset.enh = e.innerHTML.trim(); });
      setLang(lang); }
  };
  chrome(); loader(); setTheme(theme()); wire();
  (function (c) { if (!c) return; (function (w, d, tg, i) { w.clarity = w.clarity || function () { (w.clarity.q = w.clarity.q || []).push(arguments); }; const s = d.createElement(tg); s.async = 1; s.src = 'https://www.clarity.ms/tag/' + i; const y = d.getElementsByTagName(tg)[0]; y.parentNode.insertBefore(s, y); })(window, document, 'script', c); })(Y.clarity);
})();
