// Adds .draw to the schematic when it first scrolls into view (single motion moment).
(function () {
  var el = document.querySelector('.schematic');
  if (!el || !('IntersectionObserver' in window)) { el && el.classList.add('draw'); return; }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) { el.classList.add('draw'); io.disconnect(); } });
  }, { threshold: 0.3 });
  io.observe(el);
})();
