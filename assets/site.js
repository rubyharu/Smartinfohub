/* SmartInfoHub — shared behaviour. No dependencies, no tracking. */
(function () {
  'use strict';

  /* ---- Mobile navigation ---- */
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('primary-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.focus();
      }
    });
  }

  /* ---- Footer year ---- */
  var year = new Date().getFullYear();
  Array.prototype.forEach.call(document.querySelectorAll('[data-year]'), function (el) {
    el.textContent = String(year);
  });

  /* ---- Home category filter ---- */
  var filterBar = document.querySelector('[data-filter-bar]');
  if (filterBar) {
    var cards = Array.prototype.slice.call(document.querySelectorAll('[data-category]'));
    var status = document.getElementById('filter-status');
    filterBar.addEventListener('click', function (e) {
      var btn = e.target.closest('.filter-btn');
      if (!btn) return;
      var cat = btn.getAttribute('data-filter');
      Array.prototype.forEach.call(filterBar.querySelectorAll('.filter-btn'), function (b) {
        b.classList.toggle('is-active', b === btn);
        b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
      });
      var shown = 0;
      cards.forEach(function (card) {
        var match = cat === 'all' || card.getAttribute('data-category') === cat;
        card.hidden = !match;
        if (match) shown++;
      });
      if (status) {
        status.textContent = cat === 'all'
          ? 'Showing all ' + shown + ' calculators.'
          : 'Showing ' + shown + ' ' + btn.textContent.trim() + ' calculator' + (shown === 1 ? '' : 's') + '.';
      }
    });
  }

  /* ---- Numeric inputs: select the value on focus for quick retyping ---- */
  Array.prototype.forEach.call(document.querySelectorAll('input[type="number"]'), function (input) {
    input.addEventListener('focus', function () {
      if (input.dataset.touched !== '1') {
        input.select();
        input.dataset.touched = '1';
      }
    });
  });
})();
