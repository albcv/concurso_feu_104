/* ============================================================
   FEU 104 — Funciones globales del sitio
   Tema claro/oscuro · menú móvil · citas · animaciones ·
   lightbox de galería · contador de cifras · año del footer
   ============================================================ */
(function () {
  'use strict';

  document.documentElement.classList.add('js');

  var root = document.documentElement;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- 1. Tema claro / oscuro ---------- */
  var themeBtn = document.getElementById('theme-toggle');
  var STORAGE_KEY = 'feu104-theme';

  function getStoredTheme() {
    try { return localStorage.getItem(STORAGE_KEY); } catch (e) { return null; }
  }
  function storeTheme(t) {
    try { localStorage.setItem(STORAGE_KEY, t); } catch (e) { /* almacenamiento no disponible */ }
  }
  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    if (!themeBtn) return;
    var dark = theme === 'dark';
    themeBtn.setAttribute('aria-pressed', String(dark));
    themeBtn.setAttribute('aria-label', dark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro');
    var icon = themeBtn.querySelector('.theme-icon');
    if (icon) icon.textContent = dark ? '☀️' : '🌙';
  }
  var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  applyTheme(getStoredTheme() || (prefersDark ? 'dark' : 'light'));
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      storeTheme(next);
    });
  }

  /* ---------- 2. Menú móvil ---------- */
  var navToggle = document.getElementById('nav-toggle');
  var nav = document.getElementById('menu');

  function closeMenu() {
    if (!nav || !navToggle) return;
    nav.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.classList.remove('is-active');
  }
  if (navToggle && nav) {
    navToggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(open));
      navToggle.classList.toggle('is-active', open);
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) closeMenu();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeMenu();
    });
  }

  /* ---------- 3. Rotador de citas (página de inicio) ---------- */
  var quoteText = document.getElementById('quote-text');
  var quoteSource = document.getElementById('quote-source');
  if (quoteText && quoteSource) {
    var quotes = [
      {
        text: 'Muero por la Revolución.',
        source: 'Últimas palabras atribuidas a Julio Antonio Mella. México, 10 de enero de 1929.'
      },
      {
        text: 'La Universidad debe dejar de ser un privilegio para convertirse en un derecho del pueblo.',
        source: 'Síntesis de la Reforma Universitaria que defendió Mella (1922–1923).'
      },
      {
        text: 'La juventud no puede ser espectadora: está llamada a ser vanguardia.',
        source: 'Síntesis del ideario juvenil de Mella (1923–1925).'
      },
      {
        text: 'Luchar por Cuba era, para Mella, luchar contra el imperialismo.',
        source: 'Síntesis de su pensamiento antimperialista (1925–1929).'
      }
    ];
    var qi = 0;
    var qtimer = null;

    function renderQuote() {
      quoteText.textContent = '«' + quotes[qi].text + '»';
      quoteSource.textContent = quotes[qi].source;
    }
    function moveQuote(delta) {
      qi = (qi + delta + quotes.length) % quotes.length;
      renderQuote();
    }
    function startQuotes() {
      if (reduceMotion) return;
      stopQuotes();
      qtimer = setInterval(function () { moveQuote(1); }, 8000);
    }
    function stopQuotes() {
      if (qtimer) { clearInterval(qtimer); qtimer = null; }
    }

    renderQuote();
    var nextBtn = document.getElementById('quote-next');
    var prevBtn = document.getElementById('quote-prev');
    if (nextBtn) nextBtn.addEventListener('click', function () { moveQuote(1); startQuotes(); });
    if (prevBtn) prevBtn.addEventListener('click', function () { moveQuote(-1); startQuotes(); });

    var qcard = quoteText.closest('.quote-card');
    if (qcard) {
      qcard.addEventListener('mouseenter', stopQuotes);
      qcard.addEventListener('mouseleave', startQuotes);
      qcard.addEventListener('focusin', stopQuotes);
      qcard.addEventListener('focusout', startQuotes);
    }
    startQuotes();
  }

  /* ---------- 4. Animaciones al hacer scroll ---------- */
  var revealEls = document.querySelectorAll('.reveal');
  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  } else {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(function (el) { observer.observe(el); });
  }

  /* ---------- 5. Lightbox para las galerías ---------- */
  var galleryButtons = document.querySelectorAll('.gallery-btn');
  if (galleryButtons.length) {
    var lb = document.createElement('div');
    lb.className = 'lightbox';
    lb.hidden = true;
    lb.setAttribute('role', 'dialog');
    lb.setAttribute('aria-modal', 'true');
    lb.setAttribute('aria-label', 'Imagen ampliada');
    lb.innerHTML =
      '<button class="lightbox-close" type="button" aria-label="Cerrar imagen">&times;</button>' +
      '<figure class="lightbox-figure"><img alt=""><figcaption></figcaption></figure>';
    document.body.appendChild(lb);

    var lbImg = lb.querySelector('img');
    var lbCap = lb.querySelector('figcaption');
    var lbClose = lb.querySelector('.lightbox-close');
    var opener = null;

    function openLightbox(btn) {
      var img = btn.querySelector('img');
      if (!img) return;
      opener = btn;
      lbImg.src = img.currentSrc || img.src;
      lbImg.alt = img.alt || '';
      var fig = btn.closest('figure');
      var cap = btn.getAttribute('data-caption');
      if (!cap && fig) {
        var fc = fig.querySelector('figcaption');
        if (fc) cap = fc.textContent;
      }
      lbCap.textContent = cap || '';
      lb.hidden = false;
      document.body.classList.add('no-scroll');
      lbClose.focus();
    }
    function closeLightbox() {
      lb.hidden = true;
      document.body.classList.remove('no-scroll');
      if (opener) opener.focus();
    }
    galleryButtons.forEach(function (btn) {
      btn.addEventListener('click', function () { openLightbox(btn); });
    });
    lbClose.addEventListener('click', closeLightbox);
    lb.addEventListener('click', function (e) { if (e.target === lb) closeLightbox(); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !lb.hidden) closeLightbox();
    });
  }

  /* ---------- 6. Contador animado de cifras ---------- */
  var counters = document.querySelectorAll('[data-count]');
  if (counters.length && !reduceMotion && 'IntersectionObserver' in window) {
    var countObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        var target = parseInt(el.getAttribute('data-count'), 10) || 0;
        var start = null;
        function step(ts) {
          if (!start) start = ts;
          var progress = Math.min((ts - start) / 1200, 1);
          el.textContent = String(Math.round(target * progress));
          if (progress < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
        countObserver.unobserve(el);
      });
    }, { threshold: 0.6 });
    counters.forEach(function (el) { countObserver.observe(el); });
  }

  /* ---------- 7. Año del footer ---------- */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();