/* ============================================================
   FEU 104 — Línea de tiempo interactiva
   Filtros por etapa · contador de hitos · expandir/contraer
   ============================================================ */
(function () {
  'use strict';

  var timeline = document.querySelector('.timeline');
  if (!timeline) return;

  var items = Array.prototype.slice.call(timeline.querySelectorAll('.tl-item'));
  var filters = Array.prototype.slice.call(document.querySelectorAll('[data-filter]'));
  var counter = document.getElementById('timeline-count');
  var expandBtn = document.getElementById('expand-all');

  function updateCount() {
    var visible = items.filter(function (it) {
      return !it.classList.contains('is-hidden');
    }).length;
    if (counter) {
      counter.textContent = 'Mostrando ' + visible + ' de ' + items.length + ' hitos';
    }
  }

  filters.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var filter = btn.getAttribute('data-filter');
      filters.forEach(function (b) {
        var active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      items.forEach(function (it) {
        var hide = filter !== 'all' && it.getAttribute('data-era') !== filter;
        it.classList.toggle('is-hidden', hide);
      });
      updateCount();
    });
  });

  if (expandBtn) {
    expandBtn.addEventListener('click', function () {
      var details = Array.prototype.slice.call(timeline.querySelectorAll('details'));
      if (!details.length) return;
      var allOpen = details.every(function (d) { return d.open; });
      details.forEach(function (d) { d.open = !allOpen; });
      expandBtn.textContent = allOpen ? 'Expandir todo' : 'Contraer todo';
    });
  }

  updateCount();
})();