/*
 * mohammedqahtani.com — Google tag + WhatsApp lead conversion
 * Loads Google Ads AW-18085047456 + GA4 G-BHWK9615C8 and fires the
 * WhatsApp Click conversion on any WhatsApp button, then opens WhatsApp.
 */
(function () {
  var AW_ID = 'AW-18085047456';
  var GA4_ID = 'G-BHWK9615C8';
  var SEND_TO = 'AW-18085047456/MuPgCK' + 'XzyJ4cEKDZz69D';

  // If this page already has the inline homepage conversion, do nothing.
  if (document.documentElement.innerHTML.indexOf('MuPgCK' + 'XzyJ4cEKDZz69D') !== -1) return;

  // Bind only once, even if included twice.
  if (window.__waConvBound) return;
  window.__waConvBound = true;

  // Load gtag once.
  if (!window.__gtagLoaded) {
    window.__gtagLoaded = true;
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + AW_ID;
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    gtag('js', new Date());
    gtag('config', AW_ID);
    gtag('config', GA4_ID);
  }

  function fireConversion(cb) {
    gtag('event', 'conversion', {
      'send_to': SEND_TO,
      'value': 1.0,
      'currency': 'SAR',
      'event_callback': cb
    });
  }

  document.addEventListener('click', function (e) {
    var link = e.target.closest('a[href*="wa.me"], a[href*="api.whatsapp.com"], a[href*="whatsapp.com/send"]');
    if (!link) return;
    if (link.target === '_blank' || e.metaKey || e.ctrlKey || e.shiftKey) { fireConversion(); return; }
    e.preventDefault();
    var url = link.href, done = false;
    function go() { if (!done) { done = true; window.location.href = url; } }
    fireConversion(go);
    setTimeout(go, 800);
  }, true);
})();

/*
 * One lead tag on WhatsApp messages, site-wide.
 * 1) Ad visits: a visit that arrives with ?ad=6a carries " [AD-6-A]" at the
 *    end of the prefilled WhatsApp message: on every WhatsApp link of the
 *    landing page and of every page opened after it in the same visit, on
 *    links that a page builds or rewrites later (tagged at the moment they are
 *    tapped), and in the booking form's message (it reads window.mqAdTag).
 * 2) All other visits: messages to the clinic number carry a page code
 *    instead, " [WEB-aga]" = sent from the AGA page. When the visit came in on
 *    another page of the site first, both show: " [WEB-aga>consult]" = came in
 *    on the AGA page, sent from the consultation page. The booking forms read
 *    window.mqWebTag. Codes: /mnt/project-files/.notes/whatsapp-codes.md
 *    (rule: last part of the page address, "en-" for English, "lp-" for /lp/
 *    pages, a few short names in NAMES below).
 * The ten ad pages under /aesthetics/ that do not load this file build the
 * same tags in their own script and share the same sessionStorage keys
 * (mq_ad, mq_entry).
 */
