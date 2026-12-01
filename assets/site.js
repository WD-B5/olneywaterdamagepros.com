(function () {
  var b = document.querySelector('.navtoggle');
  var m = document.getElementById('mnav');
  if (!b || !m) return;
  b.addEventListener('click', function () {
    var open = b.getAttribute('aria-expanded') === 'true';
    b.setAttribute('aria-expanded', open ? 'false' : 'true');
    if (open) { m.setAttribute('hidden', ''); } else { m.removeAttribute('hidden'); }
  });
  window.matchMedia('(min-width: 901px)').addEventListener('change', function (e) {
    if (e.matches) { b.setAttribute('aria-expanded', 'false'); m.setAttribute('hidden', ''); }
  });
})();
