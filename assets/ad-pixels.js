/*
 * Ad pixels for the hair landing pages under /lp/ (same IDs and event names
 * as the ten aesthetics ad pages): TikTok, Snapchat and Meta page view, and a
 * contact event when a WhatsApp or call button is tapped (Meta also gets its
 * standard Contact event on each WhatsApp tap). Loads after the page
 * has finished showing. No treatment words, names or phone numbers are sent.
 * Google tag and the WhatsApp tags stay in /assets/tracking.js.
 */
(function () {
  if (window.__mqAdPixels) return; window.__mqAdPixels = true;
  var TIKTOK_ID = 'D7ILN63C77U3JKUGBG20';
  var SNAP_ID = 'b5e1200f-2480-4dab-be0f-a8aeac590496';
  var META_ID = '1566354346550560';
  var p = location.pathname.replace(/index\.html?$/, '').replace(/^\/+|\/+$/g, '');
  var LINE = ('lp-' + (p.split('/')[1] || 'page')).toUpperCase().slice(0, 30);
  var uid = Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  function load() {
    !function(w,d,t){w.TiktokAnalyticsObject=t;var ttq=w[t]=w[t]||[];ttq.methods=["page","track","instances","debug","on","off","once","ready","alias","group","enableCookie","disableCookie"];ttq.setAndDefer=function(t,e){t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}};for(var i=0;i<ttq.methods.length;i++)ttq.setAndDefer(ttq,ttq.methods[i]);ttq.instance=function(t){for(var e=ttq._i[t]||[],n=0;n<ttq.methods.length;n++)ttq.setAndDefer(e,ttq.methods[n]);return e};ttq.load=function(e,n){var r="https://analytics.tiktok.com/i18n/pixel/events.js";ttq._i=ttq._i||{};ttq._i[e]=[];ttq._i[e]._u=r;ttq._t=ttq._t||{};ttq._t[e]=+new Date;ttq._o=ttq._o||{};ttq._o[e]=n||{};var o=d.createElement("script");o.type="text/javascript";o.async=!0;o.src=r+"?sdkid="+e+"&lib="+t;var a=d.getElementsByTagName("script")[0];a.parentNode.insertBefore(o,a)};ttq.load(TIKTOK_ID);ttq.page();ttq.track('ViewContent',{content_category:LINE},{event_id:uid+'-view'})}(window,document,'ttq');
    (function(e,t,n){if(e.snaptr)return;var a=e.snaptr=function(){a.handleRequest?a.handleRequest.apply(a,arguments):a.queue.push(arguments)};a.queue=[];var s='script',r=t.createElement(s);r.async=!0;r.src=n;var u=t.getElementsByTagName(s)[0];u.parentNode.insertBefore(r,u);})(window,document,'https://sc-static.net/scevent.min.js');snaptr('init',SNAP_ID,{});snaptr('track','PAGE_VIEW');
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('set','autoConfig',false,META_ID);fbq('init',META_ID);fbq('track','PageView');
  }
  if (document.readyState === 'complete') setTimeout(load, 1500);
  else addEventListener('load', function () { setTimeout(load, 1500); });
  var n = 0;
  document.addEventListener('click', function (ev) {
    var a = ev.target && ev.target.closest ? ev.target.closest('a[href*="wa.me"], a[href*="api.whatsapp.com"], a[href*="whatsapp.com/send"], a[href^="tel:"]') : null;
    if (!a) return;
    var action = /^tel:/.test(a.getAttribute('href') || '') ? 'call' : 'whatsapp';
    var id = uid + '-' + action + '-' + (++n);
    try {
      if (window.ttq) ttq.track('Contact', {content_category: LINE, content_name: action}, {event_id: id});
      if (window.snaptr) snaptr('track', 'CUSTOM_EVENT_1', {client_dedup_id: id});
      if (window.fbq) { fbq('trackCustom', action === 'call' ? 'mq_call_tap' : 'mq_whatsapp_tap', {line: LINE}, {eventID: id}); fbq('trackCustom', 'mq_contact', {line: LINE}, {eventID: id}); if (action === 'whatsapp') fbq('track', 'Contact', {content_category: LINE}, {eventID: id + '-contact'}); }
    } catch (e) {}
  }, true);
})();
