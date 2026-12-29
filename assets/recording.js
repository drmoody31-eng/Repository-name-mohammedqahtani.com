/*
 * mohammedqahtani.com: visitor recordings (PostHog, EU data region)
 *
 * What this records: which pages a visit opens, scrolling, taps and clicks,
 * device and browser type, and the page address (with the ad code).
 * What it never records: anything typed into a field (name, phone,
 * description, product names) and any choice in a drop-down list. Those are
 * replaced with stars in the visitor's own browser before anything is sent.
 * WhatsApp chats happen outside the site and are never seen.
 *
 * Settings:
 *  - persistence 'sessionStorage': no cookies; the visit id lives only until
 *    the tab is closed, so a returning visitor is not recognised.
 *  - autocapture off, no surveys, no error or network capture.
 *  - respect_dnt: a browser that asks not to be tracked is not recorded.
 * Project settings in PostHog (not here): client IP addresses are discarded,
 * console and network capture are off, recordings are kept 30 days.
 *
 * Loaded by /assets/tracking.js on every page that uses it, and by its own
 * script tag on the ad pages that do not.
 */
(function () {
  if (window.__mqRecording) return;
  window.__mqRecording = true;
  !function(t,e){var o,n,p,r;e.__SV||(window.posthog && window.posthog.__loaded)||(window.posthog=e,e._i=[],e.init=function(i,s,a){function g(t,e){var o=e.split(".");2==o.length&&(t=t[o[0]],e=o[1]),t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}}p||((p=t.createElement("script")).type="text/javascript",p.crossOrigin="anonymous",p.async=!0,p.src=s.api_host.replace(".i.posthog.com","-assets.i.posthog.com")+"/static/array.js",p.onerror=function(){p=null},(r=t.getElementsByTagName("script")[0]).parentNode.insertBefore(p,r));var u=e;for(void 0!==a?u=e[a]=[]:a="posthog",u.people=u.people||[],Object.defineProperty(u,"toString",{configurable:!0,enumerable:!0,writable:!0,value:function(t){var e="posthog";return"posthog"!==a&&(e+="."+a),t||(e+=" (stub)"),e}}),Object.defineProperty(u.people,"toString",{configurable:!0,enumerable:!0,writable:!0,value:function(){return u.toString(1)+".people (stub)"}}),o="af cf hf df pf mf init ev iv Vf Qf ov Dh tv lv Xf zf capture Ju getExtension nv rs Kf Yf calculateEventProperties pv gv register register_once register_for_session unregister unregister_for_session bv Uf yv getFeatureFlag getFeatureFlagPayload getFeatureFlagResult getAllFeatureFlags isFeatureEnabled reloadFeatureFlags updateFlags updateEarlyAccessFeatureEnrollment getEarlyAccessFeatures on onFeatureFlags onSurveysLoaded onSessionId getSurveys getActiveMatchingSurveys onActiveMatchingSurveysChanged renderSurvey displaySurvey cancelPendingSurvey canRenderSurvey canRenderSurveyAsync Wf Jf identify setPersonProperties unsetPersonProperties group resetGroups setPersonPropertiesForFlags resetPersonPropertiesForFlags setGroupPropertiesForFlags resetGroupPropertiesForFlags reset wv shutdown setIdentity clearIdentity get_distinct_id getGroups get_session_id get_session_replay_url alias set_config startSessionRecording stopSessionRecording sessionRecordingStarted markUserActivity captureException addExceptionStep captureLog startExceptionAutocapture stopExceptionAutocapture loadToolbar get_property getSessionProperty fv hv createPersonProfile setInternalOrTestUser vv xf kf opt_in_capturing opt_out_capturing Sf has_opted_in_capturing has_opted_out_capturing get_explicit_consent_status is_capturing clear_opt_in_out_capturing Sv av debug Lh xt getPageViewId captureTraceFeedback captureTraceMetric jf".split(" "),n=0;n<o.length;n++)g(u,o[n]);e._i.push([i,s,a])},e.__SV=1)}(document,window.posthog||[]);
  posthog.init('phc_BHVoUMWo5FfpP2nrdDbniGtbNFkPvQXqjdTBT8XbnEUP', {
    api_host: 'https://eu.i.posthog.com',
    defaults: '2026-08-30',
    person_profiles: 'identified_only',
    persistence: 'sessionStorage',
    autocapture: false,
    capture_exceptions: false,
    capture_performance: false,
    disable_surveys: true,
    respect_dnt: true,
    session_recording: {
      maskAllInputs: true
    }
  });
})();
