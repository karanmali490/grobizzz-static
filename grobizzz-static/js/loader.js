/**
 * GROBizzz loading screen. Include in <head>:
 *   <script src="js/loader.js" data-wait="#boot"></script>
 * data-wait (optional): CSS selector of an element that exists while the page is still
 * loading (e.g. #boot, #loading). Loader hides when it disappears / is hidden.
 * Without data-wait it hides on window load. Safety timeout 9s. No page logic is touched.
 */
(function () {
  'use strict';
  var script = document.currentScript;
  var waitSel = script && script.getAttribute('data-wait');
  var MIN_MS = 1100, MAX_MS = 9000, start = Date.now(), done = false;
  var tips = ['Setting up your digital identity…', 'Polishing pixels ✨', 'Warming up WhatsApp & call buttons…', 'Placing your business on the map…', 'Almost there…'];

  var el = document.createElement('div');
  el.id = 'gbz-loader';
  el.setAttribute('role', 'status');
  el.setAttribute('aria-live', 'polite');
  el.setAttribute('aria-label', 'Loading');
  el.innerHTML =
    '<div class="gbz-stage"><div class="gbz-orbit">' +
    ['🏪', '☕', '💎', '🩺', '🚀'].map(function (s, n) { return '<div class="gbz-sticker" style="--a:' + (n * 72) + 'deg"><span aria-hidden="true">' + s + '</span></div>'; }).join('') +
    '<div class="gbz-logo"><img src="images/grobizzz-logo.png" alt="" onerror="this.outerHTML=\'<b>G</b>\'"></div></div>' +
    '<div class="gbz-title">Grobizzz</div><p class="gbz-tip" id="gbz-tip">' + tips[0] + '</p>' +
    '<div class="gbz-bar" aria-hidden="true"><i></i></div></div>';

  function mount() { (document.body || document.documentElement).appendChild(el); }
  // Mount immediately so there is no flash of unstyled page
  if (document.body) mount(); else document.documentElement.appendChild(el);

  var i = 0, tipEl;
  var tipTimer = setInterval(function () {
    tipEl = tipEl || document.getElementById('gbz-tip'); if (!tipEl) return;
    tipEl.style.opacity = 0;
    setTimeout(function () { i = (i + 1) % tips.length; tipEl.textContent = tips[i]; tipEl.style.opacity = 1; }, 250);
  }, 1500);

  function hide() {
    if (done) return; done = true; clearInterval(tipTimer);
    var wait = Math.max(0, MIN_MS - (Date.now() - start));
    setTimeout(function () {
      el.classList.add('gbz-hide');
      setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 600);
    }, wait);
  }
  function ready() {
    if (!waitSel) return true;
    var t = document.querySelector(waitSel);
    return !t || t.hidden || getComputedStyle(t).display === 'none';
  }
  function poll() { if (done) return; if (document.readyState === 'complete' && ready()) hide(); else setTimeout(poll, 120); }
  poll();
  setTimeout(hide, MAX_MS);
  window.GrobizzzLoader = { hide: hide };
})();
