/* Shopify owns consent UI and persistence; mirror its processing permissions to GA4. */
(function () {
  'use strict';
  function syncConsent() {
    var api = window.Shopify && window.Shopify.customerPrivacy;
    if (!api || typeof window.gtag !== 'function') return;
    var analytics = api.analyticsProcessingAllowed() ? 'granted' : 'denied';
    var marketing = api.marketingAllowed() ? 'granted' : 'denied';
    window.gtag('consent', 'update', {
      analytics_storage: analytics,
      ad_storage: marketing,
      ad_user_data: marketing,
      ad_personalization: marketing
    });
  }
  document.addEventListener('visitorConsentCollected', syncConsent);
  function init() {
    if (window.Shopify && window.Shopify.customerPrivacy) return syncConsent();
    if (window.Shopify && typeof window.Shopify.loadFeatures === 'function') {
      window.Shopify.loadFeatures([{ name: 'consent-tracking-api', version: '1.0' }], function (error) {
        if (!error) syncConsent();
      });
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
}());
