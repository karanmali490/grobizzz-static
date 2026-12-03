/**
 * GROBizzz "your website is being built" animation.
 * API:  GrobizzzBuild.start({name, mode})   – show overlay (auto-called on form submit)
 *       GrobizzzBuild.complete({url,name,mode}) – finish, celebrate, then redirect to url
 *       GrobizzzBuild.fail()                – hide overlay (e.g. on error)
 * mode: 'create' (default) | 'update' | 'live'
 */
(function () {
  'use strict';
  var root, steps, timer, st = { on: false, stage: 0, pct: 0, mode: 'create', name: '' };
  var COPY = {
    create: { h: 'Building your <em>website</em>…', sub: 'Hold tight — we are putting your business online.',
      steps: ['Saving your business details', 'Uploading logo & photos', 'Designing your layout', 'Adding Call, WhatsApp & Maps', 'Final touches'],
      done: 'Your website is ready! 🎉', doneSub: 'Opening your preview…' },
    update: { h: 'Updating your <em>website</em>…', sub: 'Applying your changes.',
      steps: ['Saving your changes', 'Uploading new media', 'Refreshing your layout', 'Updating contact buttons', 'Final touches'],
      done: 'All changes saved! ✅', doneSub: 'Opening your live page…' },
    live: { h: 'Going <em>live</em>…', sub: 'Payment received — publishing your website.',
      steps: ['Payment confirmed', 'Publishing your profile', 'Connecting your public link', 'Warming up Call & WhatsApp', 'You are live!'],
      done: 'You are LIVE! 🚀', doneSub: 'Opening your live website…' }
  };
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function $(sel) { return root.querySelector(sel); }

  function build() {
    if (root) return;
    root = document.createElement('div');
    root.id = 'gbz-build';
    root.setAttribute('role', 'alertdialog'); root.setAttribute('aria-modal', 'true'); root.setAttribute('aria-live', 'polite');
    root.innerHTML =
      '<div class="gb-wrap"><div class="gb-browser" aria-hidden="true">' +
      '<div class="gb-bar"><i></i><i></i><i></i><span class="gb-url" id="gb-url">grobizzz.in/your-business</span></div>' +
      '<div class="gb-page">' +
      '<div class="gb-nav gb-piece" data-s="0"><div class="gb-logo" id="gb-init">G</div><div class="gb-name" id="gb-name">Your Business</div><div class="gb-links"><b></b><b></b><b></b></div></div>' +
      '<div class="gb-hero gb-piece" data-s="1"><div class="t1"></div><div class="t2"></div></div>' +
      '<div class="gb-cols gb-piece" data-s="2"><div></div><div></div><div></div></div>' +
      '<div class="gb-actions gb-piece" data-s="3"><span class="call">📞 Call</span><span class="wa">💬 WhatsApp</span><span class="map">📍 Maps</span></div>' +
      '<div class="gb-gallery gb-piece" data-s="4"><i></i><i></i><i></i><i></i></div>' +
      '<span class="gb-spark">✨</span><span class="gb-spark">⭐</span><span class="gb-spark">✨</span>' +
      '</div><div class="gb-builder">👷</div></div>' +
      '<div class="gb-side"><h2 id="gb-h"></h2><p class="gb-sub" id="gb-sub"></p><ul class="gb-steps" id="gb-steps"></ul>' +
      '<div class="gb-prog" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><i id="gb-bar"></i></div>' +
      '<div class="gb-pct"><span id="gb-label">Starting…</span><span id="gb-pct">0%</span></div>' +
      '<div class="gb-link" id="gb-link"></div></div></div>';
    document.body.appendChild(root);
  }
  function paint() {
    var items = steps.children, pieces = root.querySelectorAll('.gb-piece');
    for (var i = 0; i < items.length; i++) {
      items[i].className = i < st.stage ? 'done' : (i === st.stage && !root.classList.contains('done') ? 'active' : '');
      if (i === items.length - 1 && root.classList.contains('done')) items[i].className = 'done';
    }
    for (var j = 0; j < pieces.length; j++) pieces[j].classList.toggle('on', +pieces[j].getAttribute('data-s') <= st.stage);
    $('#gb-bar').style.width = st.pct + '%'; $('#gb-pct').textContent = Math.round(st.pct) + '%';
    root.querySelector('[role=progressbar]').setAttribute('aria-valuenow', Math.round(st.pct));
    var c = COPY[st.mode]; $('#gb-label').textContent = st.stage < c.steps.length ? c.steps[st.stage] + '…' : 'Done';
  }
  function tick() {
    if (!st.on) return;
    // auto-advance but stall at stage 3 / 90% until the real work finishes
    if (st.pct < 90) st.pct += 2.4 + Math.random();
    var target = Math.min(3, Math.floor(st.pct / 20));
    if (target > st.stage) st.stage = target;
    paint();
  }
  function start(o) {
    o = o || {};
    if (st.on) return;
    build();
    st.on = true; st.mode = COPY[o.mode] ? o.mode : 'create'; st.stage = 0; st.pct = 4; st.name = o.name || '';
    var c = COPY[st.mode];
    root.classList.remove('done');
    $('#gb-h').innerHTML = c.h; $('#gb-sub').textContent = c.sub;
    steps = $('#gb-steps'); steps.innerHTML = c.steps.map(function (s) { return '<li><span class="dot"></span>' + esc(s) + '</li>'; }).join('');
    var nm = st.name || (document.getElementById('field-business-name') || {}).value || 'Your Business';
    $('#gb-name').textContent = nm; $('#gb-init').textContent = (nm.trim().charAt(0) || 'G').toUpperCase();
    $('#gb-url').textContent = 'grobizzz.in/' + nm.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    root.querySelectorAll('.gb-piece').forEach(function (p) { p.classList.remove('on'); });
    document.documentElement.style.overflow = 'hidden';
    root.classList.add('show'); paint();
    clearInterval(timer); timer = setInterval(tick, 380);
    clearTimeout(st.guard); st.guard = setTimeout(function () { if (st.on && !root.classList.contains('done')) fail(); }, 120000); // never trap the user
  }
  function hint(stageMin) { if (st.on && stageMin > st.stage) { st.stage = stageMin; st.pct = Math.max(st.pct, stageMin * 20 + 4); paint(); } }
  function confetti() {
    var box = document.createElement('div'); box.className = 'gb-confetti'; var em = ['🎉', '✨', '🎊', '⭐', '🚀', '💖'];
    for (var i = 0; i < 36; i++) { var s = document.createElement('span'); s.textContent = em[i % em.length];
      s.style.left = Math.random() * 100 + '%'; s.style.animationDelay = (Math.random() * .8) + 's'; s.style.fontSize = (1 + Math.random() * 1.1) + 'rem'; box.appendChild(s); }
    document.body.appendChild(box); setTimeout(function () { box.remove(); }, 3600);
  }
  function complete(o) {
    o = o || {};
    if (!st.on) start({ mode: o.mode, name: o.name });
    var c = COPY[st.mode], go = function () { if (o.url) window.location.href = o.url; };
    clearInterval(timer);
    var n = c.steps.length, i = st.stage;
    (function step() {                       // fast-forward remaining stages
      if (i < n - 1) { i++; st.stage = i; st.pct = Math.min(96, i * 20 + 4); paint(); return setTimeout(step, 420); }
      st.stage = n; st.pct = 100; root.classList.add('done'); paint();
      $('#gb-h').innerHTML = esc(c.done); $('#gb-sub').textContent = c.doneSub;
      if (o.url) { $('#gb-link').textContent = '🔗 ' + o.url; }
      confetti(); setTimeout(go, 2300);
    })();
  }
  function fail() {
    clearInterval(timer); clearTimeout(st.guard); st.on = false; document.documentElement.style.overflow = '';
    if (root) root.classList.remove('show', 'done');
  }
  window.GrobizzzBuild = { start: start, complete: complete, fail: fail };

  // Auto-start from the create-profile form: watch the Generate button's status text (no form.js logic needed)
  document.addEventListener('DOMContentLoaded', function () {
    var btn = document.getElementById('generate-btn'); if (!btn || !window.MutationObserver) return;
    new MutationObserver(function () {
      var t = btn.textContent || '';
      if (st.on && !root.classList.contains('done') && /^Generate My Website|^Save (changes|draft)/i.test(t.trim())) { fail(); return; }
      if (/Uploading|Creating profile|Saving changes/i.test(t)) {
        start({ mode: /Saving changes/i.test(t) ? 'update' : 'create' });
        if (/Uploading/i.test(t)) hint(1);
        if (/Creating profile|Saving changes/i.test(t)) hint(2);
      }
    }).observe(btn, { childList: true, characterData: true, subtree: true });
  });
})();
