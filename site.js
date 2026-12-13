/* ORE · mrmeeyoung.github.io · menu + small helpers */
(function () {
  var body = document.body;
  var btn = document.querySelector('.menu-btn');
  var panel = document.getElementById('site-menu');

  function setMenu(open) {
    if (!btn || !panel) return;
    body.classList.toggle('menu-open', open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    btn.querySelector('.txt').textContent = open ? 'Close' : 'Menu';
    panel.setAttribute('aria-hidden', open ? 'false' : 'true');
  }
  if (btn && panel) {
    btn.addEventListener('click', function () { setMenu(!body.classList.contains('menu-open')); });
    panel.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
    window.addEventListener('resize', function () { if (window.innerWidth > 860) setMenu(false); });
  }

  // back-to-top button
  var top = document.querySelector('.to-top');
  if (top) {
    var onScroll = function () { top.classList.toggle('show', window.scrollY > 900); };
    window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
    top.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
  }

  // browser bar colour: white in light mode, black in dark mode
  document.querySelectorAll('meta[name="theme-color"]').forEach(function (m) { m.remove(); });
  [['#ffffff', '(prefers-color-scheme: light)'], ['#0a0a0a', '(prefers-color-scheme: dark)']].forEach(function (t) {
    var m = document.createElement('meta');
    m.name = 'theme-color'; m.content = t[0]; m.media = t[1];
    document.head.appendChild(m);
  });

  // current year in footer
  var y = document.querySelector('[data-year]');
  if (y) y.textContent = new Date().getFullYear();
})();
