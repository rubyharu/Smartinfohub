/* SmartInfoHub — shared calculator helpers (formatting + input reading). */
window.SIH = (function () {
  'use strict';

  var usdFmt = new Intl.NumberFormat('en-US', {
    style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 0
  });
  var usdFmt2 = new Intl.NumberFormat('en-US', {
    style: 'currency', currency: 'USD', minimumFractionDigits: 2, maximumFractionDigits: 2
  });
  var numFmt = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 });

  function money(value, decimals) {
    if (!isFinite(value)) return '—';
    if (decimals === 0) {
      // Whole dollars, but keep cents visible when the amount is small.
      return Math.abs(value) < 10 ? usdFmt2.format(value) : usdFmt.format(value);
    }
    return usdFmt2.format(value);
  }

  function pct(value, decimals) {
    if (!isFinite(value)) return '—';
    var d = typeof decimals === 'number' ? decimals : 1;
    return value.toFixed(d) + '%';
  }

  function num(value, decimals) {
    if (!isFinite(value)) return '—';
    var d = typeof decimals === 'number' ? decimals : 0;
    return new Intl.NumberFormat('en-US', {
      minimumFractionDigits: d, maximumFractionDigits: d
    }).format(value);
  }

  /* Read a numeric input. Empty string -> fallback. Non-numeric -> NaN. */
  function read(el, fallback) {
    if (!el) return typeof fallback === 'number' ? fallback : 0;
    var raw = String(el.value).replace(/[,\s$%]/g, '');
    if (raw === '') return typeof fallback === 'number' ? fallback : 0;
    var v = Number(raw);
    return isFinite(v) ? v : NaN;
  }

  function setText(id, text) {
    var el = typeof id === 'string' ? document.getElementById(id) : id;
    if (el) el.textContent = text;
  }

  function clamp(v, lo, hi) {
    if (!isFinite(v)) return lo;
    return Math.min(hi, Math.max(lo, v));
  }

  function debounce(fn, wait) {
    var t;
    return function () {
      var args = arguments, self = this;
      clearTimeout(t);
      t = setTimeout(function () { fn.apply(self, args); }, wait);
    };
  }

  /* Wire up a calculator: recalc on input/change + submit, prevent page reload. */
  function bind(form, recalc, errorEl) {
    if (!form) return;
    var run = function (e) {
      if (e && e.type === 'submit') e.preventDefault();
      var bad = false;
      Array.prototype.forEach.call(form.querySelectorAll('input[type="number"]'), function (input) {
        var invalid = input.value !== '' && !isFinite(Number(String(input.value).replace(/[,\s$%]/g, '')));
        input.classList.toggle('is-invalid', invalid);
        if (invalid) bad = true;
      });
      if (errorEl) {
        errorEl.classList.toggle('is-shown', bad);
      }
      if (bad) return;
      recalc();
    };
    form.addEventListener('submit', run);
    form.addEventListener('input', debounce(run, 120));
    form.addEventListener('change', run);
    run();
  }

  return {
    money: money,
    pct: pct,
    num: num,
    read: read,
    setText: setText,
    clamp: clamp,
    debounce: debounce,
    bind: bind
  };
})();
