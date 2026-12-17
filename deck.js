// Boshqaruv: → / ← / bo'shliq / sichqoncha; F — to'liq ekran; raqam + Enter — o'sha slaydga o'tish.
// URL: #12 — 12-slayddan boshlash; ?static — animatsiyasiz (PNG olish uchun).
(function () {
  if (location.search.includes('static')) document.documentElement.classList.add('static');
  const S = [...document.querySelectorAll('.slide')];
  const nav = document.getElementById('nav'), bar = document.getElementById('bar');
  if (!S.length) return;
  // har bir kartochkaga bezak doiralari va muallif belgisini qo'shamiz (takror yozmaslik uchun)
  S.forEach(s => {
    const card = s.querySelector('.card');
    if (!card) return;
    if (!s.classList.contains('noblob')) card.insertAdjacentHTML('afterbegin', '<i class="blob b1"></i><i class="blob b2"></i><i class="blob b3"></i>');
    if (!s.classList.contains('nowho')) card.insertAdjacentHTML('afterbegin', '<div class="who"><img src="img/avatar.png" alt=""><span>Zebiniso<br>Yadgarova</span></div>');
  });
  // nuqtali diagramma: <div class="dots" data-count="120" data-hot="67">
  document.querySelectorAll('.dots').forEach(d => {
    const n = +d.dataset.count, hot = +d.dataset.hot;
    for (let k = 0; k < n; k++) { const e = document.createElement('i'); e.style.animationDelay = (0.7 + k * 0.008) + 's'; if (k === hot) e.className = 'hot'; d.appendChild(e); }
  });
  let i = Math.max(0, Math.min(S.length - 1, (parseInt(location.hash.slice(1)) || 1) - 1));
  let typed = '';
  function fit() { const k = Math.min(innerWidth / 960, innerHeight / 1080); S.forEach(s => s.style.transform = `scale(${k})`); }
  function show(n) {
    if (n < 0 || n >= S.length) return;
    const prev = S[i]; prev.classList.remove('on');
    if (n !== i && !document.documentElement.classList.contains('static')) { prev.classList.add('out'); setTimeout(() => prev.classList.remove('out'), 1100); }
    i = n; const s = S[i]; s.classList.remove('out');
    void s.offsetWidth; s.classList.add('on');           // animatsiya har safar qaytadan boshlanadi
    if (nav) nav.textContent = `${i + 1} / ${S.length}`;
    if (bar) bar.style.width = ((i + 1) / S.length * 100) + '%';
    try { history.replaceState(null, '', location.search + '#' + (i + 1)); } catch (e) {}
  }
  addEventListener('resize', fit);
  addEventListener('keydown', e => {
    if (['ArrowRight', 'PageDown', ' '].includes(e.key)) { e.preventDefault(); show(i + 1); }
    else if (['ArrowLeft', 'PageUp'].includes(e.key)) { e.preventDefault(); show(i - 1); }
    else if (e.key === 'Home') show(0);
    else if (e.key === 'End') show(S.length - 1);
    else if (e.key === 'f' || e.key === 'F') { try { const p = document.documentElement.requestFullscreen?.(); if (p && p.catch) p.catch(() => {}); } catch (e) {} }
    else if (/^\d$/.test(e.key)) typed += e.key;
    else if (e.key === 'Enter' && typed) { show(parseInt(typed) - 1); typed = ''; }
    else typed = '';
  });
  // ko'rinadigan Oldingi / Keyingi tugmalari
  const mk = (cls, txt, d) => { const b = document.createElement('button'); b.className = 'navbtn ' + cls; b.textContent = txt; b.setAttribute('aria-label', d > 0 ? 'Keyingi slayd' : 'Oldingi slayd'); b.addEventListener('click', e => { e.stopPropagation(); show(i + d); }); document.body.appendChild(b); };
  mk('prev', '‹', -1); mk('next', '›', 1);
  addEventListener('click', e => show(e.clientX > innerWidth / 3 ? i + 1 : i - 1));
  // klaviatura (→ / ←) darhol ishlashi uchun sahifaga fokus beramiz (artifact ichida ham)
  const grab = () => { try { window.focus(); } catch (e) {} };
  addEventListener('load', grab); document.addEventListener('pointerenter', grab, true); document.addEventListener('pointerdown', grab, true); grab();
  fit(); show(i);
})();
