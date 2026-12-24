/* Google Analytics 4 for carrentalgrid.com. One tag, loaded once per page load.
   - Runs on the production host only, so previews and local builds are never counted.
   - Skips automated browsers, Global Privacy Control and Do Not Track.
   - Internal visits: open any page with ?internal=1 once per browser to stop counting it (?internal=0 undoes it).
   - EEA, UK and Switzerland: no analytics cookies. Advertising features are off everywhere.
   - Pages whose address carries anything other than campaign tags (a search, typed figures, an invitation link) are not measured,
     so those details never reach Google.
   - Clicks on /go/dc offers are counted as affiliate_click; direct links to the partner are counted by Analytics itself as outbound clicks.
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
  function carriesDetails(address) {
    var found = false;
    try { new URL(address).searchParams.forEach(function (v, k) { if (!/^(utm_\w+|gclid|gbraid|wbraid|gad_\w+|fbclid|msclkid|ttclid|srsltid|internal)$/.test(k)) found = true; }); } catch (e) { /* no address */ }
    return found;
  }
  if (carriesDetails(location.href)) {
    /* The next page must not receive this address as its referrer either. */
    var policy = document.createElement('meta');
    policy.name = 'referrer';
    policy.content = 'strict-origin';
    document.head.appendChild(policy);
    return;
  }
  if (document.referrer.indexOf(location.origin + '/') === 0 && carriesDetails(document.referrer)) return;
  /* Same rule if the address changes without a page load. */
  Object.defineProperty(window, 'ga-disable-' + ID, { get: function () { return carriesDetails(location.href); } });
  window.__ga4 = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  var gtag = window.gtag;
  var off = { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' };
  gtag('consent', 'default', Object.assign({ analytics_storage: 'denied', region: ['AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'GR', 'HU', 'IE', 'IT', 'LV', 'LT', 'LU', 'MT', 'NL', 'PL', 'PT', 'RO', 'SK', 'SI', 'ES', 'SE', 'IS', 'LI', 'NO', 'CH', 'GB'] }, off));
  gtag('consent', 'default', Object.assign({ analytics_storage: 'granted' }, off));
  gtag('js', new Date());
  gtag('config', ID, { allow_google_signals: false, allow_ad_personalization_signals: false });
  addEventListener('click', function (e) {
    var a = e.target && e.target.closest && e.target.closest('a[href]');
    if (a && /^https:\/\/carrentalgrid\.com\/go\/dc/.test(a.href)) gtag('event', 'affiliate_click', { partner: 'Discover Cars' });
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
