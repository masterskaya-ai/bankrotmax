(function () {
  'use strict';

  var prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) {
    return;
  }

  document.documentElement.classList.add('js-animate');

  var items = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  if (!items.length) {
    return;
  }

  function revealStaggered() {
    items.forEach(function (el, index) {
      window.setTimeout(function () {
        el.classList.add('is-visible');
      }, 70 + index * 95);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', revealStaggered);
  } else {
    revealStaggered();
  }
})();
