/* Google Analytics 4 for carrentalgrid.com. One tag, loaded once per page load.
   - Runs on the production host only, so previews and local builds are never counted.
   - Skips automated browsers, Global Privacy Control and Do Not Track.
   - Internal visits: open any page with ?internal=1 once per browser to stop counting it (?internal=0 undoes it).
   - EEA, UK and Switzerland: no analytics cookies. Advertising features are off everywhere.
   - Addresses are sent without what follows the "?", except campaign tags (utm_*), so searches and typed figures never reach Google.
   - Clicks on partner offers are counted as affiliate_click, with the partner's name only.
   - The Google script loads on the first interaction or 5 s after load, so it never delays the page. */
(function () {
  var ID = 'G-FNWHYXT5HS', HOST = 'carrentalgrid.com', KEY = 'ga_internal';
  if (window.__ga4 || location.hostname !== HOST) return;
  var internal = false;
  try {
    var flag = new URLSearchParams(location.search).get('internal');
    if (flag === '1') localStorage.setItem(KEY, '1');
    if (flag === '0') localStorage.removeItem(KEY);
    internal = localStorage.getItem(KEY) === '1';
  } catch (e) { /* storage blocked: count as a normal visit */ }
  if (internal || navigator.webdriver || navigator.globalPrivacyControl || navigator.doNotTrack === '1') return;
  window.__ga4 = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  var gtag = window.gtag;
  var off = { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' };
  gtag('consent', 'default', Object.assign({ analytics_storage: 'denied', region: ['AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'GR', 'HU', 'IE', 'IT', 'LV', 'LT', 'LU', 'MT', 'NL', 'PL', 'PT', 'RO', 'SK', 'SI', 'ES', 'SE', 'IS', 'LI', 'NO', 'CH', 'GB'] }, off));
  gtag('consent', 'default', Object.assign({ analytics_storage: 'granted' }, off));
  gtag('js', new Date());
  function clean(address) {
    try {
      var u = new URL(address), kept = new URLSearchParams();
      u.searchParams.forEach(function (v, k) { if (/^utm_/.test(k)) kept.set(k, v); });
      return u.origin + u.pathname + (kept.toString() ? '?' + kept : '');
    } catch (e) { return ''; }
  }
  gtag('config', ID, { allow_google_signals: false, allow_ad_personalization_signals: false, page_location: clean(location.href), page_referrer: clean(document.referrer) });
  addEventListener('click', function (e) {
    var a = e.target && e.target.closest && e.target.closest('a[href]');
    if (a && /^https:\/\/carrentalgrid\.com\/go\/dc|discovercars\.com\//.test(a.href)) gtag('event', 'affiliate_click', { partner: 'Discover Cars' });
  }, true);
  var done = false, events = ['pointerdown', 'keydown', 'touchstart', 'scroll'];
  function load() {
    if (done) return;
    done = true;
    events.forEach(function (n) { removeEventListener(n, load); });
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
    document.head.appendChild(s);
  }
  events.forEach(function (n) { addEventListener(n, load, { passive: true }); });
  function later() { setTimeout(load, 5000); }
  if (document.readyState === 'complete') later(); else addEventListener('load', later);
})();
