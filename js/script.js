/* ==========================================================================
   LA CONGOLAISE — interactions
   ========================================================================== */
(function () {
  'use strict';

  /* ---------- Header : ombre au scroll ---------- */
  const header = document.getElementById('header');
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 10);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- Menu burger (mobile) ---------- */
  const burger = document.getElementById('burger');
  const nav = document.getElementById('nav');
  const closeNav = () => { nav.classList.remove('open'); burger.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); };
  burger.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    burger.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', String(open));
  });
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', closeNav));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeNav(); });

  /* ---------- Lien de nav actif selon la section ---------- */
  const navLinks = [...document.querySelectorAll('.nav-link')];
  const sections = navLinks
    .map(l => document.querySelector(l.getAttribute('href')))
    .filter(Boolean);
  const navObserver = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) {
        const id = '#' + en.target.id;
        navLinks.forEach(l => l.classList.toggle('active', l.getAttribute('href') === id));
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  sections.forEach(s => navObserver.observe(s));

  /* ---------- Animations au scroll ---------- */
  const revealEls = document.querySelectorAll(
    '.service-card, .dish, .review, .about-media, .about-text, .feature-media, .feature-text, .gallery-item, .section-head'
  );
  revealEls.forEach(el => el.classList.add('reveal'));
  const revealObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach((en, i) => {
      if (en.isIntersecting) {
        en.target.style.transitionDelay = (en.target.classList.contains('dish') || en.target.classList.contains('gallery-item'))
          ? `${(i % 4) * 70}ms` : '0ms';
        en.target.classList.add('in');
        obs.unobserve(en.target);
      }
    });
  }, { threshold: 0.12 });
  revealEls.forEach(el => revealObserver.observe(el));

  /* ---------- Placeholders : si une photo manque, SVG dégradé + nom du plat ----------
     On remplace seulement la SOURCE de l'image par un SVG généré : l'élément <img>
     conserve donc exactement sa taille et son positionnement (hero, cartes, galerie). */
  const escapeXml = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const wrapLabel = label => {
    const words = label.split(' ');
    const lines = [];
    let line = '';
    words.forEach(w => {
      if ((line + ' ' + w).trim().length > 20) { lines.push(line.trim()); line = w; }
      else { line = (line + ' ' + w).trim(); }
    });
    if (line) lines.push(line.trim());
    return lines.slice(0, 3);
  };
  const fallbackSVG = label => {
    const lines = wrapLabel(label);
    const startY = 300 - (lines.length - 1) * 24;
    const tspans = lines.map((l, i) =>
      `<tspan x='400' y='${startY + i * 48}'>${escapeXml(l)}</tspan>`).join('');
    const svg =
      `<svg xmlns='http://www.w3.org/2000/svg' width='800' height='600'>` +
      `<defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'>` +
      `<stop offset='0' stop-color='#2a2620'/><stop offset='0.6' stop-color='#151515'/>` +
      `<stop offset='1' stop-color='#b9851a'/></linearGradient></defs>` +
      `<rect width='800' height='600' fill='url(#g)'/>` +
      `<text x='400' y='205' font-size='60' text-anchor='middle'>📷</text>` +
      `<text font-family='Montserrat, Arial, sans-serif' font-size='34' font-weight='700' ` +
      `fill='#e6a91e' text-anchor='middle'>${tspans}</text></svg>`;
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  };
  document.querySelectorAll('img.ph').forEach(img => {
    img.addEventListener('error', function handle() {
      if (img.dataset.fallback) return; // évite toute boucle
      img.dataset.fallback = '1';
      img.src = fallbackSVG(img.getAttribute('data-label') || 'Photo à venir');
    }, { once: true });
    // force le déclenchement si déjà cassée (cache)
    if (img.complete && img.naturalWidth === 0) img.dispatchEvent(new Event('error'));
  });

  /* ---------- Lightbox galerie ---------- */
  const lb = document.createElement('div');
  lb.className = 'lightbox';
  lb.innerHTML = '<button class="lightbox-close" aria-label="Fermer">×</button><img alt="" />';
  document.body.appendChild(lb);
  const lbImg = lb.querySelector('img');
  const openLb = src => { lbImg.src = src; lb.classList.add('open'); document.body.style.overflow = 'hidden'; };
  const closeLb = () => { lb.classList.remove('open'); document.body.style.overflow = ''; };
  document.getElementById('galleryGrid')?.addEventListener('click', e => {
    const img = e.target.closest('.gallery-item img');
    if (img && img.tagName === 'IMG') openLb(img.src);
  });
  lb.addEventListener('click', e => { if (e.target === lb || e.target.classList.contains('lightbox-close')) closeLb(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLb(); });

  /* ---------- Filtres de la carte ---------- */
  const filters = document.querySelectorAll('.filter');
  const carteCats = document.querySelectorAll('.carte-cat');
  filters.forEach(f => f.addEventListener('click', () => {
    filters.forEach(x => x.classList.remove('active'));
    f.classList.add('active');
    const cat = f.dataset.filter;
    carteCats.forEach(c => {
      c.style.display = (cat === 'all' || c.dataset.cat === cat) ? '' : 'none';
    });
  }));

  /* ---------- Horaires : surligne le jour actuel ---------- */
  const today = new Date().getDay(); // 0=dim … 6=sam
  const todayRow = document.querySelector(`#hoursTable tr[data-day="${today}"]`);
  if (todayRow) todayRow.classList.add('today');

  /* ---------- Année footer ---------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Formulaire de réservation (Formspree) ---------- */
  const form = document.getElementById('reserveForm');
  const status = document.getElementById('formStatus');
  if (form) {
    form.addEventListener('submit', async e => {
      // Si le lien Formspree n'est pas encore configuré, on évite l'envoi.
      const action = form.getAttribute('action') || '';
      if (action.includes('YOUR_FORM_ID')) {
        e.preventDefault();
        status.textContent = '⚙️ Formulaire en cours de configuration — ajoutez votre lien Formspree.';
        status.className = 'form-status err';
        return;
      }
      e.preventDefault();
      status.textContent = 'Envoi en cours…';
      status.className = 'form-status';
      try {
        const res = await fetch(action, {
          method: 'POST',
          body: new FormData(form),
          headers: { Accept: 'application/json' }
        });
        if (res.ok) {
          form.reset();
          status.textContent = '✅ Merci ! Votre demande a bien été envoyée. Nous vous recontactons rapidement.';
          status.className = 'form-status ok';
        } else {
          throw new Error('http');
        }
      } catch (err) {
        status.textContent = '❌ Une erreur est survenue. Appelez-nous au 09 88 45 87 89.';
        status.className = 'form-status err';
      }
    });
  }
})();