(function () {
  var CLINIC = '966500098821';
  var NAMES = {
    '': 'home',
    'consultation': 'consult',
    'aesthetics/pdrn': 'aesth-pdrn',
    'aesthetics/regenerative-aesthetics': 'regenerative',
    'aesthetics/choosing-a-botox-doctor': 'botox-doctor',
    'aesthetics/forehead-frown-lines-botox': 'forehead-botox',
    'aesthetics/how-long-botox-lasts': 'botox-duration',
    'aesthetics/lift-without-filler-or-surgery': 'lift-no-filler',
    'conditions/aga/women': 'aga-women',
    'conditions/best-proven-hair-loss-treatment': 'best-treatment',
    'conditions/when-to-see-a-doctor-hair-loss': 'when-see-doctor',
    'conditions/weight-loss-injections-hair-loss': 'weightloss-hair',
    'conditions/chemo-induced-hair-loss': 'chemo-hair',
    'conditions/hair-shaft/uncombable-hair-syndrome': 'uncombable-hair',
    'conditions/hair-shaft/loose-anagen-syndrome': 'loose-anagen',
    'procedures/hair-transplant-vs-medication': 'transplant-vs-meds',
    'hair-loss-dermatologist-riyadh-expats': 'expats'
  };
  function pageCode() {
    var p = location.pathname.replace(/index\.html?$/, '').replace(/\.html?$/, '').replace(/^\/+|\/+$/g, '');
    var en = false;
    try { en = new URLSearchParams(location.search).get('lang') === 'en'; } catch (e) {}
    if (/^en(\/|$)/.test(p)) { en = true; p = p.replace(/^en\/?/, ''); }
    if (/^aesthetics\/en(\/|$)/.test(p)) { en = true; p = p.replace(/^aesthetics\/en\/?/, 'aesthetics/').replace(/\/$/, ''); }
    var c;
    if (Object.prototype.hasOwnProperty.call(NAMES, p)) c = NAMES[p];
    else if (/^lp\//.test(p)) c = 'lp-' + p.split('/')[1].replace(/^aesthetics-/, '');
    else c = p.split('/').pop();
    c = (c || 'page').toLowerCase().replace(/[^a-z0-9-]/g, '').slice(0, 30);
    return (en && c.indexOf('en-') !== 0 ? 'en-' : '') + c;
  }

  var ad = '', ok = /^[0-9a-zA-Z-]{1,12}$/;
  window.mqAdTag = '';
  window.mqWebTag = '';
  try { ad = (new URLSearchParams(location.search).get('ad') || '').trim(); } catch (e) {}
  // Remember the code for the rest of the visit, so it survives the click
  // from the landing page to the consultation page.
  try {
    if (ok.test(ad)) sessionStorage.setItem('mq_ad', ad);
    else ad = sessionStorage.getItem('mq_ad') || '';
  } catch (e) {}

  var code, onlyClinic;
  if (ok.test(ad)) {
    var m = ad.match(/^(\d+)([a-zA-Z]+)$/);
    code = '[AD-' + (m ? m[1] + '-' + m[2].toUpperCase() : ad.toUpperCase()) + ']';
    window.mqAdTag = code;
    onlyClinic = false;
  } else {
    var here = pageCode(), entry = '';
    try {
      entry = sessionStorage.getItem('mq_entry') || '';
      if (!entry) { entry = here; sessionStorage.setItem('mq_entry', here); }
    } catch (e) {}
    code = '[WEB-' + (entry && entry !== here ? entry + '>' : '') + here + ']';
    window.mqWebTag = code;
    onlyClinic = true;
  }

  var SEL = 'a[href*="wa.me"], a[href*="api.whatsapp.com"], a[href*="whatsapp.com/send"]';
  function tagLink(a) {
    try {
      var u = new URL(a.href);
      if (onlyClinic && a.href.indexOf(CLINIC) === -1) return; // share links to friends stay clean
      var t = u.searchParams.get('text') || '';
      if (t.indexOf('[AD-') !== -1 || t.indexOf('[WEB-') !== -1) return;
      var parts = [];
      u.searchParams.forEach(function (v, k) { if (k !== 'text') parts.push(encodeURIComponent(k) + '=' + encodeURIComponent(v)); });
      parts.push('text=' + encodeURIComponent((t ? t + ' ' : '') + code));
      a.href = u.origin + u.pathname + '?' + parts.join('&');
    } catch (e) {}
  }
  function tag() {
    var links = document.querySelectorAll(SEL);
    for (var i = 0; i < links.length; i++) tagLink(links[i]);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', tag); else tag();
  window.addEventListener('load', tag);
  // A link built or rewritten after the page loaded gets the tag when it is tapped.
  window.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest(SEL) : null;
    if (a) tagLink(a);
  }, true);
})();

/*
 * Visitor recordings: loads /assets/recording.js (all settings live there).
 */
(function () {
  if (window.__mqRecLoader || window.__mqRecording) return;
  window.__mqRecLoader = true;
  var s = document.createElement('script');
  s.src = '/assets/recording.js';
  s.async = true;
  document.head.appendChild(s);
})();
