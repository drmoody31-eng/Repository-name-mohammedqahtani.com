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
 * A visit that arrives with ?ad=6a carries " [AD-6-A]" at the end of the
 * prefilled WhatsApp message: on every WhatsApp link of the landing page and
 * of every page opened after it in the same visit, on links that a page
 * builds or rewrites later (tagged at the moment they are tapped), and in
 * the booking form's message (it reads window.mqAdTag). The four ad pages
 * that do not load this file (lift, glow, wrinkles, pigmentation) build the
 * same tag in their own script and share the same sessionStorage key.
 */
(function () {
  var ad = '', ok = /^[0-9a-zA-Z-]{1,12}$/;
  window.mqAdTag = '';
  try { ad = (new URLSearchParams(location.search).get('ad') || '').trim(); } catch (e) {}
  // Remember the code for the rest of the visit, so it survives the click
  // from the landing page to the consultation page.
  try {
    if (ok.test(ad)) sessionStorage.setItem('mq_ad', ad);
    else ad = sessionStorage.getItem('mq_ad') || '';
  } catch (e) {}
  if (!ok.test(ad)) return;
  var m = ad.match(/^(\d+)([a-zA-Z]+)$/);
  var code = '[AD-' + (m ? m[1] + '-' + m[2].toUpperCase() : ad.toUpperCase()) + ']';
  window.mqAdTag = code;
  var SEL = 'a[href*="wa.me"], a[href*="api.whatsapp.com"], a[href*="whatsapp.com/send"]';
  function tagLink(a) {
    try {
      var u = new URL(a.href);
      var t = u.searchParams.get('text') || '';
      if (t.indexOf('[AD-') !== -1) return;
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
