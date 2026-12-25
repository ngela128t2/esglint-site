/* Set the public GA4 measurement ID after the owner creates the web stream.
   No analytics requests are sent while this value is empty or before consent. */
(function () {
  'use strict';
  var measurementId = 'G-E4VTPF6EQ2';
  if (!/^G-[A-Z0-9]+$/.test(measurementId)) return;
  var en = document.documentElement.lang === 'en';
  var key = 'esglint-analytics-consent';
  function preference() { try { return localStorage.getItem(key); } catch (_) { return null; } }
  function remember(value) { try { localStorage.setItem(key, value); } catch (_) {} }
  var started = false;
  function start() {
    if (started) return;
    started = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('consent', 'default', {analytics_storage:'granted', ad_storage:'denied', ad_user_data:'denied', ad_personalization:'denied'});
    window.gtag('js', new Date());
    // Do not send query strings or fragments, which can contain reader input.
    window.gtag('config', measurementId, {page_location:location.origin + location.pathname, allow_google_signals:false, allow_ad_personalization_signals:false});
    var tag = document.createElement('script');
    tag.async = true;
    tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(measurementId);
    document.head.appendChild(tag);
  }
  var notice;
  function show() {
    if (notice) notice.remove();
    notice = document.createElement('section');
    notice.className = 'analytics-notice';
    notice.setAttribute('aria-label', en ? 'Analytics preferences' : '방문 통계 설정');
    var text = document.createElement('p');
    text.textContent = en ? 'Allow Google Analytics cookies to help us understand readership? You can read every article without accepting.' : '독자 이용 현황을 파악하기 위한 Google Analytics 쿠키를 허용하시겠어요? 동의하지 않아도 모든 글을 읽을 수 있습니다.';
    notice.appendChild(text);
    [['accepted', en ? 'Allow analytics' : '통계 허용'], ['declined', en ? 'Decline' : '거절']].forEach(function (item) {
      var button = document.createElement('button');
      button.type = 'button'; button.textContent = item[1];
      button.onclick = function () { remember(item[0]); notice.remove(); notice = null; if (item[0] === 'accepted') start(); else if (started) location.reload(); };
      notice.appendChild(button);
    });
    var policy = document.createElement('a');
    policy.href = en ? '/en/pages/privacy' : '/pages/privacy';
    policy.textContent = en ? 'Privacy' : '개인정보처리방침';
    notice.appendChild(policy); document.body.appendChild(notice);
  }
  var settings = document.createElement('button');
  settings.type = 'button'; settings.className = 'analytics-settings';
  settings.textContent = en ? 'Analytics preferences' : '방문 통계 설정';
  settings.onclick = show;
  (document.querySelector('footer.site .wrap') || document.body).appendChild(settings);
  if (preference() === 'accepted') start(); else if (!preference()) show();
})();
