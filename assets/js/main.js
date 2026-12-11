/* =========================================================
   STUDIO PERITALE VALENZA — main.js
   ========================================================= */
(function () {
  'use strict';

  const $  = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- header: scroll state + progress ---------- */
  const header = $('#site-header');
  const progress = $('#scroll-progress');
  const toTop = $('#to-top');
  let lastY = window.scrollY;

  function onScroll() {
    const y = window.scrollY;
    const down = y > lastY && y > 260;
    document.body.classList.toggle('scroll-down', down);
    lastY = y;
    if (header) header.classList.toggle('scrolled', y > 40);
    if (toTop) toTop.classList.toggle('show', y > 900);
    if (progress) {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = (h > 0 ? (y / h) * 100 : 0) + '%';
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (toTop) {
    toTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    });
  }

  /* ---------- active nav link ---------- */
  const navLinks = $$('.nav-desktop a');
  const sections = navLinks
    .map(a => $(a.getAttribute('href')))
    .filter(Boolean);

  // limpa o item ativo quando estamos no topo/hero
  window.addEventListener('scroll', () => {
    if (window.scrollY < 180) navLinks.forEach(a => a.classList.remove('active'));
  }, { passive: true });

  if ('IntersectionObserver' in window && sections.length) {
    const navObs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const id = '#' + entry.target.id;
        navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === id));
      });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });
    sections.forEach(s => navObs.observe(s));
  }

  /* ---------- hide floating WhatsApp while the form is on screen ---------- */
  const contactSection = $('#contatti');
  if (contactSection && 'IntersectionObserver' in window) {
    const contactObs = new IntersectionObserver(([entry]) => {
      document.body.classList.toggle('in-contact', entry.isIntersecting);
    }, { rootMargin: '-15% 0px -15% 0px', threshold: 0 });
    contactObs.observe(contactSection);
  }

  /* ---------- mobile menu ---------- */
  const toggle = $('#nav-toggle');
  const mobileMenu = $('#mobile-menu');

  function setMenu(open) {
    if (!toggle || !mobileMenu) return;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Chiudi il menu' : 'Apri il menu');
    mobileMenu.classList.toggle('open', open);
    mobileMenu.setAttribute('aria-hidden', String(!open));
    mobileMenu.inert = !open;
    document.body.classList.toggle('menu-open', open);
  }

  if (toggle) toggle.addEventListener('click', () => setMenu(!mobileMenu.classList.contains('open')));
  $$('#mobile-menu a').forEach(a => a.addEventListener('click', () => setMenu(false)));

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      setMenu(false);
      closeLightbox();
      closeLegal();
    }
    if (e.key === 'ArrowRight' && lightbox && !lightbox.hidden) stepLightbox(1);
    if (e.key === 'ArrowLeft' && lightbox && !lightbox.hidden) stepLightbox(-1);
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 1024) setMenu(false);
  });

  /* ---------- reveal on scroll ---------- */
  const reveals = $$('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion) {
    const revObs = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          obs.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    reveals.forEach(el => revObs.observe(el));
  } else {
    reveals.forEach(el => el.classList.add('in'));
  }

  /* ---------- counters ---------- */
  const counters = $$('[data-count]');
  if (counters.length && 'IntersectionObserver' in window && !reduceMotion) {
    const countObs = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseInt(el.dataset.count, 10) || 0;
        const suffix = el.dataset.suffix || '';
        const start = performance.now();
        const dur = 1400;
        (function tick(now) {
          const p = Math.min((now - start) / dur, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          el.textContent = Math.round(target * eased) + (p === 1 ? suffix : '');
          if (p < 1) requestAnimationFrame(tick);
        })(start);
        obs.unobserve(el);
      });
    }, { threshold: 0.6 });
    counters.forEach(c => countObs.observe(c));
  }

  /* ---------- watch vitrine: foto rola dentro da caixa ---------- */
  const rollImages = $$('.media-roll img');
  if (rollImages.length && !reduceMotion) {
    let rollRaf = null;
    const updateRolls = () => {
      const vh = window.innerHeight;
      rollImages.forEach(img => {
        const frame = img.closest('.watch-media');
        if (!frame) return;
        const r = frame.getBoundingClientRect();
        if (r.bottom < -80 || r.top > vh + 80) return;
        const progress = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)));
        const shift = (progress - 0.5) * 88; /* ±44px */
        img.style.transform = 'translate3d(0, ' + shift.toFixed(1) + 'px, 0)';
      });
      rollRaf = null;
    };
    const scheduleRolls = () => {
      if (!rollRaf) rollRaf = requestAnimationFrame(updateRolls);
    };
    window.addEventListener('scroll', scheduleRolls, { passive: true });
    window.addEventListener('resize', scheduleRolls);
    updateRolls();
  }

  /* ---------- service pre-selection ---------- */
  const serviceSelect = $('#service-select');
  const formWrap = $('.contact-form-wrap');
  $$('[data-service]').forEach(link => {
    link.addEventListener('click', () => {
      const value = link.dataset.service;
      if (serviceSelect && value) {
        const match = Array.from(serviceSelect.options).find(o => o.text.trim().toLowerCase() === value.toLowerCase());
        if (match) serviceSelect.value = match.value || match.text;
        else {
          const other = Array.from(serviceSelect.options).find(o => o.text === 'Altro');
          if (other) serviceSelect.value = other.value || other.text;
        }
      }
      if (formWrap) {
        formWrap.classList.remove('flash');
        void formWrap.offsetWidth;
        formWrap.classList.add('flash');
      }
    });
  });

  /* ---------- FAQ: one open at a time ---------- */
  const faqItems = $$('.faq-list details');
  faqItems.forEach(item => {
    item.addEventListener('toggle', () => {
      if (item.open) faqItems.forEach(other => { if (other !== item) other.open = false; });
    });
  });

  /* ---------- gallery lightbox ---------- */
  const galleryItems = $$('.gallery-item');
  const lightbox = $('#lightbox');
  const lbImg = $('#lb-img');
  const lbCap = $('#lb-cap');
  let lbIndex = 0;
  let lbLastFocus = null;

  function openLightbox(index) {
    if (!lightbox || !galleryItems.length) return;
    lbIndex = index;
    const item = galleryItems[index];
    lbImg.src = item.dataset.full;
    lbImg.alt = item.querySelector('img')?.alt || '';
    lbCap.textContent = item.dataset.caption || '';
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    lbLastFocus = document.activeElement;
    $('#lb-close')?.focus();
  }

  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.style.overflow = '';
    if (lbLastFocus) lbLastFocus.focus();
  }

  function stepLightbox(dir) {
    if (!galleryItems.length) return;
    lbIndex = (lbIndex + dir + galleryItems.length) % galleryItems.length;
    const item = galleryItems[lbIndex];
    lbImg.src = item.dataset.full;
    lbImg.alt = item.querySelector('img')?.alt || '';
    lbCap.textContent = item.dataset.caption || '';
  }

  galleryItems.forEach((item, i) => item.addEventListener('click', () => openLightbox(i)));
  $('#lb-close')?.addEventListener('click', closeLightbox);
  $('#lb-prev')?.addEventListener('click', () => stepLightbox(-1));
  $('#lb-next')?.addEventListener('click', () => stepLightbox(1));
  lightbox?.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });

  /* ---------- legal modal ---------- */
  const legalModal = $('#legal-modal');
  const legalTitle = $('#legal-title');
  const legalBody = $('#legal-body');
  let legalLastFocus = null;

  const LEGAL = {
    privacy: {
      title: 'Privacy policy',
      html: `
        <h3>Titolare del trattamento</h3>
        <p>Studio Peritale Valenza — Alberto Raspagni, Corso Giacomo Matteotti 12, 15048 Valenza (AL). Email: albertoraspagni@gmail.com.</p>
        <h3>Finalità e base giuridica</h3>
        <p>I dati inviati tramite il modulo di contatto sono trattati esclusivamente per rispondere alla richiesta e, se necessario, per predisporre la valutazione richiesta. La base giuridica è il consenso dell'interessato e l'esecuzione del servizio.</p>
        <h3>Conservazione</h3>
        <p>I dati sono conservati per il tempo strettamente necessario alla gestione della richiesta e agli obblighi di legge, nel rispetto del principio di minimizzazione.</p>
        <h3>Diritti dell'interessato</h3>
        <p>È possibile richiedere in ogni momento l'accesso, la rettifica, la cancellazione o la limitazione del trattamento, nonché opporsi al medesimo, scrivendo all'indirizzo email indicato.</p>
        <h3>Riservatezza</h3>
        <p>Le informazioni relative ai beni sottoposti a perizia sono trattate con la massima riservatezza e non sono diffuse a terzi senza autorizzazione.</p>`
    },
    cookie: {
      title: 'Cookie policy',
      html: `
        <h3>Cosa sono i cookie</h3>
        <p>I cookie sono piccoli file di testo memorizzati dal browser durante la navigazione. Questo sito utilizza esclusivamente cookie tecnici necessari al corretto funzionamento delle pagine e alla memorizzazione delle preferenze.</p>
        <h3>Cookie utilizzati</h3>
        <ul>
          <li><strong>Preferenza cookie</strong> — memorizza la scelta effettuata nel banner (durata: 12 mesi).</li>
          <li><strong>Cookie tecnici</strong> — necessari alla visualizzazione e alla sicurezza del sito.</li>
        </ul>
        <h3>Cookie di terze parti</h3>
        <p>Il sito carica caratteri tipografici da Google Fonts. Il servizio può registrare l'indirizzo IP del visitatore secondo la propria informativa. Non sono presenti cookie pubblicitari o di profilazione.</p>
        <h3>Gestione</h3>
        <p>È possibile eliminare o bloccare i cookie dalle impostazioni del proprio browser. La disattivazione dei cookie tecnici può compromettere alcune funzionalità del sito.</p>`
    },
    note: {
      title: 'Note legali',
      html: `
        <h3>Informazioni societarie</h3>
        <p>Studio Peritale Valenza — Alberto Raspagni. Sede: Corso Giacomo Matteotti 12, 15048 Valenza (AL). P. IVA e Codice Fiscale: da inserire.</p>
        <h3>Contenuti</h3>
        <p>I testi, le immagini e i marchi presenti nel sito sono protetti dalle normative vigenti. Le immagini di repertorio sono utilizzate su licenza e a scopo illustrativo; non rappresentano necessariamente beni periziati dallo Studio.</p>
        <h3>Natura delle valutazioni</h3>
        <p>Le valutazioni e le perizie sono elaborate sulla base dei beni effettivamente esaminati, della documentazione fornita e delle condizioni di mercato al momento della prestazione. Il certificato rilasciato riporta presupposti, metodo e limiti della stima.</p>
        <h3>Link esterni</h3>
        <p>Lo Studio non è responsabile dei contenuti di siti di terze parti raggiungibili tramite collegamenti presenti nel sito.</p>`
    }
  };

  function openLegal(key) {
    const data = LEGAL[key];
    if (!data || !legalModal) return;
    legalTitle.textContent = data.title;
    legalBody.innerHTML = data.html;
    legalModal.hidden = false;
    document.body.style.overflow = 'hidden';
    legalLastFocus = document.activeElement;
    legalModal.querySelector('.legal-close')?.focus();
  }

  function closeLegal() {
    if (!legalModal || legalModal.hidden) return;
    legalModal.hidden = true;
    document.body.style.overflow = '';
    if (legalLastFocus) legalLastFocus.focus();
  }

  $$('[data-legal]').forEach(btn => btn.addEventListener('click', () => openLegal(btn.dataset.legal)));
  $('#legal-close')?.addEventListener('click', closeLegal);
  legalModal?.addEventListener('click', e => { if (e.target === legalModal) closeLegal(); });

  /* ---------- cookie banner ---------- */
  const cookieBar = $('#cookie');
  const CONSENT_KEY = 'spv-consent';

  function saveConsent(value) {
    try { localStorage.setItem(CONSENT_KEY, value); } catch (e) {}
    if (cookieBar) cookieBar.hidden = true;
  }

  if (cookieBar) {
    let stored = null;
    try { stored = localStorage.getItem(CONSENT_KEY); } catch (e) {}
    if (!stored) window.setTimeout(() => { cookieBar.hidden = false; }, 1400);
    $('#cookie-accept')?.addEventListener('click', () => saveConsent('accepted'));
    $('#cookie-reject')?.addEventListener('click', () => saveConsent('necessary'));
  }

  /* ---------- contact form ---------- */
  const form = $('#contact-form');
  const successPanel = $('#form-success');
  const status = form?.querySelector('.form-status');
  const successText = $('#success-text');

  function markInvalid(field, invalid) {
    const wrap = field.closest('.field, .check');
    if (wrap) wrap.classList.toggle('invalid', invalid);
    field.setAttribute('aria-invalid', String(invalid));
  }

  function validate() {
    if (!form) return false;
    let valid = true;
    const required = $$('[required]', form);
    required.forEach(field => {
      let ok = field.type === 'checkbox' ? field.checked : field.value.trim() !== '';
      if (ok && field.type === 'email') ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(field.value.trim());
      markInvalid(field, !ok);
      if (!ok) valid = false;
    });
    return valid;
  }

  if (form) {
    form.addEventListener('submit', async e => {
      e.preventDefault();
      if (status) { status.textContent = ''; status.classList.remove('ok'); }

      if (!validate()) {
        if (status) status.textContent = 'Completa i campi obbligatori e accetta la privacy policy.';
        $$('.invalid input, .invalid select, .invalid textarea', form)[0]?.focus();
        return;
      }

      const btn = form.querySelector('.form-submit');
      const data = Object.fromEntries(new FormData(form).entries());
      const endpoint = form.dataset.endpoint;

      if (btn) { btn.disabled = true; btn.style.opacity = '.7'; }

      if (endpoint) {
        try {
          const res = await fetch(endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify(data)
          });
          if (!res.ok) throw new Error('request failed');
          showSuccess('La tua richiesta è stata inviata. Ti risponderemo entro un giorno lavorativo.');
        } catch (err) {
          if (status) status.textContent = 'Invio non riuscito. Riprova o scrivi a albertoraspagni@gmail.com.';
          if (btn) { btn.disabled = false; btn.style.opacity = ''; }
        }
        return;
      }

      // Static fallback: compose an email
      const subject = `Richiesta di perizia — ${data.nome || ''} ${data.cognome || ''}`.trim();
      const body = [
        `Nome: ${data.nome || ''} ${data.cognome || ''}`,
        `Email: ${data.email || ''}`,
        `Telefono: ${data.telefono || '—'}`,
        `Servizio: ${data.servizio || '—'}`,
        '',
        'Messaggio:',
        data.messaggio || ''
      ].join('\n');

      window.location.href = 'mailto:albertoraspagni@gmail.com?subject=' +
        encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);

      showSuccess('Si aprirà il tuo programma di posta per completare l\'invio. Se non si apre, scrivi a <a href="mailto:albertoraspagni@gmail.com">albertoraspagni@gmail.com</a>.');
    });

    $$('input, select, textarea', form).forEach(field => {
      field.addEventListener('input', () => markInvalid(field, false));
      field.addEventListener('change', () => markInvalid(field, false));
    });
  }

  function showSuccess(message) {
    if (!form || !successPanel) return;
    if (successText) successText.innerHTML = message;
    form.hidden = true;
    successPanel.hidden = false;
    successPanel.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
  }

  $('#form-reset')?.addEventListener('click', () => {
    if (!form || !successPanel) return;
    form.reset();
    form.hidden = false;
    successPanel.hidden = true;
    $$('.invalid', form).forEach(el => el.classList.remove('invalid'));
    const btn = form.querySelector('.form-submit');
    if (btn) { btn.disabled = false; btn.style.opacity = ''; }
    form.querySelector('input')?.focus();
  });

  /* ---------- footer year ---------- */
  const year = $('#year');
  if (year) year.textContent = new Date().getFullYear();

})();
