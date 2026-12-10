/**
 * Grobizzz market features
 * Open Now · Lead form · vCard · QR code
 */
(function (w) {
  'use strict';

  function cfg() { return w.GROBIZZZ_CONFIG || {}; }

  function client() {
    if (w.__grobizzzSb) return w.__grobizzzSb;
    var c = cfg();
    if (!c.SUPABASE_URL || !c.SUPABASE_ANON_KEY || !w.supabase) return null;
    w.__grobizzzSb = w.supabase.createClient(c.SUPABASE_URL, c.SUPABASE_ANON_KEY, {
      auth: { persistSession: true, autoRefreshToken: true, storage: w.localStorage }
    });
    return w.__grobizzzSb;
  }

  function profilePublicUrl(slug) {
    var c = cfg();
    var base = (c.PUBLIC_SITE_URL || w.location.origin || '').replace(/\/$/, '');
    var pb = c.PROFILE_BASE || 'profile.html?slug=';
    if (pb === '/' || pb === '') return base + '/' + encodeURIComponent(slug || '');
    if (String(pb).indexOf('http') === 0) return pb + encodeURIComponent(slug || '');
    return base + '/' + String(pb).replace(/^\//, '') + encodeURIComponent(slug || '');
  }

  function isOpenNow(hours) {
    if (!hours || !hours.length) return null;
    var now = new Date();
    var dayIdx = now.getDay();
    var mins = now.getHours() * 60 + now.getMinutes();
    var dayNames = ['sunday','monday','tuesday','wednesday','thursday','friday','saturday'];
    var row = null;
    for (var i = 0; i < hours.length; i++) {
      var h = hours[i];
      var d = h.day;
      if (typeof d === 'number' && d === dayIdx) { row = h; break; }
      if (typeof d === 'string' && String(d).toLowerCase().indexOf(dayNames[dayIdx].slice(0, 3)) === 0) { row = h; break; }
    }
    if (!row) return null;
    if (row.is_closed) return false;
    function parseT(t) {
      if (!t) return null;
      var m = String(t).match(/(\d{1,2}):(\d{2})/);
      if (!m) return null;
      return parseInt(m[1], 10) * 60 + parseInt(m[2], 10);
    }
    var o = parseT(row.open_time);
    var c = parseT(row.close_time);
    if (o == null || c == null) return null;
    if (c < o) return mins >= o || mins <= c;
    return mins >= o && mins <= c;
  }

  function openBadgeHtml(hours) {
    var st = isOpenNow(hours);
    if (st === null) return '';
    if (st) return '<span class="gbz-open-badge is-open"><i class="fa-solid fa-circle"></i> Open now</span>';
    return '<span class="gbz-open-badge is-closed"><i class="fa-solid fa-circle"></i> Closed now</span>';
  }

  function leadFormHtml() {
    return (
      '<section class="gbz-lead-sec" id="enquire">' +
        '<div class="gbz-lead-inner">' +
          '<p class="gbz-lead-label">Quick enquiry</p>' +
          '<h2 class="gbz-lead-title">Get in touch</h2>' +
          '<p class="gbz-lead-sub">Leave your number — the business can call or WhatsApp you back.</p>' +
          '<form id="gbz-lead-form" class="gbz-lead-form" novalidate>' +
            '<input type="text" name="name" placeholder="Your name" required maxlength="80" autocomplete="name" />' +
            '<input type="tel" name="phone" placeholder="Phone / WhatsApp" required maxlength="20" autocomplete="tel" />' +
            '<textarea name="message" placeholder="Message (optional)" rows="3" maxlength="400"></textarea>' +
            '<button type="submit" class="gbz-lead-btn"><i class="fa-brands fa-whatsapp"></i> Send enquiry</button>' +
            '<p class="gbz-lead-msg" id="gbz-lead-msg"></p>' +
          '</form>' +
        '</div>' +
      '</section>'
    );
  }

  function toolsBarHtml() {
    return (
      '<div class="gbz-tools-bar">' +
        '<button type="button" class="gbz-tool-btn" id="gbz-save-contact"><i class="fa-solid fa-address-card"></i> Save contact</button>' +
        '<button type="button" class="gbz-tool-btn" id="gbz-show-qr"><i class="fa-solid fa-qrcode"></i> QR code</button>' +
      '</div>' +
      '<div class="gbz-qr-modal" id="gbz-qr-modal" hidden>' +
        '<div class="gbz-qr-card">' +
          '<button type="button" class="gbz-qr-close" id="gbz-qr-close" aria-label="Close">&times;</button>' +
          '<p>Scan to open this profile</p>' +
          '<img id="gbz-qr-img" alt="QR code" width="200" height="200" />' +
          '<a id="gbz-qr-download" download="profile-qr.png">Download QR</a>' +
        '</div>' +
      '</div>'
    );
  }

  function downloadVCard(b) {
    var lines = ['BEGIN:VCARD', 'VERSION:3.0', 'FN:' + (b.business_name || 'Business'), 'ORG:' + (b.business_name || '')];
    if (b.phone) lines.push('TEL;TYPE=CELL:' + String(b.phone).replace(/\s/g, ''));
    if (b.whatsapp) lines.push('TEL;TYPE=WhatsApp:' + String(b.whatsapp).replace(/\s/g, ''));
    if (b.email) lines.push('EMAIL:' + b.email);
    if (b.address || b.city) lines.push('ADR;TYPE=WORK:;;' + [b.address, b.city, b.pincode].filter(Boolean).join(', ') + ';;;;');
    lines.push('URL:' + profilePublicUrl(b.slug || ''));
    if (b.tagline) lines.push('NOTE:' + String(b.tagline).replace(/\n/g, ' ').slice(0, 200));
    lines.push('END:VCARD');
    var blob = new Blob([lines.join('\r\n')], { type: 'text/vcard;charset=utf-8' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = (b.slug || 'contact') + '.vcf';
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 1500);
  }

  function showQr(b) {
    var url = profilePublicUrl(b.slug || '');
    var img = document.getElementById('gbz-qr-img');
    var modal = document.getElementById('gbz-qr-modal');
    var dl = document.getElementById('gbz-qr-download');
    if (!img || !modal) return;
    var src = 'https://api.qrserver.com/v1/create-qr-code/?size=240x240&margin=10&data=' + encodeURIComponent(url);
    img.src = src;
    if (dl) { dl.href = src; dl.download = (b.slug || 'profile') + '-qr.png'; }
    modal.hidden = false;
  }

  function bindLeadForm(b) {
    var form = document.getElementById('gbz-lead-form');
    if (!form) return;
    form.addEventListener('submit', async function (e) {
      e.preventDefault();
      var msgEl = document.getElementById('gbz-lead-msg');
      var fd = new FormData(form);
      var name = String(fd.get('name') || '').trim();
      var phone = String(fd.get('phone') || '').trim();
      var message = String(fd.get('message') || '').trim();
      if (!name || !phone) {
        if (msgEl) { msgEl.textContent = 'Name and phone are required.'; msgEl.className = 'gbz-lead-msg err'; }
        return;
      }
      var btn = form.querySelector('button[type="submit"]');
      if (btn) { btn.disabled = true; btn.textContent = 'Sending…'; }
      try {
        var c = client();
        if (c && b.id) {
          var ins = await c.from('leads').insert({
            business_id: b.id,
            slug: b.slug || null,
            name: name,
            phone: phone,
            message: message || null,
            source: 'profile'
          });
          if (ins.error) console.warn('leads insert', ins.error.message);
        }
        if (b.whatsapp) {
          var text =
            'New enquiry from Grobizzz profile%0A' +
            'Name: ' + name + '%0A' +
            'Phone: ' + phone +
            (message ? '%0AMessage: ' + message : '') +
            '%0AProfile: ' + profilePublicUrl(b.slug || '');
          // use encodeURIComponent properly
          text =
            'New enquiry from Grobizzz profile\nName: ' + name +
            '\nPhone: ' + phone +
            (message ? '\nMessage: ' + message : '') +
            '\nProfile: ' + profilePublicUrl(b.slug || '');
          var wa = 'https://wa.me/' + String(b.whatsapp).replace(/\D/g, '') + '?text=' + encodeURIComponent(text);
          w.open(wa, '_blank');
        }
        if (msgEl) { msgEl.textContent = 'Enquiry sent.'; msgEl.className = 'gbz-lead-msg ok'; }
        form.reset();
      } catch (err) {
        console.error(err);
        if (msgEl) { msgEl.textContent = err.message || 'Could not send.'; msgEl.className = 'gbz-lead-msg err'; }
      }
      if (btn) {
        btn.disabled = false;
        btn.innerHTML = '<i class="fa-brands fa-whatsapp"></i> Send enquiry';
      }
    });
  }

  function bindTools(b) {
    var sc = document.getElementById('gbz-save-contact');
    if (sc) sc.addEventListener('click', function () { downloadVCard(b); });
    var qr = document.getElementById('gbz-show-qr');
    if (qr) qr.addEventListener('click', function () { showQr(b); });
    var close = document.getElementById('gbz-qr-close');
    var modal = document.getElementById('gbz-qr-modal');
    if (close && modal) close.addEventListener('click', function () { modal.hidden = true; });
    if (modal) modal.addEventListener('click', function (e) { if (e.target === modal) modal.hidden = true; });
  }

  function enhanceProfile(b) {
    if (!b) return;
    var app = document.getElementById('app');
    if (!app) return;

    var badge = openBadgeHtml(b.hours);
    if (badge && !app.querySelector('.gbz-open-badge')) {
      var h1 = app.querySelector('h1');
      if (h1) {
        var wrap = document.createElement('div');
        wrap.className = 'gbz-open-wrap';
        wrap.innerHTML = badge;
        h1.insertAdjacentElement('afterend', wrap);
      }
    }

    if (!document.getElementById('gbz-lead-form')) {
      var footer = app.querySelector('footer, .gbz-footer');
      var block = document.createElement('div');
      block.innerHTML = toolsBarHtml() + leadFormHtml();
      if (footer && footer.parentNode) footer.parentNode.insertBefore(block, footer);
      else app.appendChild(block);
    }

    bindTools(b);
    bindLeadForm(b);
  }

  function qrUrlForSlug(slug) {
    return 'https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=' + encodeURIComponent(profilePublicUrl(slug));
  }

  w.GrobizzzMarket = {
    enhanceProfile: enhanceProfile,
    openBadgeHtml: openBadgeHtml,
    isOpenNow: isOpenNow,
    downloadVCard: downloadVCard,
    profilePublicUrl: profilePublicUrl,
    qrUrlForSlug: qrUrlForSlug
  };
})(window);
